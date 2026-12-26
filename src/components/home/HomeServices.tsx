import Image from 'next/image'
import Link from 'next/link'
import { serviceVisuals } from '@/lib/landing-data'

const SERVICES = [
  { slug: 'onderhoud-service', title: 'Onderhoud', text: 'Volgens het fabrieksschema van uw model.' },
  { slug: 'apk-keuring', title: 'APK-keuring', text: 'Op afspraak, met duidelijke uitleg over de uitslag.' },
  { slug: 'diagnose-storing', title: 'Diagnose en storingen', text: 'Foutcodes uitlezen en de oorzaak vinden.' },
  { slug: 'remmen-wielophanging', title: 'Remmen en wielophanging', text: 'Remschijven, remblokken, schokdempers en veren.' },
  { slug: 'software-chiptuning', title: 'Coderen', text: 'Functies aanpassen met VCDS bij geschikte modellen van de Volkswagen-groep.' },
]

export default function HomeServices() {
  return (
    <section id="diensten" className="services" aria-labelledby="diensten-title">
      <div className="wrap">
        <h2 id="diensten-title">Wat we doen</h2>
      </div>
      <ul>
        {SERVICES.map(({ slug, title, text }, index) => (
          <li key={slug}>
            <Link href={`/diensten/${slug}`}>
              <Image
                src={serviceVisuals[slug].image}
                alt=""
                fill
                sizes={`(max-width: 767px) 100vw, ${index < 2 ? 58 : 34}vw`}
              />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
