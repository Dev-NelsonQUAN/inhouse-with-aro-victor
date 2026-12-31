// app/led2lead/page.tsx
import type { Metadata } from 'next'
import { Led2LeadClientPage } from '@/components/led2lead/Led2LeadClientPage'

const SITE_URL = 'https://led2lead.inhousewitharovictor.com'
const TITLE = 'Led2Lead | In House With Aro Victor'
const DESCRIPTION =
  'Practical leadership conversations, weekly calls, and community accountability with Aro Victor.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: 'Led2Lead',
    type: 'website',
    locale: 'en_NG',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/led2lead/icon', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: ['/led2lead/icon'],
    apple: [
      { url: '/led2lead/icon', sizes: '180x180', type: 'image/png' },
    ],
  },
}

export default function Led2LeadPage() {
  return <Led2LeadClientPage />
}