import type { Metadata } from 'next'
import { SiteFooter, SiteHeader } from '@/components/atmawell-home'
import { AboutPageContent } from '@/components/secondary-pages'

export const metadata: Metadata = {
  title: 'About RichLife Academy | Meet the Trainers',
  description: 'Meet RichLife Academy founder Kumar Metange and CEO Brushad Metange, and learn about the Academy’s personal development philosophy.',
}

export default function AboutPage() {
  return <><SiteHeader /><main><AboutPageContent /></main><SiteFooter /></>
}
