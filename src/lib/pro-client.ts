/**
 * Browser side of /u/{username}: re-reads the live profile (edits show at once,
 * a taken-down profile disappears) and, when the signed-in visitor owns the
 * page, switches to the owner view: edit pencils on every section, profile
 * strength and LinkedIn sharing. Used by the static page and the 404 fallback.
 */
import { getPublicByUsername, type PublicProfile } from './public-profile';
import { profileHtml, strength, linkedInShareUrl, linkedInPost, SITE_URL } from './pro';
import { flagOf, nameOf } from '@msdevbuild/config/country';
import { hint } from '@msdevbuild/config/account';

const OPTS = { countryName: nameOf, flag: flagOf };

/** Broken photo (expired Google URL): show the initial instead. */
export function fixAvatars(root: ParentNode = document) {
  root.querySelectorAll<HTMLImageElement>('.pp-avatar img[data-initial]').forEach((img) => {
    const swap = () => { const s = document.createElement('span'); s.textContent = img.dataset.initial || '?'; img.replaceWith(s); };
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
 * root: the element holding the rendered profile. builtUpdated: the updatedAt
 * the static HTML was built from ('' for the 404 fallback).
 */
export async function mountProfile(root: HTMLElement, username: string, builtUpdated: string): Promise<'live' | 'gone' | 'offline'> {
  fixAvatars(root);
  let live;
  try { live = await getPublicByUsername(username); } catch { return 'offline'; }
  if (!live) return 'gone';
  const owner = hint()?.uid === live.uid;
  if (owner || live.updatedAt !== builtUpdated) {
    root.innerHTML = profileHtml(live, { ...OPTS, owner });
    fixAvatars(root);
  }
  if (owner) root.prepend(ownerBar(live));
  return 'live';
}
