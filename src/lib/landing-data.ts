export const serviceVisuals: Record<
  string,
  { image: string; alt: string; headline: string; detail: string }
> = {
  'onderhoud-service': {
    image: '/images/werkplaats/luchtfilter.webp',
    alt: 'Monteur plaatst een luchtfilter in de motorruimte van een Audi',
    headline: 'Goed onderhoud. Fijn blijven rijden.',
    detail:
      'Alle merken zijn welkom voor onderhoud volgens het fabrieksschema. Onze specialiteit is de Volkswagen-groep (VAG). Geef uw kenteken door, dan kijken we wat uw auto nodig heeft.',
  },
  'diagnose-storing': {
    image: '/images/werkplaats/motorruimte.webp',
    alt: 'Motorruimte van een Audi met geopende motorkap',
    headline: 'Een foutcode is pas het begin.',
    detail:
      'We onderzoeken storingen en zijn gespecialiseerd in de Volkswagen-groep (VAG). Rijdt u een ander merk? Geef uw kenteken en de klacht door, dan kijken we welke diagnose mogelijk is.',
  },
  'remmen-wielophanging': {
    image: '/images/werkplaats/hefbrug.webp',
    alt: 'Volkswagen Golf op de hefbrug in de werkplaats',
    headline: 'Vertrouwen. Bij elke bocht en remactie.',
    detail:
      'Trillingen, geluid of een minder strak stuurgevoel? We controleren remmen en onderstel en bespreken welke onderdelen aandacht nodig hebben.',
  },
  'software-chiptuning': {
    image: '/images/werkplaats/dashboard.webp',
    alt: 'Dashboard en middenconsole van een Audi',
    headline: 'Uw auto. Net iets meer van u.',
    detail:
      'Voor geschikte modellen van de Volkswagen-groep passen we met VCDS comfortfuncties aan. Wat mogelijk is, hangt af van de uitvoering en de aanwezige hardware.',
  },
}
