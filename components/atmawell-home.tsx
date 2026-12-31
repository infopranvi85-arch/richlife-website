'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { ADDRESS, AUDIENCES, EMAIL, PHONES, TOPICS, WEBSITE } from '@/lib/contact'
import { locales, useLanguage } from '@/lib/i18n'

const assets = {
  heroKumar: '/richlife-kumar.png',
  kumar: '/WhatsApp Image 2026-12-25 at 4.11.39 PM.jpeg',
  brushad: '/WhatsApp Image 2026-12-31 at 1.21.14 PM.jpeg',
  community: '/richlife-community.jpeg',
}

export function Photo({ src, alt, className = '', priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" className={`photo ${className}`} priority={priority} />
}

function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage()

  return (
    <div className="lang-switcher" role="group" aria-label={t.langLabel}>
      {locales.map((item) => (
        <button
          key={item.code}
          type="button"
          className={locale === item.code ? 'is-active' : ''}
          onClick={() => setLocale(item.code)}
          aria-pressed={locale === item.code}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { t } = useLanguage()
  const links = [
    [t.navHome, '/'],
    [t.navAbout, '/about'],
    [t.navPrograms, '/program'],
    [t.navBooks, '/books'],
    [t.navJournal, '/blog'],
    [t.navFaq, '/faq'],
    [t.navContact, '/contact'],
  ]

  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="RichLife Academy home">
        <Image src="/image.png" alt="RichLife Academy" width={975} height={650} className="brand-logo" priority />
      </Link>
      <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
        ))}
        <LanguageSwitcher />
        <Link className="button button-primary nav-cta" href="/contact" onClick={() => setOpen(false)}>
          {t.navCta} <ArrowUpRight size={16} />
        </Link>
      </nav>
    </header>
  )
}

function Hero() {
  const { t } = useLanguage()

  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <span className="eyebrow font-mono">{t.heroEyebrow}</span>
        <h1 className="font-serif">{t.heroTitle}</h1>
        <p>{t.heroBody}</p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/program">{t.heroExplore} <ArrowUpRight size={16} /></Link>
          <Link className="button button-outline" href="/about">{t.heroMeet}</Link>
        </div>
        <p className="hero-note">{t.heroNote}</p>
      </div>
      <div className="hero-visual">
        <Photo src={assets.heroKumar} alt="Kumar Metange, founder of RichLife Academy" className="hero-portrait" priority />
        <div className="hero-caption">
          <span>Kumar Metange</span>
          <small suppressHydrationWarning>Founder and Director · Motivational Speaker and Life Coach</small>
        </div>
      </div>
    </section>
  )
}

