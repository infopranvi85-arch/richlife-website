'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const assets = {
  kumar: '/richlife-kumar.png',
  brushad: '/richlife-brushad.png',
  community: '/richlife-community.jpeg',
}

const programs = [
  { title: 'Confidence & Courage', description: 'Build self-confidence, courage, and patience to meet challenges with a positive attitude.' },
  { title: 'Personality & Communication', description: 'Develop your personality and communicate with greater clarity in everyday life.' },
  { title: 'Recognize Your Strengths', description: 'Understand your abilities and put them to work in your personal and professional goals.' },
  { title: 'Intellectual & Financial Growth', description: 'Keep learning and work towards greater intellectual and financial independence.' },
]

const audiences = [
  'Students, parents, and teachers',
  'Work, family, and social life',
  'Political, educational, and business fields',
  'Real estate, arts, sports, and service',
]

export function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" className={`photo ${className}`} />
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const links = [['Home', '/'], ['About', '/about'], ['Programs', '/program'], ['Journal', '/blog'], ['Contact', '/contact']]

  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="RichLife Academy home">
        <Image src="/image.png" alt="RichLife Academy" width={975} height={650} className="brand-logo" priority />
      </Link>
      <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link className="button button-primary nav-cta" href="/contact" onClick={() => setOpen(false)}>Let&apos;s connect <ArrowUpRight size={16} /></Link>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <span className="eyebrow font-mono">Life Innovative Future Education</span>
        <h1 className="font-serif">The body achieves what mind believes.</h1>
        <p>Build confidence, recognize your potential, and work towards a future shaped by purpose, learning, and personal effort.</p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/program">Explore the academy <ArrowUpRight size={16} /></Link>
          <Link className="button button-outline" href="/about">Meet the trainers</Link>
        </div>
        <p className="hero-note">“Life without a goal is like a journey without a destination.”</p>
      </div>
      <div className="hero-visual">
        <Photo src={assets.kumar} alt="Kumar Metange, founder of RichLife Academy" className="hero-portrait" />
        <div className="hero-caption"><span>Kumar Metange</span><small>Motivational Trainer &amp; Life Coach</small></div>
      </div>
    </section>
  )
}

function Pillars() {
  const pillars = [
    ['Logic', 'Think with clarity and make purposeful choices.'],
    ['Psychology', 'Understand the thoughts and habits that shape your actions.'],
    ['Principle', 'Build a steady foundation for responsible growth.'],
  ]

  return (
    <section className="pillars-band">
      <div className="pillars-intro"><span className="eyebrow font-mono">The RichLife approach</span><h2 className="font-serif">Make room for change.</h2></div>
      <div className="pillars-grid">{pillars.map(([title, description]) => <article key={title}><h3 className="font-serif">{title}</h3><p>{description}</p></article>)}</div>
    </section>
  )
}

function Programs() {
  return (
    <section className="section programs-section" id="program">
      <div className="section-heading"><span className="eyebrow font-mono">Personal development</span><h2 className="font-serif">Develop yourself. Discover your potential.</h2><p>RichLife Academy encourages people to become more responsible, confident, and purposeful through learning and personal effort.</p></div>
      <div className="program-grid">{programs.map((program) => <article className="program-card" key={program.title}><span className="program-mark" aria-hidden="true">↗</span><h3 className="font-serif">{program.title}</h3><p>{program.description}</p></article>)}</div>
    </section>
  )
}

function WhoWeServe() {
  return (
    <section className="section audience-section">
      <div className="audience-image"><Photo src={assets.community} alt="People learning and planning together" /></div>
      <div className="audience-copy"><span className="eyebrow font-mono">Who we serve</span><h2 className="font-serif">Growth belongs in every part of life.</h2><p>The brochure describes RichLife Academy as serving people across learning, work, family, business, and community life.</p><ul>{audiences.map((audience) => <li key={audience}>{audience}</li>)}</ul></div>
    </section>
  )
}

