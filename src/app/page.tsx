import type { Metadata } from 'next'
import Layout from '@/components/Layout'
import './landing.css'
import HomeHero from '@/components/home/HomeHero'
import HomeServices from '@/components/home/HomeServices'
import HomeAbout from '@/components/home/HomeAbout'
import HomeReviews from '@/components/home/HomeReviews'
import HomeProcess from '@/components/home/HomeProcess'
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

const TITLE = "Autogarage Lichtenvoorde | GP Auto's"
const DESCRIPTION = business.description
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'autogarage Lichtenvoorde',
    'garage Lichtenvoorde',
    'onderhoud Lichtenvoorde',
    'APK Lichtenvoorde',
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
      <div className="home">
        <HomeHero />
        <HomeServices />
        <HomeAbout />
        <HomeReviews />
        <HomeProcess />
        <section id="faq" className="questions" aria-labelledby="faq-title">
          <div className="wrap">
            <h2 id="faq-title">Veelgestelde vragen</h2>
            <FaqList items={featuredFaqs} />
          </div>
        </section>
        <HomeContact />
      </div>
    </Layout>
  )
}
