/**
 * Opt-in public profiles at msdevbuild.com/u/{username}.
 *
 *   publicProfiles/{uid}   what the owner chose to show (anyone may read)
 *   usernames/{name}       { uid }, makes the username unique
 *
 * Written together in one Firestore commit, because the rules
 * (msdevbuild-admin firebase/firestore.rules, "── home ──", tested in
 * tests/rules/home.mjs with these exact write shapes) check each against the
 * other after the commit: a username is held only by the profile that points
 * at it, and switching username must free the old one in the same commit.
 *
 * Separate from the private profiles/{uid} (src/account.ts in @msdevbuild/config),
 * which stays owner-only. Nothing becomes public until the owner publishes.
 */
import { FIREBASE, FIRESTORE_REST } from '@msdevbuild/config/firebase';
import { cleanProfile, type Profile } from '@msdevbuild/config/account';
import { parseExtra, serializeExtra } from './nimbus-extra';
import { parseProjects, serializeProjects } from './projects';
import { parseCerts, serializeCerts } from './certifications';
import { load as loadProgress, runningStreak, streakValue } from './python/progress';

export interface PublicProfile {
  username: string;
  name: string;
  headline: string;
  bio: string;
  country: string;
  linkedin: string;
  github: string;
  website: string;
  photo: string;
  /** Professional profile fields (parsed in src/lib/pro.ts). Optional, plain text. */
  city?: string;
  /** Cover banner theme id (src/lib/pro.ts COVERS). */
  cover?: string;
  openTo?: string;
  /** Comma-separated. */
  skills?: string;
  /** JSON list of Role. */
  experience?: string;
  /** JSON list of School. */
  education?: string;
  /** JSON list of Achievement. */
  achievements?: string;
  /** JSON list of Project (src/lib/projects.ts). */
  projects?: string;
  /** JSON list of Cert (src/lib/certifications.ts): certificates from other providers. */
  certifications?: string;
  /** "<days>@<last active day>" (src/lib/python/progress.ts streakValue). Added on publish. */
  streak?: string;
  /** Extra answers for Ask Nimbus, JSON (src/lib/nimbus-extra.ts). */
  nimbus?: string;
  /** 'no' = noindex (the owner's choice). Default yes. */
  searchable?: 'yes' | 'no';
  updatedAt?: string;
}

/** Limits, same as firestore.rules. */
export const PRO_LIMITS = { city: 60, openTo: 80, skills: 400, experience: 4000, education: 1500, achievements: 3000 } as const;

/** Same list as validUsername() in firestore.rules. */
export const RESERVED = new Set(['admin', 'administrator', 'api', 'www', 'msdevbuild', 'root', 'support', 'help', 'about',
  'profile', 'login', 'logout', 'settings', 'system-design', 'blog', 'azure', 'home', 'null',
  'undefined', 'suthahar', 'jssuthahar', 'nimbus', 'official', 'staff', 'team', 'security']);
export const USERNAME_RE = /^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/;
const GOOGLE_PHOTO = /^https:\/\/lh3\.googleusercontent\.com\/\S+$/;

export function usernameProblem(name: string): string {
  if (!name) return 'Pick a username.';
  if (name.length < 3) return 'At least 3 characters.';
  if (name.length > 30) return 'At most 30 characters.';
  if (!USERNAME_RE.test(name)) return 'Use a-z, 0-9 and dashes, starting and ending with a letter or number.';
  if (RESERVED.has(name)) return 'That name is reserved.';
  return '';
}

/** A suggestion from a display name: "Asha Rao" → "asha-rao". */
export const suggestUsername = (name: string) =>
  name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30).replace(/-+$/, '');

const str = (doc: any, k: string) => doc?.fields?.[k]?.stringValue ?? '';
const docPath = (p: string) => `projects/${FIREBASE.projectId}/databases/(default)/documents/${p}`;

