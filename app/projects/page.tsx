import { getProjects } from '@/lib/content'
import PageHeader from '@/components/work/PageHeader'
import ProjectList from '@/components/work/ProjectList'

export const metadata = { title: 'Projects' }

export default async function ProjectsPage() {
  const projects = await getProjects()
  return (
    <div className="mag">
      <div className="wrap page">
        <PageHeader
          title="Projects"
          section="Tools and papers"
        />
        <section className="sec first" aria-label="Projects">
          <ProjectList projects={projects} />
        </section>
      </div>
    </div>
  )
}
