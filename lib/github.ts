/**
 * Live GitHub activity. Refreshed every five minutes, and instantly when the
 * GitHub webhook calls /api/revalidate. GITHUB_TOKEN is optional but raises the
 * rate limit from 60 to 5,000 requests an hour.
 */
export interface RepoActivity {
  name: string
  description: string
  url: string
  pushedAt: string
  language: string | null
  stars: number
}

export interface LatestEvent {
  repo: string
  url: string
  summary: string
  at: string
}

const USER = 'NayanKanaparthi'
// Repos that are not mine to feature.
const HIDE = new Set(['my-website'])

function headers(): HeadersInit {
  const h: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'nayankanaparthi.dev' }
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  return h
}

const cache = { revalidate: 300, tags: ['github'] }

export async function getRecentRepos(limit = 4): Promise<RepoActivity[]> {
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=20&type=owner`, {
      headers: headers(),
      next: cache,
    })
    if (!res.ok) return []
    const repos = (await res.json()) as any[]
    return repos
      .filter((r) => !r.fork && !r.private && !HIDE.has(r.name) && r.description)
      .slice(0, limit)
      .map((r) => ({
        name: r.name,
        // Site voice avoids em dashes; repo descriptions are written elsewhere.
        description: String(r.description).replace(/\s*—\s*/g, ', ').trim(),
        url: r.html_url,
        pushedAt: r.pushed_at,
        language: r.language,
        stars: r.stargazers_count,
      }))
  } catch {
    return []
  }
}

/** The most recent public thing that happened on GitHub, in one line. */
export async function getLatestEvent(): Promise<LatestEvent | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/events/public?per_page=30`, {
      headers: headers(),
      next: cache,
    })
    if (!res.ok) return null
    const events = (await res.json()) as any[]
    for (const e of events) {
      const repo = String(e.repo?.name || '').split('/')[1] || ''
      if (!repo || HIDE.has(repo)) continue
      const url = `https://github.com/${e.repo.name}`
      if (e.type === 'PushEvent') {
        const n = e.payload?.size ?? e.payload?.commits?.length ?? 1
        return { repo, url, summary: `Pushed ${n} commit${n === 1 ? '' : 's'} to ${repo}`, at: e.created_at }
      }
      if (e.type === 'ReleaseEvent')
        return { repo, url, summary: `Released ${e.payload?.release?.tag_name || 'a new version'} of ${repo}`, at: e.created_at }
      if (e.type === 'CreateEvent' && e.payload?.ref_type === 'repository')
        return { repo, url, summary: `Started ${repo}`, at: e.created_at }
      if (e.type === 'PullRequestEvent' && e.payload?.action === 'closed' && e.payload?.pull_request?.merged)
        return { repo, url, summary: `Merged a pull request in ${repo}`, at: e.created_at }
    }
    return null
  } catch {
    return null
  }
}

export function timeAgo(iso: string, now = Date.now()) {
  const s = Math.max(0, Math.round((now - new Date(iso).getTime()) / 1000))
  if (s < 90) return 'just now'
  const m = Math.round(s / 60)
  if (m < 60) return `${m} minutes ago`
  const h = Math.round(m / 60)
  if (h < 36) return `${h} hour${h === 1 ? '' : 's'} ago`
  const d = Math.round(h / 24)
  if (d < 30) return `${d} days ago`
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
}
