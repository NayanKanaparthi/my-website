/**
 * Writing published elsewhere, merged into one feed:
 *   - X: automatic, through the official API, when X_BEARER_TOKEN and X_USER_ID are set.
 *   - Saved links: LinkedIn (or any) URLs added in the admin panel, stored in content/elsewhere.json.
 *   - RSS: any feed in SOCIAL_RSS_FEEDS (comma separated), for a Substack later.
 * Every source fails quietly, so the site never breaks when a network or key is missing.
 */
import { readContent } from './content'
import { elsewhereWriting } from './portfolio'

export interface ExternalPost {
  title: string
  summary?: string
  href: string
  date: string
  source: string
}

const X_HANDLE = process.env.X_USERNAME || 'NayanKanaparthi'

// Lines of a post read like prose; keep the first sentence or line as a title.
function titleFrom(text: string, max = 110) {
  const clean = text.replace(/https?:\/\/\S+/g, '').replace(/\s+/g, ' ').trim()
  const first = clean.split(/(?<=[.!?])\s|\n/)[0] || clean
  return first.length > max ? `${first.slice(0, max - 1).trimEnd()}…` : first
}

/** Original posts and articles from X. Replies and reposts are left out. */
export async function getXPosts(limit = 10): Promise<ExternalPost[]> {
  const token = process.env.X_BEARER_TOKEN
  const userId = process.env.X_USER_ID
  if (!token || !userId) return []
  try {
    const url =
      `https://api.x.com/2/users/${userId}/tweets?max_results=${Math.min(Math.max(limit, 5), 100)}` +
      '&exclude=replies,retweets&tweet.fields=created_at,note_tweet,article'
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      // Billed per post returned, so check a few times a day rather than every request.
      next: { revalidate: 60 * 60 * 3, tags: ['social'] },
    })
    if (!res.ok) return []
    const json = (await res.json()) as { data?: any[] }
    return (json.data || []).map((t) => {
      const text: string = t.note_tweet?.text || t.text || ''
      const articleTitle: string | undefined = t.article?.title
      return {
        title: articleTitle || titleFrom(text),
        summary: articleTitle ? undefined : text.length > 120 ? titleFrom(text.slice(titleFrom(text).length), 180) : undefined,
        href: `https://x.com/${X_HANDLE}/status/${t.id}`,
        date: t.created_at,
        source: articleTitle ? 'X article' : 'X',
      }
    })
  } catch {
    return []
  }
}

/** Links saved from the admin panel (LinkedIn posts and articles, mostly). */
export async function getSavedLinks(): Promise<ExternalPost[]> {
  try {
    const saved = await readContent<ExternalPost[]>('elsewhere.json', [])
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

function tag(xml: string, name: string) {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, 'i'))
  if (!m) return ''
  return m[1]
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .trim()
}

/** Any RSS feeds listed in SOCIAL_RSS_FEEDS, such as a Substack. */
export async function getRssPosts(): Promise<ExternalPost[]> {
  const feeds = (process.env.SOCIAL_RSS_FEEDS || '')
    .split(',')
    .map((f) => f.trim())
    .filter(Boolean)
  const all = await Promise.all(
    feeds.map(async (feed) => {
      try {
        const res = await fetch(feed, { next: { revalidate: 60 * 30, tags: ['social'] } })
        if (!res.ok) return []
        const xml = await res.text()
        const host = new URL(feed).hostname.replace(/^www\./, '')
        const source = host.endsWith('substack.com') ? 'Substack' : host
        return (xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || []).slice(0, 20).map((item) => ({
          title: tag(item, 'title'),
          summary: tag(item, 'description').slice(0, 220) || undefined,
          href: tag(item, 'link'),
          date: new Date(tag(item, 'pubDate') || Date.now()).toISOString(),
          source,
        }))
      } catch {
        return []
      }
    })
  )
  return all.flat().filter((p) => p.title && p.href)
}

/** Everything published elsewhere, newest first, without duplicates. */
export async function getExternalWriting(): Promise<ExternalPost[]> {
  const [x, saved, rss] = await Promise.all([getXPosts(), getSavedLinks(), getRssPosts()])
  const seed: ExternalPost[] = elsewhereWriting.map((w) => ({
    title: w.title,
    href: w.href,
    date: w.date,
    source: w.venue,
  }))
  const seen = new Set<string>()
  return [...saved, ...x, ...rss, ...seed]
    .filter((p) => {
      const key = p.href.replace(/[?#].*$/, '').replace(/\/$/, '')
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
}

/** Best-effort preview for a pasted link: Open Graph tags, or X's free oEmbed. */
export async function previewLink(url: string): Promise<Partial<ExternalPost>> {
  const u = new URL(url)
  const host = u.hostname.replace(/^www\./, '')
  if (host === 'x.com' || host === 'twitter.com') {
    try {
      const res = await fetch(`https://publish.x.com/oembed?omit_script=1&url=${encodeURIComponent(url)}`)
      if (res.ok) {
        const j = (await res.json()) as { html?: string }
        const text = (j.html || '').match(/<p[^>]*>([\s\S]*?)<\/p>/)?.[1]?.replace(/<[^>]+>/g, ' ') || ''
        const date = (j.html || '').match(/>([A-Z][a-z]+ \d{1,2}, \d{4})<\/a>\s*<\/blockquote>/)?.[1]
        return {
          title: titleFrom(text),
          date: date ? new Date(date).toISOString() : undefined,
          source: 'X',
        }
      }
    } catch {
      /* fall through */
    }
    return { source: 'X' }
  }
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; nayankanaparthi.dev link preview)', Accept: 'text/html' },
      redirect: 'follow',
    })
    // LinkedIn sends missing or private posts to a generic page; treat that as no preview.
    if (/article_not_found|authwall|\/login/.test(res.url)) return { source: 'LinkedIn' }
    const html = res.ok ? await res.text() : ''
    const meta = (prop: string) =>
      html.match(new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]+content=["']([^"']+)["']`, 'i'))?.[1] ||
      html.match(new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${prop}["']`, 'i'))?.[1]
    const decode = (s?: string) =>
      s?.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    const published = meta('article:published_time') || meta('og:article:published_time')
    return {
      title: decode(meta('og:title') || html.match(/<title>([^<]+)<\/title>/i)?.[1])?.replace(/\s*\|\s*LinkedIn\s*$/i, ''),
      summary: decode(meta('og:description') || meta('description'))?.slice(0, 220),
      date: published ? new Date(published).toISOString() : undefined,
      source: host.includes('linkedin.com') ? 'LinkedIn' : host.endsWith('substack.com') ? 'Substack' : host,
    }
  } catch {
    return { source: host.includes('linkedin.com') ? 'LinkedIn' : host }
  }
}
