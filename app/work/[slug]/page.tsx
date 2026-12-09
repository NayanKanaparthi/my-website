import Link from 'next/link'
import { splitMetric } from '@/lib/utils'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getWorkItems } from '@/lib/content'
import { orderCaseStudies } from '@/components/work/order'

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const items = await getWorkItems()
  const study = items.find((i) => i.slug === params.slug)
  if (!study) return { title: 'Case study' }
  return { title: study.title, description: study.context?.slice(0, 160) }
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="cs-sec" aria-label={title}>
      <h2>{title}</h2>
      <div className="txt">{children}</div>
    </section>
  )
}

function RuledList({ items }: { items: string[] }) {
  return (
    <ol className="cs-list">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ol>
  )
}

export default async function CaseStudyPage({ params }: { params: { slug: string } }) {
  const workItems = await getWorkItems()
  const visible = orderCaseStudies(workItems)
  const study = workItems.find((item) => item.slug === params.slug)
  if (!study) notFound()

  const isAvis = study.slug === 'avis-global-procurement-ai'
  const { value: metricValue, label: metricLabel } = splitMetric((study as any).metric)

  const idx = visible.findIndex((i) => i.slug === study.slug)
  const next = visible.length > 1 && idx !== -1 ? visible[(idx + 1) % visible.length] : visible.find((i) => i.slug !== study.slug) || null

  const blocks: { title: string; node: React.ReactNode }[] = []
  if (study.context) blocks.push({ title: 'Context', node: <p>{study.context}</p> })
  if (study.problem) blocks.push({ title: 'Problem', node: <p>{study.problem}</p> })
  if (study.approach) blocks.push({ title: 'Approach', node: <p>{study.approach}</p> })
  if (study.frameworks && study.frameworks.length > 0) {
    blocks.push({
      title: isAvis ? 'Capabilities' : 'Frameworks',
      node: <p>{study.frameworks.join('; ')}.</p>,
    })
  }
  if (study.implementation && study.implementation.length > 0)
    blocks.push({ title: isAvis ? 'Contributions' : 'Implementation', node: <RuledList items={study.implementation} /> })
  if (study.outcomes && study.outcomes.length > 0)
    blocks.push({ title: 'Outcomes', node: <RuledList items={study.outcomes} /> })
  if (study.learnings && study.learnings.length > 0)
    blocks.push({ title: 'Learnings', node: <RuledList items={study.learnings} /> })

  const meta = [
    { k: 'Client', v: study.client },
    { k: 'Year', v: study.year },
    { k: 'Category', v: study.category },
  ].filter((m) => m.v)

  return (
    <article className="mag">
      <header className="band ink on-dark cs-head">
        <div className="wrap">
          <div className="opener inner">
            <div className="folio">
              <span>Nayan Kanaparthi</span>
              <span>Case study</span>
            </div>
          </div>
          <p className="back">
            <Link href="/work">All work</Link>
          </p>
          <h1>{study.title}</h1>
          <div className="cs-facts">
            <dl className="cs-meta">
              {meta.map((m) => (
                <div key={m.k}>
                  <dt>{m.k}</dt>
                  <dd>{m.v}</dd>
                </div>
              ))}
            </dl>
            {metricValue && (
              <div className="cs-metric">
                <p className="cs-fig">{metricValue}</p>
                {metricLabel && <p className="cs-fig-l">{metricLabel}</p>}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="wrap cs-body">
        {blocks.map((b) => (
          <Section key={b.title} title={b.title}>
            {b.node}
          </Section>
        ))}
      </div>

      {next && next.slug !== study.slug && (
        <nav aria-label="Next case study" className="wrap cs-next">
          <p className="kd">Next case study</p>
          <Link href={`/work/${next.slug}`}>{next.title}</Link>
        </nav>
      )}
    </article>
  )
}
