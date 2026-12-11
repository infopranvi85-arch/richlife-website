import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Content, formatDate } from 'v0-cms/react'
import { Photo, SiteFooter, SiteHeader } from '@/components/atmawell-home'
import { cms } from '@/lib/cms'

type ArticlePageProps = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const entries = await cms.getEntries('blog')
  return entries.filter((entry) => entry.data.status === 'published').map((entry) => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await cms.getEntry('blog', slug)
  if (!post || post.data.status !== 'published') return { title: 'Article | RichLife Academy' }
  return { title: `${post.title} | RichLife Academy`, description: post.data.description }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const post = await cms.getEntry('blog', slug)
  if (!post || post.data.status !== 'published') notFound()

  return <><SiteHeader /><main className="secondary-page article-page">
    <article>
      <header className="article-header"><Link className="text-link article-back" href="/blog"><ArrowLeft size={15} /> All journal entries</Link><span className="eyebrow font-mono">{post.data.category}</span><h1 className="font-serif">{post.title}</h1><p className="article-description">{post.data.description}</p><div className="article-meta"><span>{post.data.date ? formatDate(post.data.date) : 'RichLife journal'}</span><span>{post.data.readingTime}</span></div></header>
      <div className="article-cover"><Photo src={post.data.image || '/richlife-community.jpeg'} alt="" /></div>
      <Content markdown={post.body} className="article-body" />
      <footer className="article-footer"><p>Keep learning. Keep moving forward.</p><Link className="text-link" href="/blog">Explore the journal <ArrowLeft size={15} /></Link></footer>
    </article>
  </main><SiteFooter /></>
}
