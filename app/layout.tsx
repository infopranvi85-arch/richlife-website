import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { SiteProviders } from '@/components/site-providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'RichLife Academy | Life Innovative Future Education',
  description: 'RichLife Academy Pvt. Ltd. Life Training Workshop with Kumar Metange — a new direction in life and a fresh start towards success.',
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
    <html lang="en" data-scroll-behavior="smooth" className="bg-background">
      <body className="font-sans antialiased">
        <SiteProviders>
          {children}
        </SiteProviders>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
