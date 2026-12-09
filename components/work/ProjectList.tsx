import type { Project } from '@/lib/content'
import IndexRow, { Smart } from '@/components/work/IndexRow'

function yearOf(date?: string) {
  if (!date) return ''
  const d = new Date(date)
  return Number.isNaN(d.getTime()) ? '' : String(d.getFullYear())
}

export default function ProjectList({ projects }: { projects: Project[] }) {
  const visible = projects.filter((p) => !(p as any).archived)
  if (visible.length === 0) {
    return <p className="more">Nothing here yet.</p>
  }
  return (
    <ul className="index">
      {visible.map((p) => {
        const both = !!p.githubLink && !!p.projectLink
        const single = p.projectLink || p.githubLink
        const kind = [yearOf(p.date), p.category].filter(Boolean).join(', ')
        if (both) {
          // Two destinations cannot share one anchor, so the row holds two real links.
          return (
            <li key={p.title}>
              <div className="row hov">
                <span className="nm">{p.title}</span>
                <span className="kd">{kind}</span>
                <span className="ds">
                  {p.description}
                  <span className="rl">
                    <Smart href={p.githubLink!}>GitHub</Smart>
                    <Smart href={p.projectLink!}>Live</Smart>
                  </span>
                </span>
              </div>
            </li>
          )
        }
        return (
          <IndexRow key={p.title} href={single} name={p.title} kind={kind}>
            {p.description}
          </IndexRow>
        )
      })}
    </ul>
  )
}
