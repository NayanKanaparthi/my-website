import type { Metadata } from 'next'
import Link from 'next/link'
import { getAboutContent } from '@/lib/content'
import { profile } from '@/lib/portfolio'
import PageHeader from '@/components/work/PageHeader'

export const metadata: Metadata = {
  title: 'About',
  description: 'Background, experience and education of Nayan Kanaparthi, AI engineer and MS student at NYU.',
}

type Role = {
  title: string
  company: string
  location?: string
  startDate: string
  endDate?: string
  description?: string
}

/** Descriptions are stored as a lead sentence followed by "- " bullet lines. */
function Description({ text }: { text?: string }) {
  if (!text) return null
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean)
  const lead = lines.filter((l) => !l.startsWith('- '))
  const bullets = lines.filter((l) => l.startsWith('- ')).map((l) => l.slice(2))
  return (
    <div className="desc">
      {lead.length > 0 && <p>{lead[0]}</p>}
      {bullets.length > 0 && (
        <ul className="blt">
          {bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
      {lead.slice(1).map((l) => (
        <p key={l} className="fine">
          {l}
        </p>
      ))}
    </div>
  )
}

function RoleList({ roles }: { roles: Role[] }) {
  return (
    <ol className="entries">
      {roles.map((role, i) => (
        <li key={`${role.company}-${role.title}-${i}`} className="entry">
          <p className="side">
            {role.startDate}
            <br />
            {role.endDate ? `to ${role.endDate}` : 'to now'}
          </p>
          <div className="body">
            <h3>{role.company}</h3>
            <p className="role">
              {role.title}
              {role.location && `, ${role.location}`}
            </p>
            <Description text={role.description} />
          </div>
        </li>
      ))}
    </ol>
  )
}

export default async function AboutPage() {
  const about = await getAboutContent()
  const skills = Object.entries(about.skills || {}).filter(([, items]) => (items as string[]).length > 0)

  return (
    <div className="mag">
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <filter id="duo" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values=".30 .55 .15 0 0  .30 .55 .15 0 0  .30 .55 .15 0 0  0 0 0 1 0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.075 0.20 0.80 1" />
            <feFuncG type="table" tableValues="0.094 0.15 0.55 0.91" />
            <feFuncB type="table" tableValues="0.169 0.20 0.47 0.86" />
          </feComponentTransfer>
        </filter>
      </svg>

      <div className="wrap">
        <PageHeader title="About" intro="Closing the AI gap: AI that reaches production, can be trusted and actually gets used." />

        <div className="me-grid">
          <figure className="me-fig">
            <img
              src="/portfolio/portrait.jpg"
              width={922}
              height={1131}
              alt="Portrait of Nayan Kanaparthi in a charcoal suit and blue tie, smiling"
              loading="lazy"
            />
          </figure>
          <div className="me-copy">
            {about.bio && (
              <div className="lede">
                {about.bio
                  .split(/\n+/)
                  .filter(Boolean)
                  .map((para) => (
                    <p key={para.slice(0, 40)}>{para}</p>
                  ))}
              </div>
            )}
            <div className="btns">
              <a href={`mailto:${profile.email}`}>Email</a>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <Link href="/now">What I am doing now</Link>
            </div>
          </div>
        </div>
      </div>


      <div className="wrap page">
        {about.professionalExperience?.length > 0 && (
          <section className="sec first" aria-labelledby="exp-h">
            <div className="sec-h">
              <h2 id="exp-h">Experience</h2>
            </div>
            <RoleList roles={about.professionalExperience} />
          </section>
        )}

        {about.education?.length > 0 && (
          <section className="sec" aria-labelledby="edu-h">
            <div className="sec-h">
              <h2 id="edu-h">Education</h2>
            </div>
            <ol className="entries">
              {about.education.map((edu, i) => (
                <li key={`${edu.university}-${i}`} className="entry">
                  <p className="side">{edu.year}</p>
                  <div className="body">
                    <h3>{edu.university.trim()}</h3>
                    <p className="role">
                      {edu.major}
                      {edu.location && `, ${edu.location}`}
                    </p>
                    {edu.relevantCoursework && (
                      <div className="desc">
                        <p>Coursework: {edu.relevantCoursework}</p>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {about.leadershipExperience?.length > 0 && (
          <section className="sec" aria-labelledby="lead-h">
            <div className="sec-h">
              <h2 id="lead-h">Leadership and community</h2>
            </div>
            <RoleList roles={about.leadershipExperience} />
          </section>
        )}

        {skills.length > 0 && (
          <section className="sec" aria-labelledby="kit-h">
            <div className="sec-h">
              <h2 id="kit-h">Toolkit</h2>
            </div>
            <dl className="entries kit">
              {skills.map(([category, items]) => (
                <div key={category} className="entry tight">
                  <dt className="side">{category}</dt>
                  <dd className="body">{(items as string[]).join(', ')}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </div>
  )
}
