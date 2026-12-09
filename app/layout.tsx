import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Archivo, Source_Serif_4 } from 'next/font/google'
import './globals.css'
import './magazine.css'
import Footer from '@/components/Footer'
import SiteShell from '@/components/SiteShell'

const inter = localFont({
  src: '../public/fonts/Inter-Variable.woff2',
  variable: '--font-inter',
  display: 'swap',
})

// Manrope stays loaded for the admin panel's legacy headings.
const manrope = localFont({
  src: '../public/fonts/Manrope-Variable.woff2',
  variable: '--font-manrope',
  display: 'swap',
})

const jetbrainsMono = localFont({
  src: '../public/fonts/JetBrainsMono-Variable.woff2',
  variable: '--font-mono',
  display: 'swap',
})

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-sourceserif',
  display: 'swap',
})

const siteUrl = 'https://www.nayankanaparthi.dev'
const description =
  'Closing the AI gap: AI products and infrastructure that reach production, tools that make AI agents trustworthy, and research on how AI is reshaping business. By Nayan Kanaparthi, creator of AIGIS and Orivra.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Nayan Kanaparthi',
    template: '%s | Nayan Kanaparthi',
  },
  description,
  openGraph: {
    title: 'Nayan Kanaparthi',
    description,
    url: siteUrl,
    siteName: 'Nayan Kanaparthi',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Nayan Kanaparthi',
    description,
    creator: '@NayanKanaparthi',
  },
  alternates: {
    types: { 'application/rss+xml': `${siteUrl}/rss` },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${jetbrainsMono.variable} ${archivo.variable} ${sourceSerif.variable}`}
    >
      <body className="bg-paper text-ink antialiased">
        <SiteShell footer={<Footer />}>{children}</SiteShell>
      </body>
    </html>
  )
}
