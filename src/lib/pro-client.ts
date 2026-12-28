/**
 * Browser side of /u/{username}: re-reads the live profile (edits show at once,
 * a taken-down profile disappears) and, when the signed-in visitor owns the
 * page, switches to the owner view: edit pencils on every section, profile
 * strength and LinkedIn sharing. Used by the static page and the 404 fallback.
 */
import { getSigned } from './signed-cert';
import { getPublicByUsername, type PublicProfile } from './public-profile';
import { profileHtml } from './profile-page';
import { strength, linkedInShareUrl, linkedInPost, SITE_URL } from './pro';
import { flagOf, nameOf } from '@msdevbuild/config/country';
import { hint } from '@msdevbuild/config/account';
import { FIREBASE, FIRESTORE_REST } from '@msdevbuild/config/firebase';
import { earnedBadges, medalSvg, badgeUrl } from './badges';
import { load as loadProgress, runningStreak, streak } from './python/progress';

const OPTS = { countryName: nameOf, flag: flagOf };

/** Broken photo (expired Google URL): show the initial instead. */
export function fixAvatars(root: ParentNode = document) {
  root.querySelectorAll<HTMLImageElement>('img[data-initial]').forEach((img) => {
    const swap = () => { const s = document.createElement('span'); s.textContent = img.dataset.initial || '?'; img.closest('.pf-portrait')?.classList.add('pf-portrait-mono'); img.replaceWith(s); };
    if (img.complete && img.naturalWidth === 0) swap(); else img.addEventListener('error', swap, { once: true });
  });
}

function ownerBar(p: PublicProfile) {
  const url = `${SITE_URL}/u/${p.username}/`;
  const s = strength(p);
  const bar = document.createElement('section');
  bar.className = 'pp-owner';
  bar.setAttribute('aria-label', 'Manage your profile');
  bar.innerHTML = `
    <div class="pp-owner-l">
      <p class="pp-owner-t">This is your public profile</p>
      <p class="pp-owner-s">Profile strength: <b></b></p>
      <div class="pp-meter" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></div>
      <p class="pp-owner-next"></p>
    </div>
    <div class="pp-owner-r">
      <a class="btn btn-primary btn-sm" href="/profile/">Edit profile</a>
      <a class="btn btn-outline btn-sm" data-li target="_blank" rel="noopener">Share on LinkedIn</a>
      <button type="button" class="btn btn-outline btn-sm" data-post>Copy LinkedIn post</button>
      <button type="button" class="btn btn-outline btn-sm" data-copy>Copy link</button>
    </div>`;
  bar.querySelector('b')!.textContent = `${s.level} (${s.score}%)`;
  const meter = bar.querySelector<HTMLElement>('.pp-meter')!;
  meter.setAttribute('aria-valuenow', String(s.score));
  meter.querySelector('i')!.style.width = `${s.score}%`;
  const next = s.checks.find((c) => !c.done);
  const nextEl = bar.querySelector('.pp-owner-next')!;
  if (next) { const a = document.createElement('a'); a.href = `/profile/#${next.section}`; a.textContent = `Next: ${next.label} →`; nextEl.append(a); }
  (bar.querySelector('[data-li]') as HTMLAnchorElement).href = linkedInShareUrl(url);
  const say = (b: Element, t: string) => { const o = b.textContent; b.textContent = t; setTimeout(() => { b.textContent = o; }, 1600); };
  bar.querySelector('[data-copy]')!.addEventListener('click', (e) => { void navigator.clipboard.writeText(url).then(() => say(e.currentTarget as Element, 'Copied')); });
  bar.querySelector('[data-post]')!.addEventListener('click', (e) => { void navigator.clipboard.writeText(linkedInPost(p, url)).then(() => say(e.currentTarget as Element, 'Post copied')); });
  return bar;
}

/**
 * Motion for the rendered profile: sections rise in as they scroll into view, then
 * their timeline, rings, progress bars and skills play; the "at a glance" numbers
 * count up. Without this script (or with reduced motion) everything is shown as is.
 */
