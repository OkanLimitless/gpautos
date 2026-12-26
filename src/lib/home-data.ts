import type { FaqItem } from './seo-data'
import { business } from './site-data'

/** "a, b en c" — Dutch enumeration. */
function dutchList(items: readonly string[]) {
  if (items.length < 2) return items.join('')
  return `${items.slice(0, -1).join(', ')} en ${items[items.length - 1]}`
}

const BRANDS = dutchList(business.brandsServiced)

const REGIONS: readonly string[] = [
  'Oost Gelre',
  'Achterhoek',
  business.address.locality,
]
const NEARBY = dutchList(
  business.areaServed.filter((place) => !REGIONS.includes(place))
)

/**
 * Home FAQ copy. Every answer is grounded in verified business facts — no prices,
 * doorlooptijden of garanties. Exported so the page can build
 * FAQPage JSON-LD from exactly the same strings the visitor reads.
 */
export const featuredFaqs: FaqItem[] = [
  {
    question: 'Welke merken onderhouden jullie?',
    answer: `Alle merken zijn welkom. Wij zijn gespecialiseerd in de Volkswagen-groep (VAG), waaronder ${BRANDS}.`,
  },
  {
    question: 'Wat houdt coderen precies in?',
    answer:
      'Met VCDS/VAG-COM passen wij instellingen in de regelapparatuur aan of activeren wij comfortfuncties. Het gaat alleen om functies die technisch bij uw uitvoering passen; wij doen geen vermogenssoftware of tuning.',
  },
  {
    question: 'Doen jullie ook APK?',
    answer:
      'Ja, voor alle merken en op afspraak. U kunt de APK combineren met onderhoud. Geef uw kenteken door, dan plannen we samen een moment.',
  },
  {
    question: 'Wat zijn jullie openingstijden?',
    answer:
      'Wij hebben geen vaste openingstijden, omdat we op afspraak werken. Bel, app of vul het formulier in, dan zoeken we samen een moment dat u uitkomt. Zo is er tijd voor u en uw auto als u komt.',
  },
  {
    question: 'Hoe maak ik een afspraak?',
    answer: `Bel ${business.phoneDisplay}, stuur een WhatsApp-bericht of vraag online een afspraak aan met een voorkeursdatum. Die datum staat pas vast na onze bevestiging. Wilt u eerst overleggen? Voor een terugbelverzoek zijn uw kenteken en telefoonnummer voldoende. Wij bellen u dezelfde dag terug.`,
  },
]

export const homeFaqs: FaqItem[] = [
  ...featuredFaqs,
  {
    question: "Wat voor autogarage is GP Auto's in Lichtenvoorde?",
    answer:
      "GP Auto's is een lokale autogarage in Lichtenvoorde voor onderhoud, reparatie, storingsdiagnose, remmen en wielophanging. De werkplaats heeft extra ervaring met Audi, Volkswagen, SEAT, Škoda en Cupra.",
  },
  {
    question: "Waar zit GP Auto's?",
    answer: `Onze werkplaats staat aan de ${business.address.streetAddress} in ${business.address.locality}, midden in de Achterhoek. Klanten komen daarnaast uit ${NEARBY}.`,
  },
  {
    question: 'Ik rijd een ander merk. Kan ik bij jullie terecht?',
    answer:
      'Ja, neem gerust contact op met uw kenteken en uw vraag. Welke werkzaamheden mogelijk zijn, hangt af van het model en de uitvoering.',
  },
  {
    question: 'Er brandt een storingslampje. Wat doen jullie dan?',
    answer:
      'Wij lezen de auto uit en kijken naast de foutcodes ook naar de meetwaarden. Een foutcode is een aanwijzing, geen conclusie: eerst stellen wij de oorzaak vast, daarna pas vervangen wij onderdelen.',
  },
  {
    question:
      'Kan mijn auto hier onderhouden worden volgens het fabrieksschema?',
    answer:
      'Ja. Wij voeren het onderhoud uit dat bij uw model, bouwjaar en kilometerstand hoort. Onderhoud buiten de dealer is in Nederland bij een erkend bedrijf mogelijk; heeft u een specifieke situatie of lopende regeling, leg die dan even aan ons voor.',
  },
]
