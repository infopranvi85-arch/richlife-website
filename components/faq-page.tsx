'use client'

import Link from 'next/link'
import { useState, type ReactNode } from 'react'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { WEBSITE } from '@/lib/contact'

type FaqItem = {
  id: string
  question: string
  answer: ReactNode
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-richlife',
    question: 'What is RichLife Academy?',
    answer: (
      <p>
        RichLife Academy is a training and development company focused on personal growth, professional development, leadership and life transformation.
      </p>
    ),
  },
  {
    id: 'founder',
    question: 'Who is the founder of RichLife Academy?',
    answer: (
      <p>
        RichLife Academy was founded by Life Coach Kumar Metange.
      </p>
    ),
  },
  {
    id: 'services',
    question: 'What services does RichLife Academy offer?',
    answer: (
      <ul className="faq-bullet-list">
        <li>Personal development and life coaching</li>
        <li>Leadership development</li>
        <li>Business and entrepreneurship training</li>
        <li>Parenting workshops</li>
        <li>Personality development</li>
        <li>Motivational seminars</li>
        <li>Goal-setting and success management</li>
      </ul>
    ),
  },
  {
    id: 'who-can-participate',
    question: 'Who can participate in the training programs?',
    answer: (
      <p>
        Students, parents, working professionals, entrepreneurs, business owners and individuals seeking personal or professional growth.
      </p>
    ),
  },
  {
    id: 'languages',
    question: 'What languages are the training programs conducted in?',
    answer: (
      <p>
        Please contact our team to confirm language availability for your preferred program.
      </p>
    ),
  },
  {
    id: 'prior-experience',
    question: 'Is prior experience required to join a workshop?',
    answer: (
      <p>
        Most introductory programs are designed for individuals from diverse educational and professional backgrounds.
      </p>
    ),
  },
  {
    id: 'registration',
    question: 'How can I register for a workshop?',
    answer: (
      <p>
        You can register by <Link className="faq-inline-link" href="/contact#forms">contacting our team</Link> or visiting our{' '}
        <a className="faq-inline-link" href={WEBSITE} target="_blank" rel="noreferrer">official website</a>.
      </p>
    ),
  },
  {
    id: 'fees',
    question: 'What are the fees for training programs?',
    answer: (
      <p>
        Fees vary depending on the program, duration and training format. Please contact our team for details.
      </p>
    ),
  },
  {
    id: 'corporate-training',
    question: 'Does RichLife Academy provide corporate training?',
    answer: (
      <p>
        Please contact us to discuss your organisation&apos;s training and development requirements.
      </p>
    ),
  },
  {
    id: 'location',
    question: 'Where is RichLife Academy located?',
    answer: (
      <p>
        Office No. 03, Yashovardhan Apartment, Gaondevi Temple, Prabhu Ali, Panvel, Navi Mumbai – 410206.
      </p>
    ),
  },
  {
    id: 'contact',
    question: 'How can I contact RichLife Academy?',
    answer: (
      <ul className="faq-bullet-list">
        <li>
          <strong>Phone:</strong>{' '}
          <a className="faq-inline-link" href="tel:+919011196463">+91 9011196463</a>
        </li>
        <li>
          <strong>Email:</strong>{' '}
          <a className="faq-inline-link" href="mailto:richlifeacademy.official@gmail.com">richlifeacademy.official@gmail.com</a>
        </li>
      </ul>
    ),
  },
]

export function FaqPageContent() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id)

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <div className="secondary-page faq-page">
      <section className="inner-page-heading">
        <span className="eyebrow font-mono">Frequently Asked Questions</span>
        <h1 className="font-serif">Answers before you begin.</h1>
        <p>Find quick details about RichLife Academy, our training programs, registration, corporate sessions, and how to reach our team.</p>
      </section>

      <section className="inner-section faq-section" aria-label="FAQ list">
        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id
            const panelId = `faq-panel-${item.id}`
            const buttonId = `faq-trigger-${item.id}`

            return (
              <div className={isOpen ? 'faq-item is-open' : 'faq-item'} key={item.id}>
                <h2 className="faq-question-heading">
                  <button
                    id={buttonId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span className="faq-index font-mono">{String(index + 1).padStart(2, '0')}</span>
                    <span className="faq-question">{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>
                </h2>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-answer"
                  hidden={!isOpen}
                >
                  <div className="faq-answer-inner">{item.answer}</div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="inner-cta">
        <span className="eyebrow font-mono">Still have a question?</span>
        <h2 className="font-serif">We&apos;d be glad to help.</h2>
        <p>Reach out to our team for program details, language availability, fees, or corporate training.</p>
        <div className="faq-cta-actions">
          <Link className="button button-primary" href="/contact#forms">
            Contact our team <ArrowUpRight size={16} />
          </Link>
          <a className="button button-outline" href="tel:+919011196463">
            Call +91 9011196463
          </a>
        </div>
      </section>
    </div>
  )
}
