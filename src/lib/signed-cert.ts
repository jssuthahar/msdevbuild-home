/**
 * Signed certificates, checked in the browser: read certificates/{id} (written only by the admin
 * api) and verify its RS256 signature with the public key in src/data/cert-keys.json. The record is
 * an Open Badges 3.0 credential, made in msdevbuild-admin/api/src/certs.js.
 */
import { FIRESTORE_REST } from '@msdevbuild/config/firebase';
import KEYS from '../data/cert-keys.json';

const keys = KEYS as Record<string, JsonWebKey>;
/** No key yet = signing is not set up: exams and certificates work as before, unsigned. */
export const signingOn = Object.keys(keys).length > 0;

export interface SignedCert { id: string; uid: string; name: string; course: string; code: string; pct: number; date: string }
export interface SignedRecord { cert: SignedCert; valid: boolean; revoked: boolean; jws: string }

const bytes = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const json = (s: string) => JSON.parse(new TextDecoder().decode(bytes(s)));

export async function readJws(jws: string): Promise<{ cert: SignedCert; valid: boolean }> {
  const [h, p, s] = jws.split('.');
  const head = json(h);
  // The key id is a web address for other checkers; the key itself only ever comes from this site's own list.
  const kid = /\/badges\/key-([0-9a-f]{12})\.json$/.exec(String(head.kid))?.[1] ?? '';
  const jwk = Object.hasOwn(keys, kid) ? keys[kid] : undefined;
  let valid = false;
  if (head.alg === 'RS256' && jwk) {
    const alg = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' };
    const key = await crypto.subtle.importKey('jwk', jwk, alg, false, ['verify']);
    valid = await crypto.subtle.verify(alg.name, key, bytes(s), new TextEncoder().encode(`${h}.${p}`));
  }
  const c = json(p), who = c.credentialSubject;
  const course = /\/badges\/([a-z0-9-]+)\.json$/.exec(who.achievement.id)?.[1] ?? '';
  return { valid, cert: { id: who.licenseNumber, uid: who.id.replace('urn:msdevbuild:member:', ''), name: who.identifier[0].identityHash, course, code: who.achievement.name.split(' ')[0], pct: Number(who.result[0].value), date: c.validFrom.slice(0, 10) } };
}

/** null = no signed certificate has this ID. Throws when the records cannot be reached. */
export async function getSigned(id: string): Promise<SignedRecord | null> {
  if (!signingOn) return null;
  const r = await fetch(`${FIRESTORE_REST}/certificates/${encodeURIComponent(id)}`);
  // 403: the rules that open these records are not deployed yet. Only the older check is left then.
  if (r.status === 404 || r.status === 403) return null;
  if (!r.ok) throw new Error(`certificate ${r.status}`);
  const f = (await r.json()).fields ?? {};
  const jws = f.jws?.stringValue ?? '';
  const { cert, valid } = await readJws(jws);
  // The record must be the one asked for: a valid certificate under another ID proves nothing.
  return { cert, valid: valid && cert.id === id, revoked: f.revoked?.booleanValue === true, jws };
}
