'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Photo } from '@/components/atmawell-home'
import { AcademyForms, DownloadsSection } from '@/components/academy-forms'
import { ADDRESS, ADDRESS_MAP, AUDIENCES, EMAIL, PHONES, TOPICS, WEBSITE } from '@/lib/contact'
import { useLanguage } from '@/lib/i18n'

export function AboutPageContent() {
  return (
    <div className="secondary-page">
      <section className="inner-hero about-hero">
        <div className="inner-hero-copy">
          <span className="eyebrow font-mono">RichLife Academy Pvt. Ltd.</span>
          <h1 className="font-serif">A new direction in life. A fresh start towards success.</h1>
          <p>Compassion and equality are at the heart of the RichLife Academy mission. Our Life Training Workshop is built on three values: love, compassion and equality.</p>
          <Link className="button button-primary" href="/program">Explore the workshop <ArrowUpRight size={16} /></Link>
        </div>
        <div className="inner-hero-image founder-image">
          <Photo src="/richlife-kumar.png" alt="Kumar Metange, founder of RichLife Academy" priority />
        </div>
      </section>

      <section className="inner-section about-story">
        <div>
          <span className="eyebrow font-mono">Our mission</span>
          <h2 className="font-serif">Renewed hope and a clear path to success.</h2>
        </div>
        <div className="story-copy">
          <p>To help you find renewed hope and a clear path to success. Life training can help you see your life in a new light.</p>
          <p>Where there is genuine friendship, there is room for love and equality. Putting these values into practice can change your life.</p>
          <div className="book-list">
            <strong>Workshop themes</strong>
            <ul>{TOPICS.map((topic) => <li key={topic.title}>{topic.title}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="inner-section founder-section">
        <div className="profile-card-image"><Photo src="/richlife-kumar.png" alt="Kumar Metange in a blue suit" /></div>
        <div className="profile-copy">
          <span className="eyebrow font-mono">Founder and Director · Motivational Speaker and Life Coach</span>
          <h2 className="font-serif">Kumar Metange</h2>
          <p>In the Life Training Workshop, Kumar Metange helps you discover the immense potential within you and find a renewed sense of purpose. Recognising what your mind can do opens the door to growth in every area of life.</p>
          <p>Reflection helps you distinguish right from wrong. Even when circumstances are beyond your control, you can learn to manage your thoughts and respond to the unexpected.</p>
          <Link className="text-link" href="/contact">Connect with RichLife <ArrowUpRight size={15} /></Link>
        </div>
      </section>

      <section className="inner-section ceo-section">
        <div className="profile-copy">
          <span className="eyebrow font-mono">CEO · Coach · Entrepreneur</span>
          <h2 className="font-serif">Brushad Metange</h2>
          <p>Brushad is a passionate football coach, entrepreneur, and professional model. He founded TFC Football Academy and has been recognized as a Rubaru Mr India 2026 finalist.</p>
          <p>His varied experience has helped him develop communication, leadership, teamwork, and interpersonal skills.</p>
          <blockquote>“Great Money Comes With Great Responsibilities.”</blockquote>
        </div>
        <div className="profile-card-image"><Photo src="/WhatsApp Image 2026-12-31 at 1.21.14 PM.jpeg" alt="Brushad Metange, CEO of RichLife Academy" /></div>
      </section>

      <section className="inner-cta">
        <span className="eyebrow font-mono">Life Training Workshop</span>
        <h2 className="font-serif">A happier, more fulfilling and successful life.</h2>
        <p>Take what you learn in this workshop and use it to build the life you want.</p>
        <Link className="button button-primary" href="/contact">Let&apos;s connect <ArrowUpRight size={16} /></Link>
      </section>
    </div>
  )
}

export function ProgramPageContent() {
  return (
    <div className="secondary-page">
      <section className="inner-page-heading">
        <span className="eyebrow font-mono">Life Training Workshop</span>
        <h1 className="font-serif">Find a new direction in life.</h1>
        <p>Everyone faces problems and has questions. The Life Training Workshop helps you tackle those problems and find answers through self-awareness, goal setting, peace of mind, positive thinking, personal growth and joyful living.</p>
      </section>

      <section className="inner-section program-listing">
        <div className="program-detail-grid">
          {TOPICS.map((topic) => (
            <article id={topic.title.toLowerCase().replace(/\s+/g, '-')} className="program-detail-card" key={topic.title}>
              <div className="program-detail-image">
                <Photo src="/richlife-community.jpeg" alt="People learning and planning together" />
                <span>RichLife Academy</span>
              </div>
              <div className="program-detail-copy">
                <span className="eyebrow font-mono">Workshop theme</span>
                <h2 className="font-serif">{topic.title}</h2>
                <p>{topic.description}</p>
                <p>Whatever your field — work, family, education, business or service — confidence, enthusiasm, energy and a clear sense of direction matter.</p>
                <Link className="text-link" href="/contact#forms">Ask about the workshop <ArrowUpRight size={15} /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="inner-section audience-band">
        <div className="forms-intro">
          <span className="eyebrow font-mono">For every walk of life</span>
          <h2 className="font-serif">Built for people across life and work.</h2>
        </div>
        <ul className="audience-list">
          {AUDIENCES.map((audience) => <li key={audience}>{audience}</li>)}
        </ul>
      </section>

      <section className="inner-cta">
        <span className="eyebrow font-mono">Our mission</span>
        <h2 className="font-serif">Renewed hope and a clear path to success.</h2>
        <p>Life training can help you see your life in a new light.</p>
        <Link className="button button-primary" href="/contact">Get in touch <ArrowUpRight size={16} /></Link>
      </section>
    </div>
  )
}

export function ContactPageContent() {
  const { t } = useLanguage()

  return (
    <div className="secondary-page">
      <section className="inner-hero contact-hero">
        <div className="inner-hero-copy">
          <span className="eyebrow font-mono">{t.contactEyebrow}</span>
          <h1 className="font-serif">{t.contactTitle}</h1>
          <p>{t.contactBody}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={`mailto:${EMAIL}?subject=RichLife%20Academy%20enquiry`}>
              {t.contactEmailCta} <ArrowUpRight size={16} />
            </a>
            <Link className="button button-outline" href="#forms">{t.admissionTab}</Link>
          </div>
        </div>
        <div className="inner-hero-image contact-image">
          <Photo src="/richlife-architecture.png" alt="Modern buildings reaching into the sky" />
        </div>
      </section>

      <section className="inner-section contact-details">
        <div>
          <span className="eyebrow font-mono">{t.contactDetailsEyebrow}</span>
          <h2 className="font-serif">{t.contactDetailsTitle}</h2>
          <p>{t.contactDetailsBody}</p>
        </div>
        <div className="contact-methods">
          {PHONES.map((phone, index) => (
            <a key={phone.href} href={phone.href}>
              <span>{t.phone}{PHONES.length > 1 ? ` ${index + 1}` : ''}</span>
              <strong>+91 {phone.display}</strong>
              <ArrowUpRight size={17} />
            </a>
          ))}
          <a href={`mailto:${EMAIL}`}><span>{t.email}</span><strong>{EMAIL}</strong><ArrowUpRight size={17} /></a>
          <a href={WEBSITE} target="_blank" rel="noreferrer"><span>{t.website}</span><strong>www.richlifeacademy.co.in</strong><ArrowUpRight size={17} /></a>
          <a href={ADDRESS_MAP} target="_blank" rel="noreferrer"><span>{t.address}</span><strong>{ADDRESS}</strong><ArrowUpRight size={17} /></a>
        </div>
      </section>

      <AcademyForms />
      <DownloadsSection />
    </div>
  )
}
