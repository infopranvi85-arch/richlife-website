'use client'

import { LanguageProvider } from '@/lib/i18n'
import { WhatsAppButton } from '@/components/whatsapp-button'

export function SiteProviders({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      {children}
      <WhatsAppButton />
    </LanguageProvider>
  )
}