function Trainers() {
  return (
    <section className="section trainers-section" id="about">
      <div className="section-heading"><span className="eyebrow font-mono">The people behind RichLife</span><h2 className="font-serif">Experience shaped by learning, service, and ambition.</h2></div>
      <div className="trainer-grid">
        <article className="trainer-card trainer-kumar"><div className="trainer-image"><Photo src={assets.kumar} alt="Kumar Metange, founder of RichLife Academy" /></div><div className="trainer-copy"><span className="eyebrow font-mono">Founder</span><h3 className="font-serif">Kumar Metange</h3><p>Author, lyricist, motivational trainer, mentor, counsellor, and social activist. His work is focused on motivating people, helping them recognize their abilities, and encouraging personal development.</p><p className="book-list"><strong>Selected works:</strong> Business Guide, Badal do Zindagi, Business Coach, Dhurandar, Desha Cha Saarthi Vidyarthi, and Mi Bhartiya.</p><Link className="text-link" href="/about">Read Kumar&apos;s story <ArrowUpRight size={15} /></Link></div></article>
        <article className="trainer-card trainer-brushad"><div className="trainer-image"><Photo src={assets.brushad} alt="Brushad Metange, CEO of RichLife Academy" /></div><div className="trainer-copy"><span className="eyebrow font-mono">CEO</span><h3 className="font-serif">Brushad Metange</h3><p>Football coach, entrepreneur, and professional model. He founded TFC Football Academy, with two years of experience coaching young football talent, and has two years of modelling experience. He was recognized as a Rubaru Mr India 2026 finalist. His varied experience has helped him develop communication, leadership, and teamwork skills.</p><Link className="text-link" href="/about">Meet the leadership <ArrowUpRight size={15} /></Link></div></article>
      </div>
    </section>
  )
}

export type HomeBlogPost = { slug: string; title: string; image?: string; category?: string }

function Blog({ posts }: { posts: HomeBlogPost[] }) {
  return (
    <section className="section blog-section" id="blog">
      <div className="section-heading blog-heading"><div><span className="eyebrow font-mono">Ideas for the journey</span><h2 className="font-serif">Keep learning. Keep moving forward.</h2></div><Link className="text-link" href="/blog">Visit the journal <ArrowUpRight size={16} /></Link></div>
      <div className="blog-grid">{posts.slice(0, 2).map((post) => <article className="blog-card" key={post.slug}><Link href={`/blog/${post.slug}`} className="blog-image" aria-label={`Read ${post.title}`}><Photo src={post.image || assets.community} alt="" /><span className="blog-tag">{post.category || 'Personal growth'}</span></Link><div className="blog-copy"><h3 className="font-serif">{post.title}</h3><Link href={`/blog/${post.slug}`} className="text-link">Read more <ArrowUpRight size={15} /></Link></div></article>)}</div>
    </section>
  )
}

function Connect() {
  return (
    <section className="connect-section" id="contact">
      <div><span className="eyebrow font-mono">Your next step</span><h2 className="font-serif">A brighter future starts within.</h2><p>Get in touch with RichLife Academy to learn more about its training programmes.</p></div>
      <div className="connect-actions"><a className="button button-light" href="tel:+919321101030">Call +91 93211 01030 <ArrowUpRight size={16} /></a><a className="connect-email" href="mailto:richlife.academy@gmail.com">richlife.academy@gmail.com</a></div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand"><Link href="/" className="brand" aria-label="RichLife Academy home"><Image src="/image.png" alt="RichLife Academy" width={975} height={650} className="brand-logo brand-logo-footer" /></Link><p>Life Innovative Future Education. Develop yourself, discover your potential, and work towards your future.</p></div>
        <div className="footer-column"><h3 className="font-serif">Explore</h3><Link href="/about">About</Link><Link href="/program">Programs</Link><Link href="/blog">Journal</Link><Link href="/contact">Contact</Link></div>
        <div className="footer-column footer-contact"><h3 className="font-serif">Connect</h3><a href="tel:+919321101030">+91 93211 01030</a><a href="mailto:richlife.academy@gmail.com">richlife.academy@gmail.com</a><a href="https://www.richlifeacademy.co.in" target="_blank" rel="noreferrer">www.richlifeacademy.co.in</a><p>Yashovardhan Appartment, Office no. 03, Gaondevi Temple, Panvel, Navi Mumbai 410206</p></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} RichLife Academy Pvt. Ltd.</span><span>Life Innovative Future Education</span><Link className="back-top" href="#home">Back to top ↑</Link></div>
    </footer>
  )
}

export default function RichLifeHome({ blogPosts }: { blogPosts: HomeBlogPost[] }) {
  return <><SiteHeader /><main><Hero /><Pillars /><Programs /><WhoWeServe /><Trainers /><Blog posts={blogPosts} /><Connect /></main><SiteFooter /></>
}
