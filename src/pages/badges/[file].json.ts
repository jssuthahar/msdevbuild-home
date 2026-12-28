/**
 * What a signed digital badge (Open Badges 3.0) points to, so any badge checker can confirm it:
 * issuer.json, jwks.json (all public keys), key-<id>.json (one key) and one achievement per course.
 */
import type { APIRoute } from 'astro';
import { SITE } from '../../config';
import { EXAM_LIST } from '../../lib/exam-list';
import KEYS from '../../data/cert-keys.json';

const at = (f: string) => `${SITE.url}/badges/${f}`;
const jwk = ([kid, k]: [string, object]) => ({ ...k, alg: 'RS256', use: 'sig', kid: at(`key-${kid}.json`) });
const keys = Object.entries(KEYS as Record<string, object>);
export const getStaticPaths = () => [
  { params: { file: 'issuer' }, props: { json: { '@context': ['https://www.w3.org/ns/credentials/v2', 'https://purl.imsglobal.org/spec/ob/v3p0/context-3.0.3.json'], id: at('issuer.json'), type: ['Profile'], name: 'MSDEVBUILD', url: SITE.url, image: { id: `${SITE.url}/icon-512.png`, type: 'Image', caption: 'MSDEVBUILD logo' } } } },
  { params: { file: 'jwks' }, props: { json: { keys: keys.map(jwk) } } },
  ...keys.map((k) => ({ params: { file: `key-${k[0]}` }, props: { json: jwk(k) } })),
  ...EXAM_LIST.map((e) => ({ params: { file: e.slug }, props: { json: { id: at(`${e.slug}.json`), type: ['Achievement'], achievementType: 'CertificateOfCompletion', name: `${e.code} ${e.name}`, description: e.about, criteria: { narrative: e.criteria }, image: { id: at(`${e.slug}.png`), type: 'Image', caption: `${e.code} badge` } } } })),
];
export const GET: APIRoute = ({ props }) => new Response(JSON.stringify(props.json), { headers: { 'Content-Type': 'application/json' } });