export function fromDoc(d: any): PublicProfile {
  return {
    username: str(d, 'username'), name: str(d, 'name'), headline: str(d, 'headline'), bio: str(d, 'bio'),
    country: str(d, 'country'), linkedin: str(d, 'linkedin'), github: str(d, 'github'), website: str(d, 'website'),
    photo: str(d, 'photo'), city: str(d, 'city'), cover: str(d, 'cover'), openTo: str(d, 'openTo'), skills: str(d, 'skills'),
    experience: str(d, 'experience'), education: str(d, 'education'), achievements: str(d, 'achievements'), projects: str(d, 'projects'), certifications: str(d, 'certifications'), streak: str(d, 'streak'), nimbus: str(d, 'nimbus'),
    searchable: str(d, 'searchable') === 'no' ? 'no' : 'yes', updatedAt: d?.fields?.updatedAt?.timestampValue,
  };
}

/** Public read, no sign-in needed. */
export async function getPublicByUid(uid: string): Promise<PublicProfile | null> {
  const r = await fetch(`${FIRESTORE_REST}/publicProfiles/${encodeURIComponent(uid)}`);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`public ${r.status}`);
  return fromDoc(await r.json());
}

/** Who holds a username: their uid, or null when it is free. */
export async function usernameOwner(name: string): Promise<string | null> {
  const r = await fetch(`${FIRESTORE_REST}/usernames/${encodeURIComponent(name)}`);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`username ${r.status}`);
  return str(await r.json(), 'uid') || null;
}

export async function getPublicByUsername(name: string): Promise<(PublicProfile & { uid: string }) | null> {
  const uid = await usernameOwner(name);
  if (!uid) return null;
  const p = await getPublicByUid(uid);
  return p && p.username === name ? { ...p, uid } : null;
}

async function signedIn() {
  const a = window.msdbAccount;
  const u = a?.user();
  const token = await a?.idToken();
  if (!u || !token) throw new Error('signed-out');
  return { uid: u.uid, token };
}

/** This browser's streak, unless the published one (another device) is still running and longer. */
export function bestStreak(published = '') {
  const mine = streakValue(loadProgress());
  return runningStreak(published) > runningStreak(mine) ? published : mine;
}

