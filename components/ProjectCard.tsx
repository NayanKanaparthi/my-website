import Link from 'next/link'
import { formatDate } from '@/lib/utils'

interface ProjectCardProps {
  project: {
    title: string
    description: string
    image?: string
    githubLink?: string
    projectLink?: string
    type?: 'project' | 'paper' | 'website'
    category?: string
    date?: string
    tags?: string[]
  }
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const href = project.projectLink || project.githubLink
  const external = !!href && href.startsWith('http')
  const meta = [project.category, project.date ? formatDate(project.date) : ''].filter(Boolean)

  const body = (
    <>
      {project.image && (
        <div className="aspect-[16/9] w-full overflow-hidden border-b border-ink bg-paper">
          <img src={project.image} alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
      )}
      <div className="flex flex-1 flex-col pb-6 pt-4">
        <h3 className="font-display text-2xl leading-tight text-ink">
          {project.title}
        </h3>
        {meta.length > 0 && <p className="mt-1.5 font-sans text-sm font-semibold text-muted">{meta.join(', ')}</p>}
        <p className="mt-3 flex-1 font-serif text-[1.0625rem] leading-relaxed text-muted">{project.description}</p>
        {project.tags && project.tags.length > 0 && (
          <p className="mt-4 font-sans text-sm text-muted">{project.tags.slice(0, 3).join(', ')}</p>
        )}
      </div>
    </>
  )
  const className =
    'group flex h-full flex-col overflow-hidden border-t-2 border-ink bg-paper transition-colors duration-150 hover:bg-tomato'

  if (!href) return <div className={className}>{body}</div>
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {body}
    </a>
  ) : (
    <Link href={href} className={className}>
      {body}
    </Link>
  )
}
