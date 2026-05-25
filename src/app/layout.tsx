import type { Metadata } from 'next'
import {
  Space_Mono,
  Barlow_Condensed,
  Barlow,
} from 'next/font/google'
import './globals.css'

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-mono',
})

const barlowCondensed = Barlow_Condensed({
  weight: ['400', '600', '700', '900'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-barlow-condensed',
})

const barlow = Barlow({
  weight: ['300', '400', '500'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-barlow',
})

export const metadata: Metadata = {
  title: 'f1js — Formula 1 SDK for Node.js',
  description:
    'Full race results, standings, and live telemetry — 1950 to present. Zero config. Zero dependencies. Typed, cached, rate-limited.',
  keywords: ['f1js', 'formula 1', 'nodejs', 'sdk', 'typescript', 'telemetry', 'race data'],
  openGraph: {
    title: 'f1js — Formula 1 SDK for Node.js',
    description: 'Full race results, standings, and live telemetry — 1950 to present.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${spaceMono.variable} ${barlowCondensed.variable} ${barlow.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
