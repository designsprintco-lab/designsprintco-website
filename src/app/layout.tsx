import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { getSettings } from '@/lib/content'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.designsprintco.com'),
  title: { default: 'DesignSprintCo — Leadership Speaker, Facilitator & Coach', template: '%s | DesignSprintCo' },
  description: 'Anikesh Sasmal helps executive and business leaders build engaged teams through keynotes, leadership workshops and 1:1 coaching. Melbourne and online.',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = getSettings()
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  )
}
