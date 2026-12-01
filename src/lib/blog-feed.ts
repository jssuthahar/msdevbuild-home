/**
 * Newest posts from blog.msdevbuild.com, read from its RSS feed at build time.
 * The links stay on the blog (its canonical URLs), so search credit stays there.
 * A failed fetch returns [] and the home page hides the section: a blog hiccup
 * must never break a home deploy.
 */
import { BLOG_FEED } from '../config';

export interface FeedPost {
  title: string;
  link: string;
  description: string;
  date: Date | null;
}

const decode = (s: string) =>
  s
    .replace(/^<!\[CDATA\[|\]\]>$/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .trim();

const tag = (item: string, name: string) => {
  const m = item.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : '';
};

export async function latestPosts(limit = 6): Promise<FeedPost[]> {
  try {
    const r = await fetch(BLOG_FEED, { signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const xml = await r.text();
    const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
    return items.slice(0, limit).map((item) => {
      const pub = tag(item, 'pubDate');
      const description = tag(item, 'description').replace(/<[^>]+>/g, '');
      return {
        title: tag(item, 'title'),
        link: tag(item, 'link'),
        description: description.length > 160 ? `${description.slice(0, 157).trimEnd()}…` : description,
        date: pub ? new Date(pub) : null,
      };
    }).filter((p) => p.title && /^https:\/\//.test(p.link));
  } catch (e) {
    console.warn(`[blog-feed] ${BLOG_FEED} unavailable, hiding latest posts: ${(e as Error).message}`);
    return [];
  }
}

/** How many articles the blog has (its search index), for the home stats. 0 if unreachable. */
export async function articleCount(): Promise<number> {
  try {
    const r = await fetch(`${BLOG_FEED.replace(/\/rss\.xml$/, '')}/search-index.json`, { signal: AbortSignal.timeout(8000) });
    if (!r.ok) return 0;
    const all = (await r.json()) as { kind?: string }[];
    return all.filter((x) => x.kind === 'Post').length;
  } catch {
    return 0;
  }
}
