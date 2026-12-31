import type { Metadata } from 'next'
import { SiteFooter, SiteHeader } from '@/components/atmawell-home'
import { FaqPageContent } from '@/components/faq-page'

export const metadata: Metadata = {
  title: 'FAQ | RichLife Academy',
  description: 'Frequently asked questions about RichLife Academy, founder Kumar Metange, training programs, registration, fees, corporate training, location, and contact details.',
}

export default function FaqPage() {
  return <><SiteHeader /><main><FaqPageContent /></main><SiteFooter /></>
}