export function animateProfile(root: HTMLElement) {
  const pf = root.querySelector<HTMLElement>('.pf');
  if (!pf || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const count = (b: HTMLElement) => {
    const to = Number(b.dataset.count) || 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 600);
      b.textContent = String(Math.round(to * (1 - (1 - k) ** 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    b.textContent = '0';
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('pf-seen');
      e.target.querySelectorAll<HTMLElement>('[data-count]').forEach(count);
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });
  pf.dataset.anim = '';
  pf.querySelectorAll('.pf-sec, .pf-figures').forEach((el) => io.observe(el));
}

/**
 * Owner only: badges earned since their last visit get a card with "Share on LinkedIn",
 * because a fresh badge is the moment people are most likely to share.
 */
function celebrateNewBadges(p: PublicProfile) {
  const key = `msdb-badges-seen:${p.username}`;
  const earned = earnedBadges(p);
  let seen: string[] | null = null;
  try { seen = JSON.parse(localStorage.getItem(key) || 'null'); } catch { /* blocked */ }
  try { localStorage.setItem(key, JSON.stringify(earned.map((b) => b.id))); } catch { /* blocked */ }
  // First visit: everything is "new", so celebrate only when there is something to show off.
  const fresh = earned.filter((b) => !(seen ?? []).includes(b.id));
  if (!fresh.length || (seen === null && fresh.length < 1)) return;
  const b = fresh[0];
  const url = fresh.length > 1 ? `${SITE_URL}/u/${p.username}/` : badgeUrl(p.username, b.id);
  const el = document.createElement('aside');
  el.className = 'pp-toast';
  el.setAttribute('role', 'status');
  el.innerHTML = `<span class="pp-toast-medal"></span><div><p class="pp-toast-t"></p><p class="pp-toast-s"></p>
    <div class="pp-toast-r"><a class="btn btn-primary btn-sm" target="_blank" rel="noopener">Share on LinkedIn</a><button type="button" class="btn btn-outline btn-sm" data-copy>Copy post</button></div></div>
    <button type="button" class="pp-toast-x" aria-label="Close">×</button>`;
  el.querySelector('.pp-toast-medal')!.innerHTML = medalSvg(b, 64);
  el.querySelector('.pp-toast-t')!.textContent = fresh.length > 1 ? `${fresh.length} new badges unlocked!` : `New badge unlocked: ${b.label}`;
  el.querySelector('.pp-toast-s')!.textContent = fresh.length > 1 ? fresh.map((x) => x.label).join(' · ') : b.why;
  (el.querySelector('a') as HTMLAnchorElement).href = linkedInShareUrl(url);
  const post = `I just earned the ${fresh.map((x) => x.label).join(' and ')} badge${fresh.length > 1 ? 's' : ''} on MSDEVBUILD 🏅\n${b.why}.\n\n${url}\n#MSDEVBUILD #LearningInPublic`;
  el.querySelector('[data-copy]')!.addEventListener('click', (e) => { void navigator.clipboard.writeText(post).then(() => { (e.target as HTMLElement).textContent = 'Copied'; }); });
  el.querySelector('.pp-toast-x')!.addEventListener('click', () => el.remove());
  document.body.append(el);
}

/** The contact bar: shown while the hero's contact button is off screen, until the closing card (with the same button) comes up. */
// The printed CV shows everything: open what is folded, and fold it again afterwards.
if (typeof window !== 'undefined') {
  window.addEventListener('beforeprint', () => document.querySelectorAll<HTMLDetailsElement>('[data-print-open]:not([open])').forEach((d) => { d.open = true; d.dataset.reclose = ''; }));
  window.addEventListener('afterprint', () => document.querySelectorAll<HTMLDetailsElement>('[data-reclose]').forEach((d) => { d.open = false; delete d.dataset.reclose; }));
}

/** Marks the section being read in the jump bar. */
let jumpIo: IntersectionObserver | undefined;
function markSection(root: HTMLElement) {
  jumpIo?.disconnect();
  const row = root.querySelector<HTMLElement>('[data-jump] > div');
  if (!row || !('IntersectionObserver' in window)) return;
  const links = [...row.querySelectorAll<HTMLAnchorElement>('a')];
  jumpIo = new IntersectionObserver((seen) => seen.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => {
      if (a.hash !== `#${e.target.id}`) { a.removeAttribute('aria-current'); return; }
      a.setAttribute('aria-current', 'true');
      // Only the bar moves, never the page.
      row.scrollTo({ left: a.offsetLeft - (row.clientWidth - a.offsetWidth) / 2 });
    });
  }), { rootMargin: '-35% 0px -60% 0px' });
  links.forEach((a) => { const s = root.querySelector(a.hash); if (s) jumpIo!.observe(s); });
}

