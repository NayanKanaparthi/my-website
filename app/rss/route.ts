import { getAllPosts } from '@/lib/posts'

// The live site. nayankanaparthi.com does not resolve, so every feed link must use this origin.
const SITE_URL = 'https://www.nayankanaparthi.dev'

function xml(value: string = '') {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const posts = await getAllPosts()

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Nayan Kanaparthi</title>
    <description>Writing on building and testing AI systems, AI adoption, and technology strategy.</description>
    <link>${SITE_URL}</link>
    <atom:link href="${SITE_URL}/rss" rel="self" type="application/rss+xml"/>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${posts
      .map(
        (post) => `    <item>
      <title>${xml(post.title)}</title>
      <description>${xml(post.summary || post.excerpt)}</description>
      <link>${SITE_URL}/blogs/${post.slug}</link>
      <guid>${SITE_URL}/blogs/${post.slug}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
    </item>`
      )
      .join('\n')}
  </channel>
</rss>`

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  })
}


