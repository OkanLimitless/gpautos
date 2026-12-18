export const serviceTypes: Record<string, string> = {
  'onderhoud-service': 'Onderhoud',
  'diagnose-storing': 'Diagnose',
  'remmen-wielophanging': 'Remmen',
  'software-chiptuning': 'Coderen',
}

export const workTypes = Object.values(serviceTypes)

export function appointmentHref(service = '') {
  return workTypes.includes(service) ? `/afspraak?dienst=${service}` : '/afspraak'
}

// Compare calendar days in the workshop's timezone, even across DST changes.
export function tomorrow(now = new Date()) {
  const today = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Amsterdam',
  }).format(now)
  const day = new Date(today)
  day.setUTCDate(day.getUTCDate() + 1)
  return day.toISOString().slice(0, 10)
}

export type RequestFields = {
  kenteken: string
  phone: string
  name: string
  email: string
  date: string
  description: string
  workType: string
}
export type FieldErrors = Partial<Record<keyof RequestFields, string>>

export function validateRequest(fields: RequestFields, callback: boolean) {
  const errors: FieldErrors = {}
  const { kenteken, phone, name, email, date, description, workType } = fields
  if (workType && !workTypes.includes(workType)) errors.workType = 'Kies een van de genoemde diensten.'
  // Allow foreign registrations and common phone number separators.
  if (!/^[A-Z0-9ÄÖÜ -]{2,15}$/i.test(kenteken) || kenteken.replace(/[ -]/g, '').length < 2) {
    errors.kenteken = 'Vul uw kenteken in, bijvoorbeeld AB-12-CD.'
  }
  if (phone.length > 30 || !/^\+?\d{7,16}$/.test(phone.replace(/[ ().-]/g, ''))) {
    errors.phone = 'Vul een telefoonnummer in met minimaal 7 cijfers.'
  }
  if ((!callback && !name) || name.length > 100) errors.name = 'Vul uw naam in (maximaal 100 tekens).'
  if (!callback) {
    if (email.length > 254 || !/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(email)) {
      errors.email = 'Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl.'
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < tomorrow() ||
        !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
      errors.date = 'Kies een geldige voorkeursdatum vanaf morgen.'
    }
  }
  if ((!callback && !description) || description.length > 3000) {
    errors.description = 'Beschrijf kort wat u wilt laten doen (maximaal 3000 tekens).'
  }
  return errors
}
