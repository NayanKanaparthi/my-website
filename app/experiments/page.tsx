import { getExperiments } from '@/lib/content'
import PageHeader from '@/components/work/PageHeader'
import IndexRow from '@/components/work/IndexRow'

export const metadata = { title: 'Experiments' }

export default async function ExperimentsPage() {
  const experiments = (await getExperiments()).filter((e) => !(e as any).archived)

  return (
    <div className="mag">
      <div className="wrap page">
        <PageHeader
          title="Experiments"
          section="Studies and prototypes"
        />
        <section className="sec first" aria-label="Experiments">
          <ul className="index">
            {experiments.map((e) => (
              <IndexRow key={e.title} name={e.title} kind={e.status}>
                {e.description}
                {e.tags && e.tags.length > 0 && <span className="tags">{e.tags.join(', ')}</span>}
              </IndexRow>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
