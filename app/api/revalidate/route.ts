import crypto from 'crypto'
import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'

/**
 * Instant refresh. Point a GitHub webhook (push and release events, content type
 * application/json, secret = REVALIDATE_SECRET) at /api/revalidate, and the site
 * shows new activity within seconds instead of within five minutes.
 * Other automations can call it with ?secret=REVALIDATE_SECRET&tag=social.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET
  if (!secret) return NextResponse.json({ error: 'Not configured' }, { status: 404 })

  const body = await request.text()
  const signature = request.headers.get('x-hub-signature-256')
  const query = new URL(request.url).searchParams

  let ok = false
  if (signature) {
    const expected = `sha256=${crypto.createHmac('sha256', secret).update(body).digest('hex')}`
    ok =
      expected.length === signature.length && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))
  } else {
    const given = query.get('secret') || ''
    ok = given.length === secret.length && crypto.timingSafeEqual(Buffer.from(given), Buffer.from(secret))
  }
  if (!ok) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const tag = signature ? 'github' : query.get('tag') || 'github'
  if (tag === 'github' || tag === 'social') revalidateTag(tag)
  revalidatePath('/')
  revalidatePath('/blogs')
  return NextResponse.json({ revalidated: true, tag })
}
