import type { Metadata } from 'next'
import PageHeader from '@/components/work/PageHeader'
import IndexRow from '@/components/work/IndexRow'

export const metadata: Metadata = {
  title: 'Now',
  description: 'What Nayan Kanaparthi is working on right now.',
}

// Update this date by hand whenever the list changes. It is never generated.
const updated = 'December 2026'

const now = [
  {
    title: 'Orivra public beta',
    body: 'Supporting the public beta of Orivra, which helps AI agents find the evidence behind an answer and say what they left out. Gmail works today. Drive and Slack connectors are designed, not built yet.',
    href: '/orivra',
  },
  {
    title: 'AIGIS v3.1',
    body: 'Shipped offline MITRE ATLAS threat modeling that the coding agent runs on its own, plus Codex support.',
    href: 'https://github.com/NayanKanaparthi/aigis',
  },
  {
    title: 'Research at the Berkley Center',
    body: 'Leading the Center’s research on how AI-native startups are built, eighteen case studies so far, and editing Leverage, its newsletter on how founders build with AI.',
    href: '/research',
  },
  {
    title: 'AI Build Lab for Founders',
    body: 'Building Claude plugin kits for the Center’s AI Build Lab for Founders.',
  },
  {
    title: 'Avis Budget Group',
    body: 'AI Solutions and Enablement Intern through December 2026, building enterprise AI applications and helping teams use AI effectively.',
  },
]

export default function NowPage() {
  return (
    <div className="mag">
      <div className="wrap page">
        <PageHeader
          title="Now"
          section={`Updated ${updated}, New York`}
        />
        <section className="sec first" aria-label="What I am doing now">
          <ul className="index two">
            {now.map((item) => (
              <IndexRow key={item.title} href={item.href} name={item.title}>
                {item.body}
              </IndexRow>
            ))}
          </ul>
          <p className="more">
            This is a{' '}
            <a href="https://nownownow.com/about" target="_blank" rel="noopener noreferrer">
              now page
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  )
}
