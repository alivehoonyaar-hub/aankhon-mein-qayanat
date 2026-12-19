import { Analytics } from '@vercel/analytics/next'
import { Cormorant_Garamond, Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-cormorant', weight: ['400', '500'] })
const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL
const metadataBase = deploymentHost ? new URL(`https://${deploymentHost}`) : new URL('http://localhost:3000')

export const metadata: Metadata = {
  metadataBase,
  title: 'Aankhon Mein Qayanat (Winter Version) — Aerjun Mahanore',
  description: 'Explore Aankhon Mein Qayanat in its original and Winter Version, with lyrics and liner notes, 30-second audio previews, Aerjun Mahanore’s EPK, discography, and booking details.',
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
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
  themeColor: '#05070c',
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
