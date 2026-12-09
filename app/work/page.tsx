import Link from 'next/link'
import { splitMetric } from '@/lib/utils'
import { getProjects, getWorkItems } from '@/lib/content'
import { builds } from '@/lib/portfolio'
import PageHeader from '@/components/work/PageHeader'
import ProjectList from '@/components/work/ProjectList'
import IndexRow from '@/components/work/IndexRow'
import { orderCaseStudies } from '@/components/work/order'

export const metadata = {
  title: 'Work',
  description: 'Case studies, builds and projects by Nayan Kanaparthi.',
}

function categories(category?: string) {
  return (category || '')
    .split(',')
    .map((c) => c.trim())
    .filter(Boolean)
    .slice(0, 3)
    .join(', ')
}

export default async function WorkPage() {
  const [items, projects] = await Promise.all([getWorkItems(), getProjects()])
  const caseStudies = orderCaseStudies(items)

  return (
    <div className="mag">
      <div className="wrap page">
        <PageHeader
          title="Work"
          section="Case studies and builds"
        />

        <section className="sec first" aria-labelledby="cs-h">
          <div className="sec-h">
            <h2 id="cs-h">Case studies</h2>
          </div>
          <ul className="index">
            {caseStudies.map((study) => {
              const { value, label } = splitMetric((study as any).metric)
              return (
                <IndexRow
                  key={study.slug}
                  href={`/work/${study.slug}`}
                  name={study.title}
                  kind={[study.client, study.year].filter(Boolean).join(', ')}
                >
                  {value && (
                    <>
                      <strong className="fg">{value}</strong> {label}
                      <span className="tags">{categories(study.category)}</span>
                    </>
                  )}
                  {!value && categories(study.category)}
                </IndexRow>
              )
            })}
          </ul>
        </section>

        <section className="sec" aria-labelledby="bd-h">
          <div className="sec-h">
            <h2 id="bd-h">Selected builds</h2>
          </div>
          <ul className="index">
            {builds.map((b) => (
              <IndexRow key={b.title} href={b.href} name={b.title} kind={[b.kind, b.year].filter(Boolean).join(', ')}>
                {b.summary}
                {b.figure && <strong className="fg"> {b.figure}.</strong>}
              </IndexRow>
            ))}
          </ul>
        </section>

        <section className="sec" aria-labelledby="pj-h">
          <div className="sec-h">
            <h2 id="pj-h">Projects and tools</h2>
          </div>
          <ProjectList projects={projects} />
        </section>

        <p className="more">
          More: <Link href="/experiments">Experiments</Link>, <Link href="/talks">Talks and teaching</Link> and{' '}
          <Link href="/ventures">Things I have started</Link>.
        </p>
      </div>
    </div>
  )
}
