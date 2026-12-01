/**
 * Browser side of /u/{username}: re-reads the live profile (edits show at once,
 * a taken-down profile disappears) and, when the signed-in visitor owns the
 * page, switches to the owner view: edit pencils on every section, profile
 * strength and LinkedIn sharing. Used by the static page and the 404 fallback.
 */
import { getPublicByUsername, type PublicProfile } from './public-profile';
import { profileHtml } from './profile-page';
import { strength, linkedInShareUrl, linkedInPost, SITE_URL } from './pro';
import { flagOf, nameOf } from '@msdevbuild/config/country';
import { hint } from '@msdevbuild/config/account';
import { earnedBadges, medalSvg } from './badges';

const OPTS = { countryName: nameOf, flag: flagOf };

/** Broken photo (expired Google URL): show the initial instead. */
export function fixAvatars(root: ParentNode = document) {
  root.querySelectorAll<HTMLImageElement>('.pf-portrait img[data-initial], .pp-avatar img[data-initial]').forEach((img) => {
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
      const k = Math.min(1, (t - t0) / 1200);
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
      e.target.querySelectorAll<HTMLElement>('b[data-count]').forEach(count);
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
  const url = `${SITE_URL}/u/${p.username}/`;
  const b = fresh[0];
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

/** Everything the static HTML cannot do on its own. */
function enhance(root: HTMLElement) {
  animateProfile(root);
  root.querySelector('[data-cv]')?.addEventListener('click', () => print());
  bindCard(root);
  relativeTimes(root);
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
  if (nat && typeof navigator.share === 'function') {
    nat.hidden = false;
    nat.addEventListener('click', () => { void navigator.share({ title: nat.dataset.title, text: nat.dataset.title, url: nat.dataset.url }).catch(() => {}); });
  }
  root.querySelectorAll<HTMLButtonElement>('[data-copy-link]').forEach((copy) => copy.addEventListener('click', () => {
    void navigator.clipboard.writeText(copy.dataset.copyLink!).then(() => { const t = copy.innerHTML; copy.textContent = 'Link copied ✓'; setTimeout(() => { copy.innerHTML = t; }, 1600); });
  }));
}

/**
 * root: the element holding the rendered profile. builtUpdated: the updatedAt
 * the static HTML was built from ('' for the 404 fallback).
 */
export async function mountProfile(root: HTMLElement, username: string, builtUpdated: string): Promise<'live' | 'gone' | 'offline'> {
  fixAvatars(root);
  enhance(root);
  let live;
  try { live = await getPublicByUsername(username); } catch { return 'offline'; }
  if (!live) return 'gone';
  const owner = hint()?.uid === live.uid;
  if (owner || live.updatedAt !== builtUpdated) {
    root.innerHTML = profileHtml(live, { ...OPTS, owner });
    fixAvatars(root);
    enhance(root);
  }
  if (owner) { const w = document.createElement('div'); w.className = 'pf-wrap pf-owner-wrap'; w.append(ownerBar(live)); root.prepend(w); celebrateNewBadges(live); }
  return 'live';
}
