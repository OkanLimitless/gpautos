import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import Script from 'next/script'
import {
  business,
  graphStructuredData,
  localBusinessStructuredData,
  serializeJsonLd,
  site,
  websiteStructuredData,
} from '@/lib/site-data'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })
export const metadata: Metadata = {
  title: "GP Auto's – Autogarage in Lichtenvoorde",
  description: business.description,
  applicationName: "GP Auto's",
  keywords: [
    'autogarage Lichtenvoorde',
    'garage Lichtenvoorde',
    'garage Achterhoek',
    'auto onderhoud',
    'auto reparatie',
    'Audi specialist',
    'Volkswagen specialist',
    'SEAT specialist',
    'Skoda specialist',
  ],
  authors: [{ name: "GP Auto's" }],
  creator: "GP Auto's",
  publisher: "GP Auto's",
  metadataBase: new URL(site.url),
  openGraph: {
    title: "GP Auto's – Autogarage in Lichtenvoorde",
    description: business.description,
    url: site.url,
    siteName: "GP Auto's",
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: "GP Auto's werkplaats in Lichtenvoorde",
      },
    ],
    locale: 'nl_NL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "GP Auto's – Autogarage in Lichtenvoorde",
    description: business.description,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const jsonLd = graphStructuredData([
  localBusinessStructuredData({
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: "Autoservices van GP Auto's",
      itemListElement: business.serviceTypes.map((serviceType) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: serviceType,
        },
      })),
    },
  }),
  websiteStructuredData(),
])

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#F6F5F1" />
        {/* Keep local development and form checks out of live conversion reporting. */}
        {process.env.NODE_ENV === 'production' && !process.env.GP_LOCAL_SMTP_PORT && (
          <>
            <Script
              src="https://www.googletagmanager.com/gtag/js?id=AW-697295426"
              strategy="afterInteractive"
            />
            <Script id="gtag-init" strategy="afterInteractive">
              {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);} 
            gtag('js', new Date());
            gtag('config', 'AW-697295426');
          `}
            </Script>
            <Script id="gtag-conversion" strategy="afterInteractive">
              {`
            function gtag_report_conversion(url) {
              var callback = function () {
                if (typeof(url) != 'undefined') {
                  window.location = url;
                }
              };
              gtag('event', 'conversion', {
                  'send_to': 'AW-697295426/H2cDCNC_pfEaEMLEv8wC',
                  'event_callback': callback
              });
              return false;
            }
          `}
            </Script>
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>
        {children}
      </body>
    </html>
  )
}
