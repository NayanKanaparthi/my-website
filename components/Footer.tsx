import Link from 'next/link'
import { profile } from '@/lib/portfolio'

const elsewhere = [
  { label: 'Email', handle: profile.email, href: `mailto:${profile.email}` },
  { label: 'GitHub', handle: 'NayanKanaparthi', href: profile.links.github },
  { label: 'LinkedIn', handle: 'nayan-kanaparthi', href: profile.links.linkedin },
  { label: 'X', handle: 'NayanKanaparthi', href: profile.links.x },
  { label: 'YouTube', handle: '@llnayanll', href: profile.links.youtube },
]

const site = [
  { label: 'Work', href: '/work' },
  { label: 'AIGIS', href: '/aigis', hard: true },
  { label: 'Orivra', href: '/orivra', hard: true },
  { label: 'Diorama', href: '/diorama', hard: true },
  { label: 'Research', href: '/research' },
  { label: 'Writing', href: '/blogs' },
  { label: 'Now', href: '/now' },
  { label: 'RSS', href: '/rss', hard: true },
]

export default function Footer() {
  return (
    <footer className="mag" id="about-footer">
      <div className="foot on-dark">
        <div className="wrap">
          <div className="foot-grid">
            <div className="about">
              <h2>About</h2>
              <p>
                My work closes the AI gap: AI products and infrastructure that reach production, tools that make AI
                agents trustworthy, and research on how AI is reshaping business. I study Management of Technology at
                NYU, with a focus on AI in business strategy and finance.
              </p>
              <p>
                I live in New York. <Link href="/about">More about me</Link>, or write to me any time.
              </p>
            </div>
            <ul className="else" aria-label="Elsewhere">
              {elsewhere.map((e) => (
                <li key={e.label}>
                  <a href={e.href} {...(e.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    <span className="n">{e.label}</span>
                    <span className="h">{e.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="colophon">
            <span>© {new Date().getFullYear()} Nayan Kanaparthi. Set in Archivo and Source Serif 4. Made in New York.</span>
            <nav aria-label="Footer">
              {site.map((s) =>
                s.hard ? (
                  <a key={s.href} href={s.href}>
                    {s.label}
                  </a>
                ) : (
                  <Link key={s.href} href={s.href}>
                    {s.label}
                  </Link>
                )
              )}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