let stickIo: IntersectionObserver | undefined;
function bindStick(root: HTMLElement) {
  stickIo?.disconnect();
  const bar = root.querySelector<HTMLElement>('[data-stick]');
  const hero = root.querySelector('.pf-hero [data-contact]') ?? root.querySelector('.pf-hero');
  const end = root.querySelector('.pf-closing');
  document.documentElement.removeAttribute('data-pf-stick');
  if (!bar || !hero || !end || !('IntersectionObserver' in window)) return;
  let heroOff = false, atEnd = false;
  stickIo = new IntersectionObserver((list) => {
    for (const e of list) {
      if (e.target === hero) heroOff = !e.isIntersecting;
      else atEnd = e.isIntersecting || e.boundingClientRect.top < 0;
    }
    bar.hidden = !heroOff || atEnd;
    document.documentElement.toggleAttribute('data-pf-stick', !bar.hidden);
  });
  stickIo.observe(hero); stickIo.observe(end);
}

/**
 * Clicks from a profile to the member's LinkedIn: a GA4 event, and one anonymous count per profile
 * (profileClicks/{username}, +1 only) so members can see how many visitors their profile sent.
 * The owner's own clicks are not counted.
 */
let owns = false;
let tracking = '';
function trackLinkedIn(username: string) {
  const first = !tracking;
  tracking = username;
  if (!first) return;
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href*="utm_source=msdevbuild"]');
    if (!a || owns || !/(^|\.)linkedin\.com$/.test(a.hostname)) return;
    const g = (window as unknown as { gtag?: (...x: unknown[]) => void }).gtag;
    g?.('event', 'profile_linkedin_click', { slug: tracking, position: a.dataset.contact ?? 'nimbus' });
    if (location.hostname !== new URL(SITE_URL).hostname && !document.documentElement.hasAttribute('data-count-clicks')) return;
    void countClick(tracking);
  });
}
async function countClick(username: string) {
  const name = `projects/${FIREBASE.projectId}/databases/(default)/documents/profileClicks/${username}`;
  try {
    await fetch(`${FIRESTORE_REST}:commit`, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ writes: [{ transform: { document: name, fieldTransforms: [{ fieldPath: 'linkedin', increment: { integerValue: '1' } }] } }] }) });
  } catch { /* a count is never worth an error */ }
}

/** Everything the static HTML cannot do on its own. */
function enhance(root: HTMLElement) {
  // The built page can be a day old: drop a streak that has ended since.
  root.querySelectorAll<HTMLElement>('[data-streak]').forEach((li) => { if (!runningStreak(li.dataset.streak)) li.remove(); });
  animateProfile(root);
  root.querySelector('[data-cv]')?.addEventListener('click', () => print());
  // "Share this profile": the phone's own share sheet, or the share panel at the top.
  root.querySelector('[data-share-open]')?.addEventListener('click', () => {
    const nat = root.querySelector<HTMLButtonElement>('[data-share-native]');
    if (nat && !nat.hidden) { nat.click(); return; }
    const d = root.querySelector<HTMLDetailsElement>('.pf-share');
    if (!d) return;
    d.open = true;
    d.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    d.querySelector('summary')?.focus({ preventScroll: true });
  });
  bindStick(root);
  bindAsk(root);
  bindCard(root);
  bindBadgeTabs(root);
  relativeTimes(root);
}

