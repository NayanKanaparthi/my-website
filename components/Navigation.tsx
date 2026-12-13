'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

// AIGIS and Orivra are separate product sites, so they get full page loads.
const navItems = [
  { href: '/work', label: 'Work', match: ['/work', '/projects', '/experiments', '/ventures', '/talks'] },
  { href: '/aigis', label: 'AIGIS', hard: true, match: [] as string[] },
  { href: '/orivra', label: 'Orivra', hard: true, match: [] as string[] },
  { href: '/diorama', label: 'Diorama', hard: true, match: [] as string[] },
  { href: '/research', label: 'Research', match: ['/research'] },
  { href: '/blogs', label: 'Writing', match: ['/blogs', '/writing'] },
  { href: '/about', label: 'About', match: ['/about', '/now', '/contact'] },
]

export default function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => setIsOpen(false), [pathname])

  const isActive = (match: string[]) => match.some((m) => pathname === m || pathname.startsWith(`${m}/`))

  const linkClass = (active: boolean, big = false) =>
    big
      ? `block py-3 font-display text-3xl ${active ? 'text-accent' : 'text-ink'}`
      : `py-1 font-sans text-[0.97rem] font-semibold transition-colors duration-150 ${
          active
            ? 'text-ink underline decoration-tomato decoration-[3px] underline-offset-[8px]'
            : 'text-ink/75 hover:text-ink'
        }`

  const renderLink = (item: (typeof navItems)[number], big = false) => {
    const active = isActive(item.match)
    const props = { className: linkClass(active, big), 'aria-current': active ? ('page' as const) : undefined }
    return item.hard ? (
      <a href={item.href} {...props}>
        {item.label}
      </a>
    ) : (
      <Link href={item.href} {...props}>
        {item.label}
      </Link>
    )
  }

  return (
    <header className="sticky top-0 z-50 border-b-[1.5px] border-ink bg-paper">
      <nav className="mx-auto flex h-16 max-w-page items-center justify-between px-6 sm:px-10" aria-label="Main">
        <Link href="/" className="font-sans text-[1.375rem] font-black tracking-[-0.025em] text-ink sm:text-[1.5rem]">
          Nayan Kanaparthi
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>{renderLink(item)}</li>
          ))}
        </ul>

        <button
          type="button"
          className="py-1 font-sans text-[0.97rem] font-semibold text-ink md:hidden"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </nav>

      {isOpen && (
        <div id="mobile-nav" className="border-t border-rule bg-paper md:hidden">
          <ul className="mx-auto max-w-page px-6 py-3">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-rule last:border-0">
                {renderLink(item, true)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
