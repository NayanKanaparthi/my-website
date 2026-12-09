import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPostBySlug, getAllPosts } from '@/lib/posts'
import { formatDate } from '@/lib/utils'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import rehypeRaw from 'rehype-raw'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'
import ProgressBar from '@/components/ProgressBar'
import 'katex/dist/katex.min.css'

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.seoDescription || post.summary || post.excerpt,
  }
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  const allPosts = await getAllPosts()
  const currentIndex = allPosts.findIndex((p) => p.slug === post.slug)
  const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null
  const prevPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null

  const dateText = formatDate(post.date)

  const pager = (
    <nav aria-label="More writing" className="pn">
      {prevPost ? (
        <Link href={`/blogs/${prevPost.slug}`}>
          <span className="kd">Previous</span>
          <span className="nm">{prevPost.title}</span>
        </Link>
      ) : (
        <span className="gap" aria-hidden="true" />
      )}
      {nextPost ? (
        <Link href={`/blogs/${nextPost.slug}`} className="nx">
          <span className="kd">Next</span>
          <span className="nm">{nextPost.title}</span>
        </Link>
      ) : (
        <span className="gap" aria-hidden="true" />
      )}
    </nav>
  )

  // PDF posts: a document viewer under a slim header.
  if (post.pdfFile) {
    return (
      <div className="mag">
        <div className="wrap">
          <div className="opener inner">
            <div className="folio">
              <span>Nayan Kanaparthi</span>
              <span>Writing</span>
            </div>
          </div>
          <div className="pdf-head">
            <div className="min-w-0">
              <p className="back">
                <Link href="/blogs">All writing</Link>
              </p>
              <h1>{post.title}</h1>
              <p className="date">{dateText}</p>
            </div>
            <div className="btns">
              <a href={post.pdfFile} target="_blank" rel="noopener noreferrer">
                Open the PDF
              </a>
            </div>
          </div>
        </div>
        <iframe
          src={`${post.pdfFile}#toolbar=1`}
          className="pdf-frame"
          style={{ height: 'calc(100vh - 120px)' }}
          title={post.title}
        />
      </div>
    )
  }

  return (
    <article className="mag">
      <div className="fixed inset-x-0 top-0 z-[60] h-[3px]">
        <div id="progress-bar" className="h-full origin-left bg-tomato" style={{ transform: 'scaleX(0)' }} />
      </div>
      <ProgressBar />

      <div className="wrap page">
        <div className="opener inner">
          <div className="folio">
            <span>Nayan Kanaparthi</span>
            <span>Writing</span>
          </div>
        </div>

        <header className="post-head">
          <p className="back">
            <Link href="/blogs">All writing</Link>
          </p>
          <h1>{post.title}</h1>
          {post.summary && <p className="deck">{post.summary}</p>}
          <dl className="post-meta">
            <div>
              <dt>Published</dt>
              <dd>{dateText}</dd>
            </div>
            <div>
              <dt>Reading time</dt>
              <dd>{post.readingTime} min</dd>
            </div>
            {post.tags && post.tags.length > 0 && (
              <div>
                <dt>Topics</dt>
                <dd>{post.tags.join(', ')}</dd>
              </div>
            )}
          </dl>
        </header>

        {post.coverImage && (
          <figure className="post-cover">
            <img src={post.coverImage} alt="" />
          </figure>
        )}

        <div className="read-grid">
          <div className="prose-notebook read">
            <ReactMarkdown
              remarkPlugins={[remarkGfm, remarkMath]}
              rehypePlugins={[rehypeKatex, rehypeRaw]}
              components={{
                // @ts-ignore
                code({ node, inline, className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className || '')
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={oneDark}
                      language={match[1]}
                      PreTag="div"
                      customStyle={{ borderRadius: 0, fontSize: '0.85rem', margin: '1.6em 0' }}
                      {...props}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  )
                },
                // @ts-ignore
                img({ src, alt }: any) {
                  return (
                    <figure className="my-10">
                      <img src={src} alt={alt || ''} className="w-full" loading="lazy" />
                      {alt && <figcaption>{alt}</figcaption>}
                    </figure>
                  )
                },
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </div>

        {pager}
      </div>
    </article>
  )
}
