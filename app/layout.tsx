import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'gflowig – Funktionale Stirnbänder für Alltag & Abenteuer',
    template: '%s | gflowig',
  },
  description:
    'Handgefertigte Stirnbänder mit integriertem Haargummi und Stirnlampen-Slot. Für Yoga, Trailrunning, Bergsteigen und jeden Tag.',
  keywords: [
    'Stirnband',
    'Haargummi',
    'Stirnlampe',
    'Sport',
    'Outdoor',
    'gflowig',
    'Headband',
  ],
  openGraph: {
    title: 'gflowig – Freiheit in Bewegung',
    description: 'Funktionale, hochwertige Stirnbänder für jeden Moment.',
    type: 'website',
    locale: 'de_DE',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="de"
      className={`${cormorant.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
