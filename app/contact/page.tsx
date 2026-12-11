import type { Metadata } from 'next'
import { SiteFooter, SiteHeader } from '@/components/atmawell-home'
import { ContactPageContent } from '@/components/secondary-pages'

export const metadata: Metadata = {
  title: 'Contact RichLife Academy',
  description: 'Contact RichLife Academy in Panvel, Navi Mumbai by phone, email, or website.',
}

export default function ContactPage() {
  return <><SiteHeader /><main><ContactPageContent /></main><SiteFooter /></>
}
