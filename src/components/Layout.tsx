import Link from 'next/link'
import type { ReactNode } from 'react'
import { BookingLink, ServiceChoice } from './ServiceChoice'
import Navigation from './Navigation'
import MobileStickyCTA from './MobileStickyCTA'
import BrandMark from './BrandMark'
import { business } from '@/lib/site-data'
import { cities, services, vagBrands } from '@/lib/seo-data'

export default function Layout({
  children,
  minimal = false,
  service = '',
}: {
  children: ReactNode
  minimal?: boolean
  service?: string
}) {
  return (
    <ServiceChoice key={service} initial={service}>
      <Navigation minimal={minimal} />
      <main id="hoofdinhoud" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <BrandMark />
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>
          <div className="footer-columns">
            <div>
              <p className="eyebrow">De werkplaats</p>
              <address>
                {business.address.streetAddress}
                <br />
                {business.address.postalCode} {business.address.locality}
              </address>
              <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
              <a href={business.whatsappUrl}>WhatsApp</a>
              <a href={`mailto:${business.email}`}>{business.email}</a>
              <span className="footer-note">
                Uitsluitend op afspraak
              </span>
            </div>
            <div>
              <p className="eyebrow">Diensten</p>
              {services.map((s) => (
                <Link href={`/diensten/${s.slug}`} key={s.slug}>
                  {s.name}
                </Link>
              ))}
            </div>
            <div>
              <p className="eyebrow">Uw merk</p>
              {vagBrands.map((b) => (
                <Link href={`/${b.slug}-specialist`} key={b.slug}>
                  {b.name} specialist
                </Link>
              ))}
              <BookingLink>Cupra: neem contact op</BookingLink>
            </div>
            <div>
              <p className="eyebrow">Handig om te weten</p>
              <BookingLink>Afspraak aanvragen</BookingLink>
              <Link href="/kennisbank">Kennisbank</Link>
              <Link href="/#faq">Veelgestelde vragen</Link>
              <a
                href={business.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Route naar GP Auto&apos;s
              </a>
              <Link href="/privacyverklaring">Privacyverklaring</Link>
            </div>
          </div>
          <div className="footer-region">
            <span>Voor de Achterhoek</span>
            {cities.map((c) => (
              <Link key={c.slug} href={`/regio/${c.slug}`}>
                {c.name}
              </Link>
            ))}
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} GP Auto&apos;s</p>
            <p>Onafhankelijke, RDW erkende garage</p>
            <a href="#hoofdinhoud">Terug naar boven</a>
          </div>
        </div>
      </footer>
      <MobileStickyCTA />
    </ServiceChoice>
  )
}
