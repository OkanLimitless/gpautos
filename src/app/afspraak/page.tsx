import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Layout from '@/components/Layout'
import AppointmentForm from '@/components/AppointmentForm'
import { Phone } from '@/components/Icons'
import { business } from '@/lib/site-data'

const title = "Afspraak aanvragen | GP Auto's Lichtenvoorde"
const description = "Vraag onderhoud, diagnose of reparatie aan bij GP Auto's in Lichtenvoorde. Geef uw kenteken en voorkeursdatum door of neem contact op via telefoon of WhatsApp."

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: '/afspraak',
    locale: 'nl_NL',
    type: 'website',
    images: ['/og-image.png'],
  },
  alternates: { canonical: '/afspraak' },
}

export default function AppointmentPage() {
  return (
    <Layout>
      <section className="booking-section">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Broodkruimel">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Afspraak aanvragen</span>
          </nav>
          <div className="booking-grid">
            <div className="booking-copy">
              <p className="eyebrow section-label">GP Auto&apos;s · Lichtenvoorde</p>
              <h1>Afspraak aanvragen</h1>
              <p className="section-lead">
                Wij nemen contact met u op om het werk en de datum te bespreken. Uw afspraak staat pas vast na onze bevestiging.
              </p>
              <div className="booking-image">
                <Image
                  src="/images/werkplaats/team.webp"
                  alt="Het team van GP Auto's in Lichtenvoorde"
                  fill
                  sizes="(min-width: 1320px) 490px, (min-width: 961px) 40vw, 1px"
                />
              </div>
              <div className="booking-actions">
                <a href={`tel:${business.phone}`} className="contact-phone">
                  <Phone />
                  06 155 30 641
                </a>
                <a className="text-link" href={business.whatsappUrl}>WhatsApp</a>
              </div>
            </div>
            <div className="booking-card">
              <h2>Uw aanvraag</h2>
              <AppointmentForm
                variant="embedded"
                formId="afspraak-uitgebreid"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
