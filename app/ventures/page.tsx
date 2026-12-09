import { getVentures } from '@/lib/content'
import PageHeader from '@/components/work/PageHeader'
import IndexRow from '@/components/work/IndexRow'

export const metadata = { title: 'Things I have started' }

export default async function VenturesPage() {
  const ventures = (await getVentures()).filter((v) => !(v as any).archived)

  return (
    <div className="mag">
      <div className="wrap page">
        <PageHeader
          title="Things I have started"
          section="Ventures"
          long
        />
        <section className="sec first" aria-label="Things I have started">
          <ul className="index">
            {ventures.map((v) => (
              <IndexRow
                key={v.title}
                href={v.link || undefined}
                name={v.title}
                kind={[v.year, v.status].filter(Boolean).join(', ')}
              >
                {v.description}
              </IndexRow>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
