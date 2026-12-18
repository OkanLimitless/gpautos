import type { Metadata } from 'next'
import { Archivo, JetBrains_Mono } from 'next/font/google'
import Layout from '@/components/Layout'
import './landing.css'
import RevealObserver from '@/components/home/RevealObserver'
import HomeHero from '@/components/home/HomeHero'
import HomeServices from '@/components/home/HomeServices'
import HomeAbout from '@/components/home/HomeAbout'
import { FaqList } from '@/components/FaqSection'
import { featuredFaqs } from '@/lib/home-data'
import HomeContact from '@/components/home/HomeContact'
import {
  absoluteUrl,
  business,
  faqStructuredData,
  graphStructuredData,
  serializeJsonLd,
  webpageStructuredData,
} from '@/lib/site-data'

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', axes: ['wdth'] })
const mono = JetBrains_Mono({ preload: false, subsets: ['latin', 'latin-ext'], variable: '--font-mono' })

const TITLE = "Autogarage Lichtenvoorde | GP Auto's"
const DESCRIPTION = business.description
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'autogarage Lichtenvoorde',
    'garage Lichtenvoorde',
    'onderhoud Lichtenvoorde',
    'diagnose Achterhoek',
    'autogarage alle merken Lichtenvoorde',
    'coderen VCDS Achterhoek',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://gpautos.nl',
    siteName: "GP Auto's",
    locale: 'nl_NL',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: "De werkplaats van GP Auto's in Lichtenvoorde" }],
  },
}

export default function Home() {
  const jsonLd = graphStructuredData([
    webpageStructuredData('/', TITLE, DESCRIPTION),
    faqStructuredData(featuredFaqs),
    {
      '@type': 'ReserveAction',
      name: 'Afspraak aanvragen',
      target: absoluteUrl('/afspraak'),
    },
  ])

  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className={`lp ${archivo.variable} ${mono.variable}`}>
        <RevealObserver />
        <HomeHero />
        <HomeServices />
        <HomeAbout />
        <section id="faq" className="lp-section" aria-labelledby="faq-title">
          <div className="lp-wrap faq-grid">
            <h2 id="faq-title" className="lp-h2">Veelgestelde vragen</h2>
            <FaqList items={featuredFaqs} />
          </div>
        </section>
        <HomeContact />
      </div>
    </Layout>
  )
}
