'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { PRIMARY_WHATSAPP } from '@/lib/contact'

export type Locale = 'en' | 'hi' | 'mr'

const WHATSAPP_NUMBER = PRIMARY_WHATSAPP

const dictionaries = {
  en: {
    navHome: 'Home',
    navAbout: 'About',
    navPrograms: 'Programs',
    navJournal: 'Journal',
    navContact: 'Contact',
    navCta: "Let's connect",
    langLabel: 'Language',
    heroEyebrow: 'Life Training Workshop',
    heroTitle: 'A new direction in life. A fresh start towards success.',
    heroBody: 'In this workshop, Kumar Metange helps you discover the immense potential within you and find a renewed sense of purpose.',
    heroExplore: 'Explore the workshop',
    heroMeet: 'Meet Kumar Metange',
    heroNote: '“Take what you learn in this workshop and use it to build a happier, more fulfilling and successful life!”',
    connectEyebrow: 'Our mission',
    connectTitle: 'Find renewed hope and a clear path to success.',
    connectBody: 'Life training can help you see your life in a new light. Call RichLife Academy to join the workshop.',
    connectCall: 'Call +91 86899 03132',
    footerExplore: 'Explore',
    footerConnect: 'Connect',
    footerTagline: 'RichLife Academy Pvt. Ltd. A new direction in life. A fresh start towards success.',
    footerBack: 'Back to top ↑',
    contactEyebrow: "Let's connect",
    contactTitle: 'A fresh start towards success.',
    contactBody: 'Reach out to RichLife Academy about the Life Training Workshop, admission, or enquiry forms.',
    contactEmailCta: 'Email RichLife Academy',
    contactDetailsEyebrow: 'Contact details',
    contactDetailsTitle: "We'd be glad to hear from you.",
    contactDetailsBody: 'Call any of the numbers below, or send an enquiry through WhatsApp or the forms.',
    phone: 'Phone',
    email: 'Email',
    website: 'Website',
    address: 'Address',
    formsEyebrow: 'Apply or enquire',
    formsTitle: 'Enquiry and admission forms',
    formsBody: 'Share your details and we will get back to you. You can also message us on WhatsApp.',
    enquiryTab: 'Enquiry form',
    admissionTab: 'Admission form',
    fieldName: 'Full name',
    fieldPhone: 'Phone number',
    fieldEmail: 'Email address',
    fieldCity: 'City',
    fieldProgram: 'Program interest',
    fieldMessage: 'Your message',
    fieldAge: 'Age',
    fieldEducation: 'Education',
    fieldGuardian: 'Guardian / parent name',
    fieldPreferred: 'Preferred language',
    selectProgram: 'Select a program',
    programConfidence: 'Self-awareness',
    programPersonality: 'Goal setting',
    programStrengths: 'Peace of mind',
    programGrowth: 'Positive thinking',
    programPersonal: 'Personal growth',
    programJoyful: 'Joyful living',
    programOther: 'Life Training Workshop',
    submitEnquiry: 'Send enquiry',
    submitAdmission: 'Submit admission request',
    submitWhatsApp: 'Send on WhatsApp',
    formSuccess: 'Opening your message…',
    downloadsEyebrow: 'Resources',
    downloadsTitle: 'Downloadable forms and brochures',
    downloadsBody: 'Download printable enquiry and admission forms, or the RichLife Academy brochure.',
    downloadEnquiry: 'Enquiry form',
    downloadEnquiryDesc: 'Printable enquiry form for the Life Training Workshop.',
    downloadAdmission: 'Admission form',
    downloadAdmissionDesc: 'Printable admission request form for joining the workshop.',
    downloadBrochure: 'Academy brochure',
    downloadBrochureDesc: 'Overview of RichLife Academy mission, workshop themes, and contact details.',
    downloadCta: 'Download',
    whatsappLabel: 'WhatsApp enquiry',
    whatsappPrefill: 'Hello RichLife Academy, I would like to enquire about the Life Training Workshop.',
  },
  hi: {
    navHome: 'होम',
    navAbout: 'हमारे बारे में',
    navPrograms: 'प्रोग्राम',
    navJournal: 'जर्नल',
    navContact: 'संपर्क',
    navCta: 'आइए जुड़ें',
    langLabel: 'भाषा',
    heroEyebrow: 'लाइफ ट्रेनिंग वर्कशॉप',
    heroTitle: 'जीवन की नई दिशा। सफलता की ओर एक नई शुरुआत।',
    heroBody: 'इस वर्कशॉप में कुमार मेटांगे आपको अपनी आंतरिक क्षमता खोजने और नया उद्देश्य पाने में मदद करते हैं।',
    heroExplore: 'वर्कशॉप देखें',
    heroMeet: 'कुमार मेटांगे से मिलें',
    heroNote: '“इस वर्कशॉप से सीखी बातों को अपनाकर एक खुशहाल, संतुष्ट और सफल जीवन बनाएँ!”',
    connectEyebrow: 'हमारा मिशन',
    connectTitle: 'नयी आशा और सफलता का स्पष्ट मार्ग पाएँ।',
    connectBody: 'लाइफ ट्रेनिंग आपके जीवन को नई दृष्टि से देखने में मदद कर सकती है। वर्कशॉप के लिए कॉल करें।',
    connectCall: 'कॉल +91 86899 03132',
    footerExplore: 'खोजें',
    footerConnect: 'जुड़ें',
    footerTagline: 'RichLife Academy Pvt. Ltd. जीवन की नई दिशा। सफलता की ओर एक नई शुरुआत।',
    footerBack: 'ऊपर जाएँ ↑',
    contactEyebrow: 'आइए जुड़ें',
    contactTitle: 'सफलता की ओर एक नई शुरुआत।',
    contactBody: 'लाइफ ट्रेनिंग वर्कशॉप, प्रवेश या पूछताछ के लिए RichLife Academy से संपर्क करें।',
    contactEmailCta: 'ईमेल भेजें',
    contactDetailsEyebrow: 'संपर्क विवरण',
    contactDetailsTitle: 'हम आपसे सुनकर खुश होंगे।',
    contactDetailsBody: 'नीचे दिए नंबरों पर कॉल करें, या WhatsApp या फ़ॉर्म से पूछताछ भेजें।',
    phone: 'फ़ोन',
    email: 'ईमेल',
    website: 'वेबसाइट',
    address: 'पता',
    formsEyebrow: 'आवेदन या पूछताछ',
    formsTitle: 'पूछताछ और प्रवेश फ़ॉर्म',
    formsBody: 'अपनी जानकारी साझा करें। आप WhatsApp पर भी संदेश भेज सकते हैं।',
    enquiryTab: 'पूछताछ फ़ॉर्म',
    admissionTab: 'प्रवेश फ़ॉर्म',
    fieldName: 'पूरा नाम',
    fieldPhone: 'फ़ोन नंबर',
    fieldEmail: 'ईमेल पता',
    fieldCity: 'शहर',
    fieldProgram: 'प्रोग्राम रुचि',
    fieldMessage: 'आपका संदेश',
    fieldAge: 'आयु',
    fieldEducation: 'शिक्षा',
    fieldGuardian: 'अभिभावक / माता-पिता का नाम',
    fieldPreferred: 'पसंदीदा भाषा',
    selectProgram: 'प्रोग्राम चुनें',
    programConfidence: 'आत्म-जागरूकता',
    programPersonality: 'लक्ष्य निर्धारण',
    programStrengths: 'मानसिक शांति',
    programGrowth: 'सकारात्मक सोच',
    programPersonal: 'व्यक्तिगत विकास',
    programJoyful: 'आनंदमय जीवन',
    programOther: 'लाइफ ट्रेनिंग वर्कशॉप',
    submitEnquiry: 'पूछताछ भेजें',
    submitAdmission: 'प्रवेश अनुरोध भेजें',
    submitWhatsApp: 'WhatsApp पर भेजें',
    formSuccess: 'आपका संदेश खोला जा रहा है…',
    downloadsEyebrow: 'संसाधन',
    downloadsTitle: 'डाउनलोड योग्य फ़ॉर्म और ब्रोशर',
    downloadsBody: 'प्रिंट करने योग्य पूछताछ व प्रवेश फ़ॉर्म, या अकादमी ब्रोशर डाउनलोड करें।',
    downloadEnquiry: 'पूछताछ फ़ॉर्म',
    downloadEnquiryDesc: 'लाइफ ट्रेनिंग वर्कशॉप के लिए प्रिंटेबल पूछताछ फ़ॉर्म।',
    downloadAdmission: 'प्रवेश फ़ॉर्म',
    downloadAdmissionDesc: 'वर्कशॉप में शामिल होने के लिए प्रिंटेबल प्रवेश फ़ॉर्म।',
    downloadBrochure: 'अकादमी ब्रोशर',
    downloadBrochureDesc: 'मिशन, वर्कशॉप विषय और संपर्क विवरण का सारांश।',
    downloadCta: 'डाउनलोड',
    whatsappLabel: 'WhatsApp पूछताछ',
    whatsappPrefill: 'नमस्ते RichLife Academy, मुझे लाइफ ट्रेनिंग वर्कशॉप के बारे में जानकारी चाहिए।',
  },
  mr: {
    navHome: 'मुख्यपृष्ठ',
    navAbout: 'आमच्याबद्दल',
    navPrograms: 'कार्यक्रम',
    navJournal: 'जर्नल',
    navContact: 'संपर्क',
    navCta: 'चला जोडूया',
    langLabel: 'भाषा',
    heroEyebrow: 'लाईफ ट्रेनिंग वर्कशॉप',
    heroTitle: 'जीवनाची नवी दिशा. यशाकडे एक नवी सुरवात.',
    heroBody: 'या वर्कशॉपमध्ये कुमार मेटांगे तुम्हाला तुमची अंतर्गत क्षमता शोधण्यात आणि नवा उद्देश मिळवण्यात मदत करतात.',
    heroExplore: 'वर्कशॉप पहा',
    heroMeet: 'कुमार मेटांगे यांना भेटा',
    heroNote: '“या वर्कशॉपमधून शिकलेले वापरून आनंदी, पूर्ण आणि यशस्वी जीवन घडवा!”',
    connectEyebrow: 'आमचे मिशन',
    connectTitle: 'नवी आशा आणि यशाचा स्पष्ट मार्ग शोधा.',
    connectBody: 'लाईफ ट्रेनिंग तुमचे जीवन नवीन दृष्टीने पाहण्यास मदत करू शकते. वर्कशॉपसाठी कॉल करा.',
    connectCall: 'कॉल +91 86899 03132',
    footerExplore: 'एक्सप्लोर',
    footerConnect: 'कनेक्ट',
    footerTagline: 'RichLife Academy Pvt. Ltd. जीवनाची नवी दिशा. यशाकडे एक नवी सुरवात.',
    footerBack: 'वर जा ↑',
    contactEyebrow: 'चला जोडूया',
    contactTitle: 'यशाकडे एक नवी सुरवात.',
    contactBody: 'लाईफ ट्रेनिंग वर्कशॉप, प्रवेश किंवा चौकशीसाठी RichLife Academy शी संपर्क साधा.',
    contactEmailCta: 'ईमेल पाठवा',
    contactDetailsEyebrow: 'संपर्क तपशील',
    contactDetailsTitle: 'आम्हाला तुमच्याकडून ऐकायला आवडेल.',
    contactDetailsBody: 'खालील क्रमांकांवर कॉल करा, किंवा WhatsApp किंवा फॉर्मने चौकशी पाठवा.',
    phone: 'फोन',
    email: 'ईमेल',
    website: 'वेबसाइट',
    address: 'पत्ता',
    formsEyebrow: 'अर्ज किंवा चौकशी',
    formsTitle: 'चौकशी आणि प्रवेश फॉर्म',
    formsBody: 'तुमची माहिती शेअर करा. तुम्ही WhatsApp वरही संदेश पाठवू शकता.',
    enquiryTab: 'चौकशी फॉर्म',
    admissionTab: 'प्रवेश फॉर्म',
    fieldName: 'पूर्ण नाव',
    fieldPhone: 'फोन नंबर',
    fieldEmail: 'ईमेल पत्ता',
    fieldCity: 'शहर',
    fieldProgram: 'प्रोग्राम स्वारस्य',
    fieldMessage: 'तुमचा संदेश',
    fieldAge: 'वय',
    fieldEducation: 'शिक्षण',
    fieldGuardian: 'पालक / आई-वडिलांचे नाव',
    fieldPreferred: 'पसंतीची भाषा',
    selectProgram: 'प्रोग्राम निवडा',
    programConfidence: 'आत्मजागरूकता',
    programPersonality: 'ध्येय निर्धारण',
    programStrengths: 'मानसिक शांती',
    programGrowth: 'सकारात्मक विचार',
    programPersonal: 'वैयक्तिक विकास',
    programJoyful: 'आनंदी जीवन',
    programOther: 'लाईफ ट्रेनिंग वर्कशॉप',
    submitEnquiry: 'चौकशी पाठवा',
    submitAdmission: 'प्रवेश विनंती पाठवा',
    submitWhatsApp: 'WhatsApp वर पाठवा',
    formSuccess: 'तुमचा संदेश उघडत आहे…',
    downloadsEyebrow: 'संसाधने',
    downloadsTitle: 'डाउनलोड करण्यायोग्य फॉर्म आणि ब्रोशर',
    downloadsBody: 'प्रिंट करण्यायोग्य चौकशी व प्रवेश फॉर्म किंवा अकादमी ब्रोशर डाउनलोड करा.',
    downloadEnquiry: 'चौकशी फॉर्म',
    downloadEnquiryDesc: 'लाईफ ट्रेनिंग वर्कशॉपसाठी प्रिंटेबल चौकशी फॉर्म.',
    downloadAdmission: 'प्रवेश फॉर्म',
    downloadAdmissionDesc: 'वर्कशॉपमध्ये सामील होण्यासाठी प्रिंटेबल प्रवेश फॉर्म.',
    downloadBrochure: 'अकादमी ब्रोशर',
    downloadBrochureDesc: 'मिशन, वर्कशॉप विषय आणि संपर्क तपशीलांचा सारांश.',
    downloadCta: 'डाउनलोड',
    whatsappLabel: 'WhatsApp चौकशी',
    whatsappPrefill: 'नमस्कार RichLife Academy, मला लाईफ ट्रेनिंग वर्कशॉपबद्दल माहिती हवी आहे.',
  },
} as const

export type Dictionary = (typeof dictionaries)[Locale]

type LanguageContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Dictionary
  whatsappUrl: (message?: string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en')

  useEffect(() => {
    const saved = window.localStorage.getItem('richlife-locale') as Locale | null
    if (saved && dictionaries[saved]) setLocaleState(saved)
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale === 'en' ? 'en' : locale
  }, [locale])

  const setLocale = (next: Locale) => {
    setLocaleState(next)
    window.localStorage.setItem('richlife-locale', next)
  }

  const t = dictionaries[locale]

  const whatsappUrl = (message?: string) => {
    const text = encodeURIComponent(message || t.whatsappPrefill)
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, whatsappUrl }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

export const locales: { code: Locale; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'mr', label: 'मराठी' },
]
