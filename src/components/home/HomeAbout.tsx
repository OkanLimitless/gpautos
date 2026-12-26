import Image from 'next/image'
import { business } from '@/lib/site-data'

export default function HomeAbout() {
  return (
    <section id="over-ons" className="team" aria-labelledby="over-ons-title">
      <div className="team-photo">
        <Image
          src="/images/werkplaats/team.webp"
          alt="Joost en Oktay, de twee monteurs van GP Auto's in Lichtenvoorde"
          fill
          sizes="(min-width: 900px) 50vw, 100vw"
        />
      </div>
      <div className="team-text">
        <h2 id="over-ons-title">Wij zijn Joost en Oktay.</h2>
        <p>
          Samen zijn wij GP Auto&apos;s, een onafhankelijke garage aan de {business.address.streetAddress} in {business.address.locality}.
          Bij ons zit er geen balie of callcenter tussen u en de monteur. U belt met ons, en wij werken aan uw auto.
        </p>
        <p>
          We zoeken eerst de oorzaak en repareren dan pas. Alle merken zijn welkom. De meeste ervaring hebben we met Audi, Volkswagen, SEAT, Škoda en Cupra.
        </p>
      </div>
    </section>
  )
}
