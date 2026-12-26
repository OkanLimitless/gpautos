import type { Metadata } from 'next'
import Image from 'next/image'
import Layout from '@/components/Layout'
import AppointmentForm from '@/components/AppointmentForm'
import HomeReviews from '@/components/home/HomeReviews'
import HomeProcess from '@/components/home/HomeProcess'
import '../landing.css'
import BrandsSection from '@/components/BrandsSection'
import FaqSection from '@/components/FaqSection'
import { Phone } from '@/components/Icons'
import { business } from '@/lib/site-data'

export const metadata: Metadata = {
  title: "Onderhoud of diagnose? Laat u terugbellen | GP Auto's",
  description:
    'VAG-specialist in Lichtenvoorde. Onderhoud, diagnose, remmen en coderen voor Audi, Volkswagen, SEAT, Škoda en Cupra. Laat u terugbellen.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/' },
}

export default function AdsLandingPage() {
  return (
    <Layout minimal>
      <section className="ads-hero">
        <div className="container booking-grid">
          <div className="booking-copy">
            <h1>
              Uw auto in goede handen
            </h1>
            <p className="section-lead">
              Onderhoud, een storing of een vraag over uw auto? We luisteren,
              kijken zorgvuldig en vertellen u wat nodig is. Eerlijk en zonder
              omwegen.
            </p>
            <div className="booking-image">
              <Image
                src="/images/werkplaats/monteur.webp"
                alt="Monteur werkt onder de motorkap van een Audi"
                fill
                priority
                sizes="(min-width: 1320px) 490px, (min-width: 961px) 40vw, 100vw"
              />
            </div>
            <a href={`tel:${business.phone}`} className="contact-phone">
              <Phone />
              06 155 30 641
            </a>
            <p className="page-fact">
              RDW erkend, uitsluitend op afspraak
            </p>
          </div>
          <div id="afspraak" className="booking-card">
            <h2>Waar helpen we u mee?</h2>
            <AppointmentForm variant="home" formId={null} />
            <a href={`tel:${business.phone}`} className="text-link mt-4">
              Liever zelf even bellen?
            </a>
          </div>
        </div>
      </section>
      <BrandsSection />
      <div className="home">
        <HomeReviews />
        <HomeProcess />
      </div>
      <FaqSection />
      <section className="section-tight">
        <div className="container flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="mt-3 text-3xl">We horen graag van u.</h2>
          </div>
          <a href="#afspraak" className="btn-primary">
            Laat ons u terugbellen
          </a>
        </div>
      </section>
    </Layout>
  )
}
