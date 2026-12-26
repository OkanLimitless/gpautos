import Image from 'next/image'
import Link from 'next/link'
import { business } from '@/lib/site-data'

export default function HomeHero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-head">
          <h1 id="hero-title">Autogarage in Lichtenvoorde</h1>
          <div>
            <p>APK, onderhoud, diagnose en reparatie. Alle merken welkom. Specialist in de Volkswagen-groep.</p>
            <a href="#reviews">
              {business.googleRating.toFixed(1).replace('.', ',')} op Google uit {business.googleReviewCount} reviews
            </a>
          </div>
        </div>
        <div className="hero-cta">
          <Link href="/afspraak">Afspraak aanvragen</Link>
          <a href={`tel:${business.phone}`}>Bel 06 155 30 641</a>
        </div>
      </div>
      <div className="hero-photo">
        <Image
          src="/images/werkplaats/monteur.webp"
          alt="Monteur van GP Auto's werkt onder de motorkap van een Audi"
          fill
          priority
          sizes="(max-width: 639px) 480px, 100vw"
        />
      </div>
    </section>
  )
}
