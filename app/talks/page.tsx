import { getTalks } from '@/lib/content'
import PageHeader from '@/components/work/PageHeader'
import IndexRow from '@/components/work/IndexRow'

export const metadata = { title: 'Talks and teaching' }

export default async function TalksPage() {
  const talks = (await getTalks()).filter((t) => !(t as any).archived)

  return (
    <div className="mag">
      <div className="wrap page">
        <PageHeader
          title="Talks and teaching"
          section="Talks"
          long
        />
        <section className="sec first" aria-label="Talks and teaching">
          <ul className="index">
            {talks.map((t) => (
              <IndexRow key={t.title} name={t.title} kind={[t.year, t.type].filter(Boolean).join(', ')}>
                {t.description}
                {t.venue && <span className="tags">{t.venue}</span>}
              </IndexRow>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
