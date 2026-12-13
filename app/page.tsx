import Link from 'next/link'
import WorkMasthead from '@/components/home/WorkMasthead'
import { AigisScene, OrivraScene } from '@/components/home/ProductScenes'
import { getAllPosts } from '@/lib/posts'
import { getLatestEvent, getRecentRepos, timeAgo } from '@/lib/github'
import { builds, highlights, products, research } from '@/lib/portfolio'
import { getExternalWriting } from '@/lib/social'

function monthYear(date: string) {
  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
}

function Smart({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  if (href.startsWith('http') || href.startsWith('mailto:'))
    return (
      <a href={href} className={className} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    )
  // The product microsites are separate apps, so a full page load is the honest link.
  if (href === '/aigis' || href === '/orivra' || href === '/diorama')
    return (
      <a href={href} className={className}>
        {children}
      </a>
    )
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}

const nav = [
  { href: '/work', label: 'Work' },
  { href: '/aigis', label: 'AIGIS' },
  { href: '/orivra', label: 'Orivra' },
  { href: '/diorama', label: 'Diorama' },
  { href: '/research', label: 'Research' },
  { href: '/blogs', label: 'Writing' },
  { href: '/about', label: 'About' },
]

export default async function Home() {
  const [posts, repos, external, latest] = await Promise.all([
    getAllPosts(),
    getRecentRepos(4),
    getExternalWriting(),
    getLatestEvent(),
  ])
  const writing = [
    ...posts.map((p) => ({
      title: p.title,
      href: `/blogs/${p.slug}`,
      date: p.date,
      meta: monthYear(p.date),
      summary: p.summary || p.excerpt,
    })),
    ...external.map((w) => ({
      title: w.title,
      href: w.href,
      date: w.date,
      meta: `${w.source}, ${monthYear(w.date)}`,
      summary: w.summary || '',
    })),
  ].sort((a, b) => +new Date(b.date) - +new Date(a.date))
  // Lead with the newest piece published on this site; the rest follow by date.
  const leadIndex = Math.max(0, writing.findIndex((w) => w.href.startsWith('/blogs/') && w.summary))
  const leadEssay = writing[leadIndex]
  const moreEssays = writing.filter((_, i) => i !== leadIndex)
  const [leadPaper, ...morePapers] = research

  // GitHub's event feed can lag its repo data; show whichever is fresher.
  const newestRepo = repos[0]
  const live =
    newestRepo && (!latest || new Date(newestRepo.pushedAt) > new Date(latest.at))
      ? { url: newestRepo.url, summary: `Updated ${newestRepo.name}`, at: newestRepo.pushedAt }
      : latest

  // The cover masthead is set in the work itself: every line here is real.
  const coverLines = [
    'AIGIS: governance your AI coding agent can’t skip',
    '10,000+ downloads on npm and PyPI',
    'Orivra: help your AI find what matters',
    'MailWeave public beta',
    'Took a system from early idea to production at a Fortune 500 company',
    'An AI-native entrepreneurship ecosystem at NYU',
    'Discover, Build, Launch',
    '558 backend tests',
    '18 case studies',
    'Write the tests and evals first',
    'Diorama: a marketing team of AI agents',
    'MITRE ATLAS',
    'NIST AI RMF',
    'OWASP Top 10 for LLMs',
    'ISO/IEC 42001',
    ...builds.map((b) => b.title),
    ...builds.filter((b) => b.figure).map((b) => `${b.title}: ${b.figure}`),
    ...research.map((r) => r.title),
    ...posts.slice(0, 8).map((p) => p.title),
    ...repos.map((r) => `github.com/NayanKanaparthi/${r.name}`),
  ]

  return (
    <div className="mag">

      {/* Cover */}
      <header className="cover cover-v2" id="top">
        <div className="wrap cover-inner">
          <div className="topbar">
            <Link className="logo" href="/">
              Nayan Kanaparthi
            </Link>
            <nav className="nav" aria-label="Primary">
              {nav.map((n) => (
                <Smart key={n.href} href={n.href}>
                  {n.label}
                </Smart>
              ))}
            </nav>
          </div>
          <div className="folio">
            <span>Products, research and writing on AI</span>
            <span>New York, winter 2026</span>
          </div>
          <h1 className="sr-only">Closing the AI gap</h1>
          <WorkMasthead words={['CLOSING', 'THE AI GAP']} lines={coverLines} />
          <ul className="strap" aria-label="Where the gap lives">
            {['Infrastructure', 'Knowledge', 'Models', 'Trust', 'Adoption'].map((layer) => (
              <li key={layer}>{layer}</li>
            ))}
          </ul>
          <div className="cover-bottom">
            <div className="cover-copy">
              <p className="value">AI that reaches production, can be trusted and actually gets used.</p>
              <p>
                The AI gap is the distance between what models can do and what organizations actually get from them.
                My work closes it across the stack: AI products and infrastructure, tools that make agents trustworthy,
                and research on how AI is reshaping business.
              </p>
            </div>
            <ul className="teasers">
              <li>
                <Link href="/work/avis-global-procurement-ai">
                  <b>Idea to production</b>
                  <span>An AI product taken from early idea to production at a Fortune 500 company.</span>
                </Link>
              </li>
              <li>
                <a href="#aigis">
                  <b>Guardrails for coding agents</b>
                  <span>AIGIS, open source and downloaded 10,000+ times.</span>
                </a>
              </li>
              <li>
                <a href="#orivra">
                  <b>Answers with evidence</b>
                  <span>Orivra, so AI agents show what supports what they say.</span>
                </a>
              </li>
              <li>
                <Link href="/work/berkley-ai-native-ecosystem">
                  <b>An AI-native ecosystem at NYU</b>
                  <span>Founder kits, an assistant and research at NYU Stern’s Berkley Center for Entrepreneurship.</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </header>

      <div>

        {/* On the record */}
        <section className="record" id="record" aria-labelledby="rec-h">
          <div className="wrap">
            <div className="opener">
              <div className="folio">
                <span>Nayan Kanaparthi</span>
                <span>Selected outcomes</span>
              </div>
              <div className="opener-row">
                <h2 id="rec-h">Impact</h2>
              </div>
            </div>
            <div className="rec-grid">
              {highlights.map((h) => (
                <article key={h.lead} className={`rec ${h.size === 'lead' ? 'lead' : h.size === 'wide' ? 'nyu' : 'sm'}`}>
                  <Smart href={h.href || '#'} className="rec-link">
                    {h.figure && <span className="fig">{h.figure}</span>}
                    <h3>{h.lead}</h3>
                    <p>{h.body}</p>
                  </Smart>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Product spreads */}
        {products.map((p, i) => {
          const dark = i % 2 === 0
          const look = p.slug === 'diorama' ? 'diorama' : dark ? 'aigis on-dark' : 'orivra'
          return (
            <section
              key={p.slug}
              className={`spread ${look}`}
              id={p.slug}
              aria-labelledby={`${p.slug}-h`}
            >
              <div className="wrap">
                <div className="folio" style={{ paddingTop: 28 }}>
                  <span>Products</span>
                  <span>
                    {p.name}, {p.status.toLowerCase()}
                  </span>
                </div>
                <p className="wordmark sans" aria-hidden="true">
                  {p.name}
                </p>
                <div className="spread-grid">
                  <div className="pitch">
                    <h3 id={`${p.slug}-h`}>{p.tagline}</h3>
                    <p>{p.summary}</p>
                    <div className="facts">
                      {p.facts.map((f) => (
                        <div key={f.value}>
                          <b>{f.value}</b>
                          {f.label}
                        </div>
                      ))}
                    </div>
                    <div className="links">
                      <a className="primary" href={p.href}>
                        <span>Visit {p.name}</span>
                      </a>
                      {p.repo && (
                        <a href={p.repo} target="_blank" rel="noopener noreferrer">
                          <span>Source on GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="plates scene-wrap">
                    {p.slug === 'aigis' ? (
                      <AigisScene />
                    ) : p.slug === 'orivra' ? (
                      <OrivraScene />
                    ) : (
                      <figure className="dio-screen">
                        <div className="dio-label">
                          <span>● Replay the day</span>
                          <span>2x</span>
                        </div>
                        <a href={p.href} aria-label="Open Diorama">
                          <video autoPlay muted loop playsInline preload="metadata" poster="/diorama/replay-poster.jpg" aria-label="A replay of the Diorama office during a real working day">
                            <source src="/diorama/replay.mp4" type="video/mp4" />
                          </video>
                        </a>
                        <figcaption>{p.caption}</figcaption>
                      </figure>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )
        })}

        {/* Builds */}
        <section className="builds" id="builds" aria-labelledby="builds-h">
          <div className="wrap">
            <div className="opener">
              <div className="folio">
                <span>Nayan Kanaparthi</span>
                <span>Index</span>
              </div>
              <div className="opener-row">
                <h2 id="builds-h">Selected builds</h2>
              </div>
            </div>
            <ul className="index">
              {builds.map((b) => (
                <li key={b.title}>
                  <Smart href={b.href}>
                    <span className="nm">{b.title}</span>
                    <span className="kd">{b.kind}</span>
                    <span className="ds">
                      {b.summary}
                      {b.figure && <strong className="fg"> {b.figure}.</strong>}
                    </span>
                  </Smart>
                </li>
              ))}
            </ul>
            <p className="more">
              <Link href="/work">All work, case studies and projects</Link>
            </p>
          </div>
        </section>

        {/* Research */}
        <section className="research" id="research" aria-labelledby="res-h">
          <div className="wrap">
            <div className="opener">
              <div className="folio">
                <span>Nayan Kanaparthi</span>
                <span>Research</span>
              </div>
              <div className="opener-row">
                <h2 id="res-h">Research</h2>
              </div>
            </div>
            <div className="papers">
              <article className="paper lead">
                <h3>
                  <Smart href={leadPaper.href}>{leadPaper.title}</Smart>
                </h3>
                <p className="summary">{leadPaper.summary}</p>
                <p className="meta">
                  SSRN, {leadPaper.year}. <mark>Recent Top Paper</mark>
                </p>
              </article>
              <div className="paper-stack">
                {morePapers.map((r) => (
                  <article className="paper" key={r.title}>
                    <h3>
                      <Smart href={r.href}>{r.title}</Smart>
                    </h3>
                    <p className="meta">
                      {r.venue}, {r.year}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Writing */}
        {leadEssay && (
          <section className="writing" id="writing" aria-labelledby="wr-h">
            <div className="wrap">
              <div className="opener">
                <div className="folio">
                  <span>Nayan Kanaparthi</span>
                  <span>Writing</span>
                </div>
                <div className="opener-row">
                  <h2 id="wr-h">Writing</h2>
                </div>
              </div>
              <div className="essays">
                <article className="essay-lead">
                  <Smart href={leadEssay.href}>
                    <h3>{leadEssay.title}</h3>
                    {leadEssay.summary && <p>{leadEssay.summary}</p>}
                    <span className="date">{leadEssay.meta}</span>
                  </Smart>
                </article>
                <ul className="essay-list">
                  {moreEssays.slice(0, 5).map((e) => (
                    <li key={e.href}>
                      <Smart href={e.href}>
                        <span className="t">{e.title}</span>
                        <span className="date">{e.meta}</span>
                      </Smart>
                    </li>
                  ))}
                  <li>
                    <Link href="/blogs">
                      <span className="t all">All writing</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* GitHub */}
        {repos.length > 0 && (
          <section className="lately" aria-labelledby="gh-h">
            <div className="wrap">
              <div className="lately-head">
                <h2 id="gh-h">Lately on GitHub</h2>
                {live && (
                  <a className="live" href={live.url} target="_blank" rel="noopener noreferrer">
                    <span className="pulse" aria-hidden="true" />
                    {live.summary}, {timeAgo(live.at)}
                  </a>
                )}
                <a href="https://github.com/NayanKanaparthi" target="_blank" rel="noopener noreferrer">
                  All repositories
                </a>
              </div>
              <ul className="repos">
                {repos.map((r) => (
                  <li key={r.name}>
                    <a href={r.url} target="_blank" rel="noopener noreferrer">
                      <span className="rn">{r.name}</span>
                      <span className="rd">{r.description}</span>
                      <span className="rm">
                        Updated {timeAgo(r.pushedAt)}
                        {r.language ? `, ${r.language}` : ''}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