/** The "Ask Nimbus" card: shows the real Nimbus, and sends the typed question to the chat. */
function bindAsk(root: HTMLElement) {
  const bot = document.querySelector('#nim-fab svg')?.cloneNode(true) as SVGElement | undefined;
  if (bot) { bot.setAttribute('width', '64'); bot.setAttribute('height', '64'); root.querySelector('[data-nim-bot]')?.replaceChildren(bot); }
  root.querySelector<HTMLFormElement>('[data-nim-ask]')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = (e.currentTarget as HTMLFormElement).querySelector('input')!;
    const b = document.createElement('button');
    b.hidden = true;
    b.dataset.nimbusOpen = input.value.trim();
    root.append(b); b.click(); b.remove();
    input.value = '';
  });
  root.querySelector<HTMLButtonElement>('[data-copy-text]')?.addEventListener('click', (e) => {
    const b = e.currentTarget as HTMLButtonElement;
    void navigator.clipboard.writeText(b.dataset.copyText!).then(() => { const t = b.textContent; b.textContent = 'Invite copied'; setTimeout(() => { b.textContent = t; }, 1600); });
  });
}

/** Tell Nimbus who this page is about. null = the profile is not public. */
function tellNimbus(p: PublicProfile | null, owner = false) {
  let el = document.getElementById('nim-profile');
  if (!el) { el = document.createElement('script'); el.id = 'nim-profile'; (el as HTMLScriptElement).type = 'application/json'; document.body.append(el); }
  const { uid: _uid, ...pub } = (p ?? {}) as PublicProfile & { uid?: string };
  el.textContent = JSON.stringify(p ? pub : null);
  el.toggleAttribute('data-owner', owner);
  dispatchEvent(new Event('msdb-profile'));
}

/** Badge filter: one area at a time. Without this script every badge is listed. */
function bindBadgeTabs(root: HTMLElement) {
  const tabs = root.querySelector<HTMLElement>('[data-badge-tabs]');
  if (!tabs) return;
  tabs.hidden = false;
  tabs.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-area]');
    if (!b) return;
    tabs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    root.querySelectorAll<HTMLElement>('.pf-badge').forEach((li) => { li.hidden = !!b.dataset.area && li.dataset.area !== b.dataset.area; });
    // Nothing earned in this area: show what there is to unlock.
    const more = root.querySelector<HTMLDetailsElement>('[data-locked]');
    if (more && b.dataset.area && !root.querySelector('.pf-badge:not(.pf-locked):not([hidden])')) more.open = true;
  });
}

/** "3 days ago" instead of a date, and "Active this week" when the last result is recent. */
function relativeTimes(root: HTMLElement) {
  const days = (d: string) => Math.floor((Date.now() - Date.parse(`${d}T00:00:00Z`)) / 864e5);
  const rel = (n: number) => (n <= 0 ? 'today' : n === 1 ? 'yesterday' : n < 7 ? `${n} days ago` : n < 30 ? `${Math.floor(n / 7)} week${n < 14 ? '' : 's'} ago` : n < 365 ? `${Math.floor(n / 30)} month${n < 60 ? '' : 's'} ago` : '');
  root.querySelectorAll<HTMLTimeElement>('time[data-rel]').forEach((t) => { const r = rel(days(t.dateTime)); if (r) { t.title = t.textContent ?? ''; t.textContent = r; } });
  const a = root.querySelector<HTMLElement>('[data-active]');
  if (a) a.toggleAttribute('data-recent', days(a.dataset.active!) <= 14);
}

