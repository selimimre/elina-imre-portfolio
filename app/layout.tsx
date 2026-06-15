import type { Metadata } from 'next'
import Script from 'next/script'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import StructuredData from '@/components/StructuredData'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.elinaimre.com'),
  title: {
    default: 'Elina Imre — Senior Graphic Designer',
    template: '%s | Elina Imre',
  },
  description:
    'Senior graphic designer specialising in brand identity, print, and digital for the hospitality industry. Available for part-time projects and freelance contracts.',
  keywords: [
    'graphic designer',
    'brand identity',
    'hospitality design',
    'print design',
    'digital marketing',
    'multilingual designer',
    'freelance designer',
  ],
  authors: [{ name: 'Elina Imre' }],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://www.elinaimre.com',
    siteName: 'Elina Imre',
    title: 'Elina Imre — Senior Graphic Designer',
    description:
      'Bold visuals. Four languages. Hospitality specialist available for part-time projects.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Elina Imre — Senior Graphic Designer',
    description: 'Bold visuals. Four languages. Hospitality specialist.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      className={`${cormorant.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://sgtm.elinaimre.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-NCGL8LVH');`}
        </Script>
      </head>
      <body>
        <noscript>
          <iframe
            src="https://sgtm.elinaimre.com/ns.html?id=GTM-NCGL8LVH"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <StructuredData />
        {children}
      </body>
    </html>
  )
}
