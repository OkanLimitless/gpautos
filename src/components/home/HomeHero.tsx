import Image from 'next/image'
import { BookingLink } from '../ServiceChoice'
import { business } from '@/lib/site-data'

export default function HomeHero() {
  return (
    <section id="hero" className="lp-hero" aria-labelledby="hero-title">
      <div className="lp-hero-media" aria-hidden="true">
        <Image src="/images/werkplaats/monteur.webp" alt="" fill priority sizes="(min-width: 1024px) 72vw, (max-width: 639px) 150vw, 100vw" />
      </div>

      <div className="lp-wrap lp-hero-inner">
        <p className="lp-mono lp-hero-kicker">GP Auto&apos;s · Lichtenvoorde</p>

        <h1 id="hero-title" className="lp-hero-title">
          <span className="lp-line"><span>Autogarage</span></span>
          <span className="lp-line"><span>in Lichtenvoorde</span></span>
        </h1>

        <p className="lp-hero-sub">Onderhoud, diagnose en reparatie. Alle merken welkom. Specialist in de Volkswagen-groep.</p>

        <div className="lp-hero-actions">
          <BookingLink className="lp-btn lp-btn-primary">Afspraak aanvragen</BookingLink>
          <a href={`tel:${business.phone}`} className="lp-btn lp-btn-ghost">Bel 06 155 30 641</a>
          <a href={business.whatsappUrl} className="lp-btn lp-btn-ghost">WhatsApp</a>
        </div>

        <ul className="lp-mono lp-hero-facts">
          <li>RDW erkend bedrijf</li>
          <li>Uitsluitend op afspraak</li>
          <li>{business.address.streetAddress}, {business.address.locality}</li>
        </ul>
      </div>
    </section>
  )
}
