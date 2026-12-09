'use client'

import { useEffect, useState } from 'react'

interface Post {
  title: string
  summary?: string
  href: string
  date: string
  source: string
}

/**
 * Writing published elsewhere. Paste a LinkedIn (or X, Substack, any) link after
 * posting it; the site reads the title, summary and date and adds it to Writing.
 */
export default function ElsewherePage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [preview, setPreview] = useState<Partial<Post> | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/admin/elsewhere', { credentials: 'include' })
      .then((r) => r.json())
      .then((j) => setPosts(j.data || []))
      .catch(() => setError('Could not load saved links.'))
  }, [])

  const call = async (body: object) => {
    const res = await fetch('/api/admin/elsewhere', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const json = await res.json().catch(() => ({}))
    return { ok: res.ok, json }
  }

  const onPreview = async () => {
    setError('')
    setBusy(true)
    const { ok, json } = await call({ url, previewOnly: true })
    setBusy(false)
    if (!ok) return setError(json.error || 'Could not read that link.')
    setPreview(json.data)
    if (json.data?.title && !title) setTitle(json.data.title)
    if (json.data?.date && !date) setDate(json.data.date.slice(0, 10))
  }

  const onAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    const { ok, json } = await call({ url, title: title || undefined, date: date || undefined })
    setBusy(false)
    if (!ok) {
      if (json.data?.date && !date) setDate(json.data.date.slice(0, 10))
      return setError(json.error || 'Could not add the link.')
    }
    setPosts(json.data)
    setUrl('')
    setTitle('')
    setDate('')
    setPreview(null)
  }

  const onRemove = async (href: string) => {
    if (!confirm('Remove this link from the site?')) return
    const res = await fetch(`/api/admin/elsewhere?href=${encodeURIComponent(href)}`, {
      method: 'DELETE',
      credentials: 'include',
    })
    const json = await res.json().catch(() => ({}))
    if (res.ok) setPosts(json.data)
  }

  return (
    <div className="max-w-3xl">
      <h1 className="mb-2 text-3xl font-semibold text-navy">Writing elsewhere</h1>
      <p className="mb-8 text-navy/70">
        Posted something on LinkedIn, X or Substack? Paste the link here. The site reads the title and date and adds it
        to Writing on the homepage and the writing page. X posts and Substack issues can also sync on their own; see the
        note at the bottom.
      </p>

      <form onSubmit={onAdd} className="space-y-4 rounded-lg border border-navy/10 bg-white p-6">
        <label className="block">
          <span className="text-sm font-medium text-navy">Link</span>
          <div className="mt-1 flex gap-2">
            <input
              type="url"
              required
              value={url}
              onChange={(e) => {
                setUrl(e.target.value)
                setPreview(null)
              }}
              placeholder="https://www.linkedin.com/pulse/..."
              className="w-full rounded-md border border-navy/20 px-3 py-2"
            />
            <button
              type="button"
              onClick={onPreview}
              disabled={!url || busy}
              className="rounded-md border border-navy/20 px-4 py-2 text-sm text-navy disabled:opacity-50"
            >
              Read
            </button>
          </div>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-navy">Title (read from the page if left empty)</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full rounded-md border border-navy/20 px-3 py-2"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-navy">Date (today if left empty)</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 w-full rounded-md border border-navy/20 px-3 py-2"
          />
        </label>
        {preview && (
          <div className="rounded-md bg-offwhite p-3 text-sm text-navy/80">
            <p className="font-medium text-navy">{preview.title || 'No title found on the page'}</p>
            {preview.summary && <p className="mt-1">{preview.summary}</p>}
            <p className="mt-1 text-navy/60">{preview.source}</p>
          </div>
        )}
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={!url || busy}
          className="rounded-md bg-navy px-5 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {busy ? 'Working' : 'Add to the site'}
        </button>
      </form>

      <h2 className="mb-3 mt-10 text-xl font-semibold text-navy">On the site ({posts.length})</h2>
      <ul className="divide-y divide-navy/10 rounded-lg border border-navy/10 bg-white">
        {posts.length === 0 && <li className="p-4 text-sm text-navy/60">Nothing added yet.</li>}
        {posts.map((p) => (
          <li key={p.href} className="flex items-start justify-between gap-4 p-4">
            <div className="min-w-0">
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="font-medium text-navy hover:underline">
                {p.title}
              </a>
              <p className="text-sm text-navy/60">
                {p.source}, {new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
            <button onClick={() => onRemove(p.href)} className="shrink-0 text-sm text-red-700 hover:underline">
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-10 rounded-lg border border-navy/10 bg-white p-6 text-sm text-navy/70">
        <p className="font-medium text-navy">Automatic sync</p>
        <p className="mt-2">
          X: set X_BEARER_TOKEN and X_USER_ID in Vercel. Original posts and articles then appear on their own, checked
          every few hours. LinkedIn has no public way to read your posts, so paste those links here.
        </p>
        <p className="mt-2">Substack or any blog with RSS: add the feed URL to SOCIAL_RSS_FEEDS in Vercel.</p>
      </div>
    </div>
  )
}
