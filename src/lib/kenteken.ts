/** Vehicle details from the RDW open data register (public, no key, no personal data). */
export type Vehicle = {
  name: string
  color: string
  year: string
  /** Calendar day as YYYY-MM-DD, empty when the RDW has no APK date. */
  apkExpires: string
}

export function cleanKenteken(value: string) {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, '')
}

/** 11LHZS becomes 11-LH-ZS and 00JTB5 becomes 00-JTB-5. Anything else is left as typed. */
export function formatKenteken(value: string) {
  const plate = cleanKenteken(value)
  if (plate.length !== 6) return value.toUpperCase()
  return (plate.match(/[A-Z]+|\d+/g) ?? [])
    .flatMap((part) => (part.length === 4 ? [part.slice(0, 2), part.slice(2)] : [part]))
    .join('-')
}

const KEEP_CAPS = new Set(['BMW', 'SEAT', 'MG', 'MINI', 'DS', 'BYD', 'KIA', 'CUPRA', 'GTI', 'TT', 'ID', 'II', 'III', 'IV', 'VI', 'CC', 'GT', 'RS', 'TDI', 'TSI', 'TFSI'])

function titleCase(value: string) {
  return value
    .toLowerCase()
    .replace(/[a-zà-ž]+/g, (word) =>
      KEEP_CAPS.has(word.toUpperCase()) || word.length === 1
        ? word.toUpperCase()
        : word[0].toUpperCase() + word.slice(1)
    )
}

const isoDay = (value?: string) =>
  value && /^\d{8}$/.test(value) ? `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6)}` : ''

/** Resolves to null when the RDW does not know the registration. Rejects when it cannot be reached. */
export async function lookupKenteken(kenteken: string): Promise<Vehicle | null> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 7000)
  try {
    const response = await fetch(
      `https://opendata.rdw.nl/resource/m9d7-ebf2.json?kenteken=${encodeURIComponent(cleanKenteken(kenteken))}` +
        '&$select=merk,handelsbenaming,eerste_kleur,datum_eerste_toelating,vervaldatum_apk',
      { signal: controller.signal, referrerPolicy: 'no-referrer' }
    )
    if (!response.ok) throw new Error('RDW unavailable')
    const [car] = await response.json()
    if (!car) return null
    const brand: string = car.merk ?? ''
    const model: string = car.handelsbenaming ?? ''
    const color: string = car.eerste_kleur ?? ''
    return {
      name: titleCase(model.startsWith(brand) ? model : `${brand} ${model}`).trim(),
      color: /^(N\.?v\.?t\.?|niet geregistreerd)$/i.test(color) ? '' : color.toLowerCase(),
      year: (car.datum_eerste_toelating ?? '').slice(0, 4),
      apkExpires: isoDay(car.vervaldatum_apk),
    }
  } finally {
    clearTimeout(timer)
  }
}

/** `today` is the current calendar day in the Netherlands, YYYY-MM-DD. */
export function apkStatus(expires: string, today: string): string {
  if (!expires) return 'De RDW heeft voor deze auto geen APK-datum.'
  const date = new Date(expires).toLocaleDateString('nl-NL', { dateStyle: 'long', timeZone: 'UTC' })
  if (expires < today) return `De APK is verlopen op ${date}.`
  const early = new Date(expires)
  const day = early.getUTCDate()
  early.setUTCMonth(early.getUTCMonth() - 2)
  if (early.getUTCDate() !== day) early.setUTCDate(0)
  return early.toISOString().slice(0, 10) <= today
    ? `De APK loopt tot ${date}. U kunt nu al laten keuren zonder dat de vervaldatum verschuift.`
    : `De APK loopt tot ${date}.`
}
