import type { Metadata } from 'next'
import { SiteFooter, SiteHeader } from '@/components/atmawell-home'
import { ProgramPageContent } from '@/components/secondary-pages'

export const metadata: Metadata = {
  title: 'Training Focus | RichLife Academy',
  description: 'Explore RichLife Academy training themes: confidence, communication, personal strengths, and intellectual and financial independence.',
}

export default function ProgramPage() {
  return <><SiteHeader /><main><ProgramPageContent /></main><SiteFooter /></>
}
