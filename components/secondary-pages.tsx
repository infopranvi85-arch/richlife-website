import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Photo } from '@/components/atmawell-home'

const programs = [
  { id: 'confidence-courage', title: 'Confidence & Courage', description: 'Build self-confidence, courage, and patience to meet challenges with a positive attitude.', detail: 'The brochure encourages people to look beyond setbacks, keep learning, and work steadily towards their goals.' },
  { id: 'personality-communication', title: 'Personality & Communication', description: 'Develop your personality and strengthen communication in everyday life.', detail: 'RichLife Academy describes communication, social respect, and a well-ordered approach to life as important parts of growth.' },
  { id: 'recognize-strengths', title: 'Recognize Your Strengths', description: 'Recognize your abilities and use them as a foundation for personal development.', detail: 'The training message invites people to understand their potential and turn personal effort into purposeful action.' },
  { id: 'independence', title: 'Intellectual & Financial Independence', description: 'Keep learning and work towards greater intellectual and financial independence.', detail: 'The brochure presents learning, confidence, and responsibility as part of building a more self-directed future.' },
]

const books = ['Business Guide', 'Badal do Zindagi', 'Business Coach', 'Dhurandar', 'Desha Cha Saarthi Vidyarthi', 'Mi Bhartiya']

export function AboutPageContent() {
  return <div className="secondary-page">
    <section className="inner-hero about-hero">
      <div className="inner-hero-copy"><span className="eyebrow font-mono">About RichLife Academy</span><h1 className="font-serif">Develop yourself. Discover your potential.</h1><p>RichLife Academy Pvt. Ltd. presents training as a way to become more responsible, confident, and purposeful.</p><Link className="button button-primary" href="/program">Explore training areas <ArrowUpRight size={16} /></Link></div>
      <div className="inner-hero-image founder-image"><Photo src="/richlife-kumar.png" alt="Kumar Metange, founder of RichLife Academy" /></div>
    </section>
    <section className="inner-section about-story"><div><span className="eyebrow font-mono">The RichLife philosophy</span><h2 className="font-serif">Logic, psychology, and principle.</h2></div><div className="story-copy"><p>The brochure describes these three ideas as a triangular theory of RichLife Academy. Its message connects success with a positive attitude, personal effort, and a willingness to learn.</p><p>RichLife encourages people to look beyond setbacks, recognize their own abilities, and keep working towards meaningful goals.</p><div className="book-list"><strong>Selected books and creative work</strong><ul>{books.map((book) => <li key={book}>{book}</li>)}</ul></div></div></section>
    <section className="inner-section founder-section"><div className="profile-card-image"><Photo src="/richlife-kumar.png" alt="Kumar Metange in a blue suit" /></div><div className="profile-copy"><span className="eyebrow font-mono">Founder · Motivational Trainer &amp; Life Coach</span><h2 className="font-serif">Kumar Metange</h2><p>Kumar Metange is presented in the brochure as an author, lyricist, motivational trainer, mentor, counsellor, and social activist. His work focuses on motivating people, helping them recognize their abilities, and encouraging personal development.</p><Link className="text-link" href="/contact">Connect with RichLife <ArrowUpRight size={15} /></Link></div></section>
    <section className="inner-section ceo-section"><div className="profile-copy"><span className="eyebrow font-mono">CEO · Coach · Entrepreneur</span><h2 className="font-serif">Brushad Metange</h2><p>Brushad is a passionate football coach, entrepreneur, and professional model. He founded TFC Football Academy, where he has two years of experience coaching and developing young football talent. He also has two years of modelling experience and has been recognized as a Rubaru Mr India 2026 finalist.</p><p>His varied experience has helped him develop communication, leadership, teamwork, and interpersonal skills. He believes in continuous learning, personal growth, and exploring new opportunities.</p><blockquote>“Great Money Comes With Great Responsibilities.”</blockquote></div><div className="profile-card-image"><Photo src="/richlife-brushad.png" alt="Brushad Metange, CEO of RichLife Academy" /></div></section>
    <section className="inner-cta"><span className="eyebrow font-mono">Make room for change</span><h2 className="font-serif">A brighter future starts within.</h2><p>Build useful habits, keep learning, and work towards your future.</p><Link className="button button-primary" href="/contact">Let&apos;s connect <ArrowUpRight size={16} /></Link></section>
  </div>
}

export function ProgramPageContent() {
  return <div className="secondary-page">
    <section className="inner-page-heading"><span className="eyebrow font-mono">Training focus</span><h1 className="font-serif">Make room for change.</h1><p>Explore the personal development themes described by RichLife Academy, from self-confidence and communication to intellectual and financial independence.</p></section>
    <section className="inner-section program-listing"><div className="program-detail-grid">{programs.map((program) => <article id={program.id} className="program-detail-card" key={program.id}><div className="program-detail-image"><Photo src="/richlife-community.jpeg" alt="People learning and planning together" /><span>RichLife Academy</span></div><div className="program-detail-copy"><span className="eyebrow font-mono">Area of focus</span><h2 className="font-serif">{program.title}</h2><p>{program.description}</p><p>{program.detail}</p><Link className="text-link" href="/contact">Ask about training <ArrowUpRight size={15} /></Link></div></article>)}</div></section>
    <section className="inner-cta"><span className="eyebrow font-mono">A life with purpose</span><h2 className="font-serif">Keep learning. Keep working towards your goals.</h2><p>Contact RichLife Academy to learn more about its training programmes.</p><Link className="button button-primary" href="/contact">Get in touch <ArrowUpRight size={16} /></Link></section>
  </div>
}

export function ContactPageContent() {
  return <div className="secondary-page">
    <section className="inner-hero contact-hero">
      <div className="inner-hero-copy"><span className="eyebrow font-mono">Let&apos;s connect</span><h1 className="font-serif">Make room for change.</h1><p>Reach out to RichLife Academy to learn more about its training programmes and personal development focus.</p><a className="button button-primary" href="mailto:richlife.academy@gmail.com?subject=RichLife%20Academy%20enquiry">Email RichLife Academy <ArrowUpRight size={16} /></a></div>
      <div className="inner-hero-image contact-image"><Photo src="/richlife-architecture.png" alt="Modern buildings reaching into the sky" /></div>
    </section>
    <section className="inner-section contact-details"><div><span className="eyebrow font-mono">Contact details</span><h2 className="font-serif">We&apos;d be glad to hear from you.</h2><p>Use the contact details from the RichLife Academy brochure.</p></div><div className="contact-methods"><a href="tel:+919321101030"><span>Phone</span><strong>+91 93211 01030</strong><ArrowUpRight size={17} /></a><a href="mailto:richlife.academy@gmail.com"><span>Email</span><strong>richlife.academy@gmail.com</strong><ArrowUpRight size={17} /></a><a href="https://www.richlifeacademy.co.in" target="_blank" rel="noreferrer"><span>Website</span><strong>www.richlifeacademy.co.in</strong><ArrowUpRight size={17} /></a><a href="https://maps.google.com/?q=Yashovardhan+Appartment,+Office+no.+03,+Gaondevi+Temple,+Panvel,+Navi+Mumbai+410206" target="_blank" rel="noreferrer"><span>Address</span><strong>Yashovardhan Appartment, Office no. 03, Gaondevi Temple, Panvel, Navi Mumbai 410206</strong><ArrowUpRight size={17} /></a></div></section>
  </div>
}
