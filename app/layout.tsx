import { Analytics } from '@vercel/analytics/next'
import { Cormorant_Garamond, Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-cormorant', weight: ['400', '500'] })

export const metadata: Metadata = {
  title: 'Aankhon Mein Qayanat (Winter Version) — Aerjun Mahanore',
  description: 'A song for the quiet hours. Listen to Aankhon Mein Qayanat (Winter Version), the new release from Indian singer-songwriter Aerjun Mahanore.',
  openGraph: {
    title: 'Aankhon Mein Qayanat (Winter Version) — Aerjun Mahanore',
    description: 'A song for the quiet hours. Out now.',
    images: ['/aankhon-mein-qayanat-cover.webp'],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0e14',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geist.variable} ${geistMono.variable} ${cormorant.variable} antialiased font-sans`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
