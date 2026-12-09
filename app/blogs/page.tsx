import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/posts'
import { getExternalWriting } from '@/lib/social'
import PageHeader from '@/components/work/PageHeader'
import IndexRow, { Smart } from '@/components/work/IndexRow'

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Essays and notes on AI systems, adoption, strategy and the economics of the AI buildout.',
}

function monthDay(date: string) {
  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
}

function monthYear(date: string) {
  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
}

export default async function BlogsPage() {
  const [posts, external] = await Promise.all([getAllPosts(), getExternalWriting()])

  // One feed: essays on this site plus posts and articles from LinkedIn, X and elsewhere.
  type Item = { key: string; href: string; title: string; date: string; where: string; summary?: string }
  const items: Item[] = [
    ...posts.map((post) => ({
      key: post.slug,
      href: `/blogs/${post.slug}`,
      title: post.title,
      date: post.date,
      where: post.pdfFile ? 'PDF' : `${post.readingTime} min read`,
      summary: post.summary || post.excerpt,
    })),
    ...external.map((e) => ({
      key: e.href,
      href: e.href,
      title: e.title,
      date: e.date,
      where: `On ${e.source}`,
      summary: e.summary,
    })),
  ].sort((x, y) => +new Date(y.date) - +new Date(x.date))

  const byYear = items.reduce<Record<string, Item[]>>((acc, item) => {
    const d = new Date(item.date)
    const year = Number.isNaN(d.getTime()) ? 'Undated' : String(d.getFullYear())
    ;(acc[year] ||= []).push(item)
    return acc
  }, {})
  const years = Object.keys(byYear).sort((x, y) => y.localeCompare(x))

  return (
    <div className="mag">
      <div className="wrap page">
        <PageHeader
          title="Writing"
        />

        {items.length === 0 ? (
          <p className="more">Nothing published yet.</p>
        ) : (
          years.map((year, n) => (
            <section key={year} className={`sec${n === 0 ? ' first' : ''}`} aria-labelledby={`y-${year}`}>
              <h2 className="yr" id={`y-${year}`}>
                {year}
              </h2>
              <ul className="index">
                {byYear[year].map((item) => (
                  <IndexRow
                    key={item.key}
                    href={item.href}
                    name={item.title}
                    kind={
                      <>
                        {monthDay(item.date)}
                        <br />
                        {item.where}
                      </>
                    }
                  >
                    {item.summary && <span className="clamp">{item.summary}</span>}
                  </IndexRow>
                ))}
              </ul>
            </section>
          ))
        )}

      </div>
    </div>
  )
}