async function commit(token: string, writes: unknown[]) {
  const r = await fetch(`${FIRESTORE_REST}:commit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ writes }),
  });
  if (!r.ok) throw new Error(r.status === 403 ? 'refused' : `commit ${r.status}`);
}

/**
 * Publish (or update) the public profile. `prev` is the username currently
 * published ('' for a first publish). Throws 'invalid:<field>', 'taken' or 'refused'.
 */
export async function publishPublic(input: PublicProfile, prev: string): Promise<PublicProfile> {
  const { uid, token } = await signedIn();
  const username = input.username.trim().toLowerCase();
  if (usernameProblem(username)) throw new Error('invalid:username');
  // Same cleaning as the private profile (lengths, https links, real country).
  const c = cleanProfile({ ...(input as unknown as Profile) });
  const t = (v: string | undefined, max: number) => String(v ?? '').trim().slice(0, max);
  const p: PublicProfile = {
    ...c, username, photo: GOOGLE_PHOTO.test(input.photo) ? input.photo : '',
    city: t(input.city, PRO_LIMITS.city), cover: /^[a-z]{0,12}$/.test(input.cover ?? '') ? input.cover : '',
    openTo: t(input.openTo, PRO_LIMITS.openTo), skills: t(input.skills, PRO_LIMITS.skills),
    // JSON fields are built by pro.ts within their limits; never cut a JSON string.
    experience: (input.experience ?? '').length <= PRO_LIMITS.experience ? input.experience ?? '' : '',
    education: (input.education ?? '').length <= PRO_LIMITS.education ? input.education ?? '' : '',
    achievements: (input.achievements ?? '').length <= PRO_LIMITS.achievements ? input.achievements ?? '' : '',
    projects: serializeProjects(parseProjects(input.projects)), certifications: serializeCerts(parseCerts(input.certifications)),
    streak: parseExtra(input.nimbus).hideStreak ? '' : bestStreak(input.streak), nimbus: serializeExtra(parseExtra(input.nimbus)),
    searchable: input.searchable === 'no' ? 'no' : 'yes',
  };
  if (username !== prev) {
    const owner = await usernameOwner(username);
    if (owner && owner !== uid) throw new Error('taken');
  }
  const fields = Object.fromEntries(Object.entries(p).filter(([k, v]) => k !== 'updatedAt' && !((k === 'streak' || k === 'nimbus' || k === 'certifications') && !v)).map(([k, v]) => [k, { stringValue: v }]));
  const writes: unknown[] = [{
    update: { name: docPath(`publicProfiles/${uid}`), fields },
    updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
  }];
  if (username !== prev) writes.push({ update: { name: docPath(`usernames/${username}`), fields: { uid: { stringValue: uid } } }, currentDocument: { exists: false } });
  if (prev && prev !== username) writes.push({ delete: docPath(`usernames/${prev}`) });
  try {
    // Rules older than a field refuse the whole write: publish the rest rather than nothing. The result
    // then has '' for what was left out (the editor tells the member). Newest field first.
    const newer = ([['certifications'], ['streak', 'nimbus']] as const).filter((ks) => ks.some((k) => p[k]));
    for (;;) {
      try { await commit(token, writes); break; }
      catch (e) {
        const drop = (e as Error).message === 'refused' ? newer.shift() : undefined;
        if (!drop) throw e;
        for (const k of drop) { delete (fields as Record<string, unknown>)[k]; p[k] = ''; }
      }
    }
  }
  catch (e) {
    // Lost a race for the name between the check and the commit.
    if ((e as Error).message === 'refused' && username !== prev && (await usernameOwner(username)) !== uid) throw new Error('taken');
    throw e;
  }
  return p;
}

/** Take the public profile down and free the username. */
export async function unpublishPublic(username: string) {
  const { uid, token } = await signedIn();
  await commit(token, [{ delete: docPath(`publicProfiles/${uid}`) }, { delete: docPath(`usernames/${username}`) }]);
}

/**
 * Every public profile, for the static /u/{username}/ pages and /u/ at build
 * time (public list over REST, no key). A failure returns [] so a Firestore
 * hiccup never breaks a deploy; the 404 page renders new profiles live.
 */
/**
 * Profiles published or changed after `since` (an updatedAt value), newest first: what the built
 * Community page does not know yet. Reads only those records, so a visit usually costs one read.
 */
export async function listChangedSince(since: string, max = 60): Promise<PublicProfile[]> {
  const field = { fieldPath: 'updatedAt' };
  const r = await fetch(`${FIRESTORE_REST}:runQuery`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ structuredQuery: {
      from: [{ collectionId: 'publicProfiles' }], orderBy: [{ field, direction: 'DESCENDING' }], limit: max,
      where: { fieldFilter: { field, op: 'GREATER_THAN', value: { timestampValue: since } } },
    } }),
  });
  if (!r.ok) throw new Error(`changed ${r.status}`);
  return ((await r.json()) as any[]).filter((x) => x.document).map((x) => fromDoc(x.document)).filter((p) => USERNAME_RE.test(p.username) && !!p.name.trim());
}

export async function listPublicProfiles(max = 2000, strict = false): Promise<PublicProfile[]> {
  const out: PublicProfile[] = [];
  let pageToken = '';
  try {
    do {
      const r = await fetch(`${FIRESTORE_REST}/publicProfiles?pageSize=300${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''}`, { signal: AbortSignal.timeout(10000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const d = await r.json();
      for (const doc of d.documents ?? []) {
        const p = fromDoc(doc);
        if (USERNAME_RE.test(p.username)) out.push(p);
      }
      pageToken = d.nextPageToken ?? '';
    } while (pageToken && out.length < max);
  } catch (e) {
    if (strict) throw e; // "could not look" must not read as "nobody there"
    console.warn(`[public-profiles] list unavailable, building none: ${(e as Error).message}`);
    return [];
  }
  return out.sort((a, b) => (b.updatedAt ?? '').localeCompare(a.updatedAt ?? ''));
}