function Values() {
  const values = [
    ['Love', 'Where there is genuine friendship, there is room for love and equality.'],
    ['Compassion', 'Compassion and equality are at the heart of the RichLife Academy mission.'],
    ['Equality', 'Putting love, compassion and equality into practice can change your life.'],
  ]

  return (
    <section className="pillars-band">
      <div className="pillars-intro">
        <span className="eyebrow font-mono">RichLife Academy values</span>
        <h2 className="font-serif">Love, compassion and equality.</h2>
      </div>
      <div className="pillars-grid">
        {values.map(([title, description]) => (
          <article key={title}>
            <h3 className="font-serif">{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Topics() {
  return (
    <section className="section programs-section" id="program">
      <div className="section-heading">
        <span className="eyebrow font-mono">Life Training Workshop</span>
        <h2 className="font-serif">Grow in every area of life.</h2>
        <p>Recognising what your mind can do opens the door to growth. The workshop helps you work through everyday challenges and find a new direction in life.</p>
      </div>
      <div className="program-grid topic-grid">
        {TOPICS.map((topic) => (
          <article className="program-card" key={topic.title}>
            <span className="program-mark" aria-hidden="true">↗</span>
            <h3 className="font-serif">{topic.title}</h3>
            <p>{topic.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Workshop() {
  return (
    <section className="section workshop-section">
      <div className="workshop-copy">
        <span className="eyebrow font-mono">Life Training Workshop</span>
        <h2 className="font-serif">Everyone faces problems and has questions.</h2>
        <p>In this workshop, Kumar Metange helps you discover the immense potential within you and find a renewed sense of purpose. Reflection helps you distinguish right from wrong. Even when circumstances are beyond your control, you can learn to manage your thoughts and respond to the unexpected.</p>
        <p>The Life Training Workshop helps you tackle those problems and find answers. Confidence, enthusiasm, energy and a clear sense of direction matter in every field — this workshop helps you develop all four.</p>
        <blockquote>“Take what you learn in this workshop and use it to build a happier, more fulfilling and successful life!”</blockquote>
        <Link className="button button-primary" href="/contact#forms">Join the workshop <ArrowUpRight size={16} /></Link>
      </div>
    </section>
  )
}

function WhoWeServe() {
  return (
    <section className="section audience-section">
      <div className="audience-image"><Photo src={assets.community} alt="People learning and planning together" /></div>
      <div className="audience-copy">
        <span className="eyebrow font-mono">For every walk of life</span>
        <h2 className="font-serif">Growth belongs in every part of life.</h2>
        <p>Whatever your field, confidence, enthusiasm, energy and a clear sense of direction matter.</p>
        <ul>{AUDIENCES.map((audience) => <li key={audience}>{audience}</li>)}</ul>
      </div>
    </section>
  )
}

function Trainers() {
  return (
    <section className="section trainers-section" id="about">
      <div className="section-heading">
        <span className="eyebrow font-mono">The people behind RichLife</span>
        <h2 className="font-serif">Kumar Metange | RichLife Academy</h2>
      </div>
      <div className="trainer-grid">
        <article className="trainer-card trainer-kumar">
          <div className="trainer-image"><Photo src={assets.kumar} alt="Kumar Metange, founder of RichLife Academy" /></div>
          <div className="trainer-copy">
            <span className="eyebrow font-mono">Founder and Director</span>
            <h3 className="font-serif">Kumar Metange</h3>
            <p>Motivational speaker and life coach. Through the Life Training Workshop, he helps people discover their potential, manage their thoughts, and find a renewed sense of purpose.</p>
            <Link className="text-link" href="/about">Read Kumar&apos;s story <ArrowUpRight size={15} /></Link>
          </div>
        </article>
        <article className="trainer-card trainer-brushad">
          <div className="trainer-image"><Photo src={assets.brushad} alt="Brushad Metange, CEO of RichLife Academy" /></div>
          <div className="trainer-copy">
            <span className="eyebrow font-mono">CEO</span>
            <h3 className="font-serif">Brushad Metange</h3>
            <p>Football coach, entrepreneur, and professional model. He founded TFC Football Academy and was recognized as a Rubaru Mr India 2026 finalist. His work supports communication, leadership, and teamwork.</p>
            <Link className="text-link" href="/about">Meet the leadership <ArrowUpRight size={15} /></Link>
          </div>
        </article>
      </div>
    </section>
  )
}

export type HomeBlogPost = { slug: string; title: string; image?: string; category?: string }

function Blog({ posts }: { posts: HomeBlogPost[] }) {
  return (
    <section className="section blog-section" id="blog">
      <div className="section-heading blog-heading">
        <div>
          <span className="eyebrow font-mono">Ideas for the journey</span>
          <h2 className="font-serif">Keep learning. Keep moving forward.</h2>
        </div>
        <Link className="text-link" href="/blog">Visit the journal <ArrowUpRight size={16} /></Link>
      </div>
      <div className="blog-grid">
        {posts.slice(0, 2).map((post) => (
          <article className="blog-card" key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="blog-image" aria-label={`Read ${post.title}`}>
              <Photo src={post.image || assets.community} alt="" />
              <span className="blog-tag">{post.category || 'Personal growth'}</span>
            </Link>
            <div className="blog-copy">
              <h3 className="font-serif">{post.title}</h3>
              <Link href={`/blog/${post.slug}`} className="text-link">Read more <ArrowUpRight size={15} /></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Connect() {
  const { t } = useLanguage()

  return (
    <section className="connect-section" id="contact">
      <div>
        <span className="eyebrow font-mono">{t.connectEyebrow}</span>
        <h2 className="font-serif">{t.connectTitle}</h2>
        <p>{t.connectBody}</p>
      </div>
      <div className="connect-actions">
        <a className="button button-light" href={PHONES[0].href}>{t.connectCall} <ArrowUpRight size={16} /></a>
        <Link className="button button-outline connect-form-link" href="/contact#forms">{t.admissionTab}</Link>
        <div className="connect-phones">
          {PHONES.map((phone) => (
            <a key={phone.href} href={phone.href}>+91 {phone.display}</a>
          ))}
        </div>
        <a className="connect-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>
    </section>
  )
}

export function SiteFooter() {
  const { t } = useLanguage()

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand" aria-label="RichLife Academy home">
            <Image src="/image.png" alt="RichLife Academy" width={975} height={650} className="brand-logo brand-logo-footer" />
          </Link>
          <p>{t.footerTagline}</p>
        </div>
        <div className="footer-column">
          <h3 className="font-serif">{t.footerExplore}</h3>
          <Link href="/about">{t.navAbout}</Link>
          <Link href="/program">{t.navPrograms}</Link>
          <Link href="/books">{t.navBooks}</Link>
          <Link href="/blog">{t.navJournal}</Link>
          <Link href="/faq">{t.navFaq}</Link>
          <Link href="/contact">{t.navContact}</Link>
          <Link href="/contact#forms">{t.admissionTab}</Link>
          <Link href="/contact#downloads">{t.downloadsTitle}</Link>
        </div>
        <div className="footer-column footer-contact">
          <h3 className="font-serif">{t.footerConnect}</h3>
          {PHONES.map((phone) => (
            <a key={phone.href} href={phone.href}>+91 {phone.display}</a>
          ))}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={WEBSITE} target="_blank" rel="noreferrer">www.richlifeacademy.co.in</a>
          <p>{ADDRESS}</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} RichLife Academy Pvt. Ltd.</span>
        <span>Life Training Workshop</span>
        <Link className="back-top" href="#home">{t.footerBack}</Link>
      </div>
    </footer>
  )
}

export default function RichLifeHome({ blogPosts }: { blogPosts: HomeBlogPost[] }) {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Values />
        <Topics />
        <Workshop />
        <WhoWeServe />
        <Trainers />
        <Blog posts={blogPosts} />
        <Connect />
      </main>
      <SiteFooter />
    </>
  )
}
