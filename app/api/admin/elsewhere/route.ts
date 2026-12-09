import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { isAuthenticated } from '@/lib/auth'
import { readContent, writeContent } from '@/lib/content'
import { previewLink, type ExternalPost } from '@/lib/social'

const FILE = 'elsewhere.json'

async function list(): Promise<ExternalPost[]> {
  const saved = await readContent<ExternalPost[]>(FILE, [])
  return Array.isArray(saved) ? saved : []
}

function refresh() {
  revalidatePath('/')
  revalidatePath('/blogs')
}

export async function GET() {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  return NextResponse.json({ data: await list() })
}

/** Add a link. With only a URL, the title, summary and date are read from the page. */
export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const body = (await request.json()) as Partial<ExternalPost> & { url?: string; previewOnly?: boolean }
    const href = (body.url || body.href || '').trim()
    let parsed: URL
    try {
      parsed = new URL(href)
    } catch {
      return NextResponse.json({ error: 'Paste a full link, starting with https://' }, { status: 400 })
    }
    if (!/^https?:$/.test(parsed.protocol)) {
      return NextResponse.json({ error: 'Only web links can be added.' }, { status: 400 })
    }

    const preview = await previewLink(parsed.toString())
    if (body.previewOnly) return NextResponse.json({ data: { ...preview, href: parsed.toString() } })

    const post: ExternalPost = {
      href: parsed.toString(),
      title: (body.title || preview.title || '').trim(),
      summary: (body.summary || preview.summary || '').trim() || undefined,
      date: body.date ? new Date(body.date).toISOString() : preview.date || new Date().toISOString(),
      source: (body.source || preview.source || parsed.hostname).trim(),
    }
    if (!post.title) {
      return NextResponse.json(
        { error: 'Could not read a title from that page. Type one in and add it again.', data: post },
        { status: 422 }
      )
    }

    const current = await list()
    const next = [post, ...current.filter((p) => p.href !== post.href)]
    await writeContent(FILE, next)
    refresh()
    return NextResponse.json({ data: next })
  } catch (error) {
    console.error('Error adding link:', error)
    return NextResponse.json({ error: 'Failed to add the link.' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const href = new URL(request.url).searchParams.get('href')
  if (!href) return NextResponse.json({ error: 'Missing link' }, { status: 400 })
  const next = (await list()).filter((p) => p.href !== href)
  await writeContent(FILE, next)
  refresh()
  return NextResponse.json({ data: next })
}
