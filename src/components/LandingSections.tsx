import type { ReactNode } from 'react'
import Image from 'next/image'
import { BookingLink } from './ServiceChoice'
import Link from 'next/link'
import { Check, Phone } from './Icons'
import { business } from '@/lib/site-data'
import { serviceVisuals } from '@/lib/landing-data'
import type { Service } from '@/lib/seo-data'

export function PageHero({
  title,
  description,
  image,
  imageAlt,
  breadcrumb,
}: {
  title: ReactNode
  description: string
  image: string
  imageAlt: string
  breadcrumb: string
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Broodkruimel">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{breadcrumb}</span>
        </nav>
        <div className="page-hero-grid">
          <div>
            <h1>{title}</h1>
            <p className="section-lead">{description}</p>
            <div className="hero-actions">
              <BookingLink className="btn-primary">
                Afspraak aanvragen
              </BookingLink>
              <a href={`tel:${business.phone}`} className="btn-secondary">
                <Phone />
                Bel direct
              </a>
            </div>
          </div>
          <div className="page-hero-photo">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1320px) 575px, (min-width: 640px) 48vw, 100vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>
          <Check />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function ServiceCards({ items }: { items: Service[] }) {
  return (
    <div
      className={`related-services ${items.length === 4 ? 'related-services-four' : ''}`}
    >
      {items.map((s) => (
        <Link
          className="related-card"
          href={`/diensten/${s.slug}`}
          key={s.slug}
        >
          <div className="related-photo">
            <Image
              src={serviceVisuals[s.slug].image}
              alt={serviceVisuals[s.slug].alt}
              fill
              sizes={items.length === 4
                ? '(min-width: 1320px) 606px, (min-width: 640px) 48vw, 100vw'
                : '(min-width: 1320px) 396px, (min-width: 640px) 33vw, 100vw'}
            />
          </div>
          <h3>
            {s.name}
           
          </h3>
          <p>{s.shortDescription}</p>
        </Link>
      ))}
    </div>
  )
}
