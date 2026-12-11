import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Photo, SiteFooter, SiteHeader } from '@/components/atmawell-home'
import { cms } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Journal | RichLife Academy',
  description: 'Ideas from RichLife Academy on purposeful goals, confidence, learning, and personal development.',
}

export default async function BlogPage() {
  const entries = await cms.getEntries('blog')
  const posts = entries.filter((entry) => entry.data.status === 'published')

  return <><SiteHeader /><main className="secondary-page blog-page">
    <section className="inner-page-heading"><span className="eyebrow">RichLife journal</span><h1>Ideas for the journey ahead.</h1><p>Reflections on confidence, purposeful goals, personal effort, and the value of continuous learning.</p></section>
    <section className="inner-section blog-listing"><div className="blog-list-grid">{posts.map((post) => <article className="blog-list-card" key={post.slug}><Link href={`/blog/${post.slug}`} className="blog-list-image" aria-label={`Read ${post.title}`}><Photo src={post.data.image || '/richlife-community.jpeg'} alt="" /><span>{post.data.category}</span></Link><div className="blog-list-copy"><div className="blog-meta"><span>{post.data.category}</span><span>{post.data.readingTime}</span></div><h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2><p>{post.data.description}</p><Link className="text-link" href={`/blog/${post.slug}`}>Read article <ArrowUpRight size={15} /></Link></div></article>)}</div></section>
  </main><SiteFooter /></>
}
