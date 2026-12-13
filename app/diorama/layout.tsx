import type { Metadata } from 'next'
import { Atkinson_Hyperlegible, Bricolage_Grotesque, Pixelify_Sans, Press_Start_2P } from 'next/font/google'

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--dio-display',
  display: 'swap',
})

const pixel = Pixelify_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--dio-pixel',
  display: 'swap',
})

const arcade = Press_Start_2P({
  subsets: ['latin'],
  weight: '400',
  variable: '--dio-arcade',
  display: 'swap',
})

const body = Atkinson_Hyperlegible({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--dio-body',
  display: 'swap',
})

const description =
  'Diorama is a team of AI agents Nayan Kanaparthi built to market his own work. It plans, drafts, checks and reviews every piece, learns from his feedback without retraining, and nothing goes out without his click.'

export const metadata: Metadata = {
  title: { absolute: 'Diorama, a marketing team of AI agents' },
  description,
  openGraph: {
    title: 'Diorama, a marketing team of AI agents',
    description,
    url: '/diorama',
    siteName: 'Diorama',
    type: 'website',
    images: [{ url: '/diorama/office.webp', width: 2000, height: 1007 }],
  },
  twitter: { card: 'summary_large_image', title: 'Diorama, a marketing team of AI agents', description },
}

export default function DioramaLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${display.variable} ${body.variable} ${pixel.variable} ${arcade.variable}`}>{children}</div>
}
