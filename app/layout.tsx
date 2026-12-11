import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })

export const metadata: Metadata = {
  title: 'RichLife Academy | Life Innovative Future Education',
  description: 'RichLife Academy encourages confidence, personal development, communication, and purposeful learning.',
  generator: 'RichLife Academy',
  icons: {
    icon: '/image.png',
    apple: '/image.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#d1d3dc',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${manrope.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
