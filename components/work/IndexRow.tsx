import Link from 'next/link'

/** Link that picks the right element: Link for internal routes, <a> for product sites and external URLs. */
export function Smart({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  if (/^(https?:|mailto:)/.test(href))
    return (
      <a href={href} className={className} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    )
  // The product microsites are separate apps, so a full page load is the honest link.
  if (href === '/aigis' || href === '/orivra' || href === '/diorama' || href === '/rss')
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

/** One ruled index row. With an href the whole row is the link and turns tomato on hover. */
export default function IndexRow({
  href,
  name,
  kind,
  children,
}: {
  href?: string
  name: React.ReactNode
  kind?: React.ReactNode
  children?: React.ReactNode
}) {
  const inner = (
    <>
      <span className="nm">{name}</span>
      {kind !== undefined && <span className="kd">{kind}</span>}
      <span className="ds">{children}</span>
    </>
  )
  return <li>{href ? <Smart href={href}>{inner}</Smart> : <div className="row">{inner}</div>}</li>
}
