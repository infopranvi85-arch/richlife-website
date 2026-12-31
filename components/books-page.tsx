'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Eye, FileText, X } from 'lucide-react'
import { useLanguage } from '@/lib/i18n'

type BookItem = {
  id: string
  title: string
  subtitle?: string
  language: string
  author: string
  quote: string
  cover: string
  fileUrl: string
  fileLabel: string
  isPdf: boolean
}

const BOOKS: BookItem[] = [
  {
    id: 'badal-do-zindagi',
    title: 'बदल दो ज़िंदगी',
    subtitle: 'Badal Do Zindagi',
    language: 'Hindi',
    author: 'Life Coach Kumar Metange',
    quote: '“आपके जीवन को बदलने का पूरा प्रयास”',
    cover: '/books/badal-do-zindagi.jpg',
    fileUrl: '/Badal-Do-Zindagi-Revised.pdf',
    fileLabel: 'Open PDF',
    isPdf: true,
  },
  {
    id: 'business-coach',
    title: 'Business Coach',
    subtitle: 'रिअल इस्टेट आणि मार्केटिंग मध्ये साम्राज्य निर्माण करण्याचा एक अद्भुत राज मार्ग',
    language: 'Marathi · English',
    author: 'Kumar Metange',
    quote: '“There is no FAILURE in the world but when we could not get the SUCCESS that’s called failure.”',
    cover: '/books/business-coach.jpg',
    fileUrl: '/Business-Coach.pdf',
    fileLabel: 'Open PDF',
    isPdf: true,
  },
  {
    id: 'mi-bhartiya',
    title: 'मी भारतीय',
    subtitle: 'Mi Bhartiya',
    language: 'Marathi',
    author: 'Life Coach Kumar Metange',
    quote: '“देशभक्तीची खरी व्याख्या – जे लोक स्वतःची जबाबदारी प्रामाणिकपणे व इमानेइतबारे पार पाडतात आणि इतरांना मदत करतात, तेच खरे देशभक्त.”',
    cover: '/books/mi-bhartiya.jpg',
    fileUrl: '/Mi-Bhartiya-Revised.pdf',
    fileLabel: 'Open PDF',
    isPdf: true,
  },
  {
    id: 'deshacha-sarathi-vidyarthi',
    title: 'देशाचा सारथी विद्यार्थी',
    subtitle: 'Deshacha Sarathi Vidyarthi',
    language: 'Marathi',
    author: 'Life Coach Kumar Metange',
    quote: '“देशाच्या भविष्याचा आहे विद्यार्थी आरसा परिणामाचे प्रमाण आणि तूच आहेस वारसा”',
    cover: '/books/deshacha-sarathi-vidyarthi.jpg',
    fileUrl: '/Deshacha_Sarathi_Vidyarthi_Quoted_Print.pdf',
    fileLabel: 'Open PDF',
    isPdf: true,
  },
  {
    id: 'dhurandhar',
    title: 'धुरंधर',
    subtitle: 'डायरेक्ट सेलिंग का नायक',
    language: 'Hindi',
    author: 'Life Coach Kumar Metange',
    quote: '“ये नहीं तो कुछ नहीं।”',
    cover: '/WhatsApp Image 2026-12-25 at 3.34.38 PM.jpeg',
    fileUrl: '/WhatsApp Image 2026-12-25 at 3.34.38 PM.jpeg',
    fileLabel: 'Full image',
    isPdf: false,
  },
]

export function BooksPageContent() {
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null)
  const { whatsappUrl } = useLanguage()

  useEffect(() => {
    if (!selectedBook) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedBook(null)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedBook])

  return (
    <div className="secondary-page books-page">
      <section className="inner-page-heading">
        <span className="eyebrow font-mono">Books by Kumar Metange</span>
        <h1 className="font-serif">Read, reflect, and grow.</h1>
        <p>Explore the book collection from RichLife Academy founder and Life Coach Kumar Metange — covering personal transformation, business, students, direct selling, and patriotism.</p>
      </section>

      <section className="inner-section books-section" aria-label="Book covers">
        <div className="books-grid">
          {BOOKS.map((book) => (
            <article className="book-card" key={book.id}>
              <button
                type="button"
                className="book-cover-button"
                onClick={() => setSelectedBook(book)}
                aria-label={`Preview cover of ${book.title}`}
              >
                <div className="book-cover-frame">
                  <Image
                    src={book.cover}
                    alt={`${book.title} book cover by ${book.author}`}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1050px) 50vw, 33vw"
                    className="book-cover-image"
                  />
                  <span className="book-cover-overlay">
                    <Eye size={16} /> Preview cover
                  </span>
                </div>
              </button>

              <div className="book-card-body">
                <span className="eyebrow font-mono">{book.language}</span>
                <h2 className="font-serif">{book.title}</h2>
                {book.subtitle && <p className="book-subtitle">{book.subtitle}</p>}
                <p className="book-author">{book.author}</p>
                <p className="book-quote">{book.quote}</p>

                <div className="book-actions">
                  <a
                    className="button button-primary book-action-btn"
                    href={whatsappUrl(`Hello RichLife Academy, I would like to enquire about the book "${book.title}".`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Enquire <ArrowUpRight size={15} />
                  </a>
                  <a
                    className="button button-outline book-action-btn"
                    href={book.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {book.isPdf ? <FileText size={15} /> : <Eye size={15} />}
                    {book.fileLabel}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="inner-cta">
        <span className="eyebrow font-mono">Order or bulk enquiry</span>
        <h2 className="font-serif">Want a copy for yourself or your team?</h2>
        <p>Contact RichLife Academy to enquire about availability, pricing, and bulk orders for workshops or organisations.</p>
        <div className="faq-cta-actions">
          <Link className="button button-primary" href="/contact#forms">
            Contact our team <ArrowUpRight size={16} />
          </Link>
          <a className="button button-outline" href="tel:+919011196463">
            Call +91 9011196463
          </a>
        </div>
      </section>

      {selectedBook && (
        <div
          className="book-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedBook.title} book cover preview`}
          onClick={() => setSelectedBook(null)}
        >
          <div className="book-lightbox-content" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="book-lightbox-close"
              onClick={() => setSelectedBook(null)}
              aria-label="Close preview"
            >
              <X size={20} />
            </button>
            <div className="book-lightbox-image-wrap">
              <Image
                src={selectedBook.cover}
                alt={`${selectedBook.title} book cover`}
                fill
                sizes="(max-width: 760px) 92vw, 520px"
                className="book-lightbox-image"
                priority
              />
            </div>
            <div className="book-lightbox-meta">
              <div>
                <h3 className="font-serif">{selectedBook.title}</h3>
                <p>{selectedBook.author} · {selectedBook.language}</p>
              </div>
              <a
                className="button button-primary"
                href={selectedBook.fileUrl}
                target="_blank"
                rel="noreferrer"
              >
                {selectedBook.isPdf ? <FileText size={15} /> : <ArrowUpRight size={15} />}
                {selectedBook.fileLabel}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