/** Visiting card: download as PNG (drawn from the on-page SVG), native share sheet, copy link. */
function bindCard(root: HTMLElement) {
  const tabs = root.querySelector<HTMLElement>('[data-prev-tabs]');
  if (tabs) {
    tabs.hidden = false;
    tabs.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-prev]');
      if (!b) return;
      tabs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      root.querySelector<HTMLElement>('[data-preview]')!.dataset.preview = b.dataset.prev;
    });
  }
  // A profile newer than the last build has no image yet: show the default one and offer no download.
  const og = root.querySelector<HTMLImageElement>('[data-og]');
  og?.addEventListener('error', () => { og.src = '/og-default.png'; root.querySelector('[data-og-dl]')?.remove(); }, { once: true });
  const dl = root.querySelector<HTMLButtonElement>('[data-card-dl]');
  const svg = root.querySelector<SVGSVGElement>('[data-card] svg');
  dl?.addEventListener('click', async () => {
    if (!svg) return;
    const label = dl.textContent;
    dl.disabled = true; dl.textContent = 'Preparing…';
    try {
      const src = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' }));
      const img = new Image();
      await new Promise((ok, bad) => { img.onload = ok; img.onerror = bad; img.src = src; });
      const c = document.createElement('canvas');
      c.width = 2100; c.height = 1200;
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(src);
      const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, 'image/png'));
      if (!blob) throw new Error('png');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = dl.dataset.cardDl || 'msdevbuild-card.png';
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      dl.textContent = 'Downloaded ✓';
    } catch { dl.textContent = 'Could not create the image'; }
    setTimeout(() => { dl.textContent = label; dl.disabled = false; }, 1800);
  });
  const nat = root.querySelector<HTMLButtonElement>('[data-share-native]');
  markSection(root);
  if (nat && typeof navigator.share === 'function') {
    nat.hidden = false;
    nat.addEventListener('click', () => { void navigator.share({ title: nat.dataset.title, text: nat.dataset.text, url: nat.dataset.url }).catch(() => {}); });
  }
  root.querySelectorAll<HTMLButtonElement>('[data-copy-link]').forEach((copy) => copy.addEventListener('click', () => {
    void navigator.clipboard.writeText(copy.dataset.copyLink!).then(() => { const t = copy.innerHTML; copy.textContent = 'Link copied ✓'; setTimeout(() => { copy.innerHTML = t; }, 1600); });
  }));
}

/** "Digitally signed" on each certificate whose signature is valid now and belongs to this member. */
function markSigned(root: HTMLElement, uid: string) {
  root.querySelectorAll<HTMLElement>('[data-cert-id]').forEach(async (el) => {
    const s = await getSigned(el.dataset.certId!).catch(() => null);
    if (!s?.valid || s.revoked || s.cert.uid !== uid) return;
    const t = document.createElement('span');
    t.className = 'pf-signed'; t.textContent = '✓ Digitally signed';
    el.append(t);
  });
}

/**
 * root: the element holding the rendered profile. builtUpdated: the updatedAt
 * the static HTML was built from ('' for the 404 fallback).
 */
export async function mountProfile(root: HTMLElement, username: string, builtUpdated: string): Promise<'live' | 'gone' | 'offline'> {
  fixAvatars(root);
  enhance(root);
  trackLinkedIn(username);
  let live;
  try { live = await getPublicByUsername(username); } catch { return 'offline'; }
  if (!live) { tellNimbus(null); return 'gone'; }
  const owner = hint()?.uid === live.uid;
  owns = owner;
  tellNimbus(live, owner);
  if (owner || live.updatedAt !== builtUpdated) {
    root.innerHTML = profileHtml(live, { ...OPTS, owner, streak: owner ? streak(loadProgress()) : 0 });
    fixAvatars(root);
    enhance(root);
  }
  markSigned(root, live.uid);
  if (owner) { const w = document.createElement('div'); w.className = 'pf-wrap pf-owner-wrap'; w.append(ownerBar(live)); root.prepend(w); celebrateNewBadges(live); }
  return 'live';
}
