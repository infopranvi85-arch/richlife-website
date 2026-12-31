import type { Metadata } from 'next'
import { SiteFooter, SiteHeader } from '@/components/atmawell-home'
import { BooksPageContent } from '@/components/books-page'

export const metadata: Metadata = {
  title: 'Books | RichLife Academy',
  description: 'Explore books by Life Coach Kumar Metange — Badal Do Zindagi, Business Coach, Mi Bhartiya, Deshacha Sarathi Vidyarthi, and Dhurandhar.',
}

export default function BooksPage() {
  return <><SiteHeader /><main><BooksPageContent /></main><SiteFooter /></>
}
