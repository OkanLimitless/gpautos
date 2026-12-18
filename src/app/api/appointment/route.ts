import { createHash } from 'node:crypto'
import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { buildAppointmentEmail } from '@/lib/appointment-email'
import { validateRequest } from '@/lib/appointment'

// Coalesce concurrent submissions and brief retries on this server instance.
// Cache a digest only. A failed delivery can be retried immediately.
const deliveries = new Map<string, Promise<void>>()

async function deliver(message: ReturnType<typeof buildAppointmentEmail>) {
  const { EMAIL_USER, EMAIL_PASSWORD, EMAIL_RECIPIENT } = process.env
  if (!EMAIL_USER || !EMAIL_PASSWORD || !EMAIL_RECIPIENT) throw new Error('Mail configuration missing')
  const localPort = process.env.GP_LOCAL_SMTP_PORT
  if (localPort && process.env.VERCEL) throw new Error('Local SMTP is only available offline')
  const transport = localPort ? nodemailer.createTransport({
    host: '127.0.0.1', port: Number(localPort), secure: false, ignoreTLS: true,
  }) : nodemailer.createTransport({
    service: 'gmail',
    auth: { user: EMAIL_USER, pass: EMAIL_PASSWORD },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  })
  const result = await transport.sendMail({
    from: { name: "GP Auto's website", address: EMAIL_USER },
    to: EMAIL_RECIPIENT,
    ...message,
  })
  if (!result.accepted.length) throw new Error('Mail not accepted')
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const requestType = body?.requestType
  if (requestType !== 'callback' && requestType !== 'appointment') {
    return NextResponse.json({ error: 'Ongeldige aanvraag.' }, { status: 400 })
  }
  const callback = requestType === 'callback'
  const read = (key: string) => typeof body[key] === 'string' ? body[key].trim() : ''
  const fields = {
    kenteken: read('kenteken').toUpperCase(),
    phone: read('phone'),
    name: read('name'),
    email: callback ? '' : read('email'),
    date: callback ? '' : read('date'),
    description: read('description'),
    workType: read('workType'),
  }
  const errors = validateRequest(fields, callback)
  if (Object.keys(errors).length) {
    return NextResponse.json({ errors }, { status: 400 })
  }

  const key = createHash('sha256').update(JSON.stringify([requestType, fields])).digest('hex')
  try {
    let delivery = deliveries.get(key)
    if (!delivery) {
      const attribution = Object.fromEntries(
        ['source', 'landingPage', 'utmSource', 'utmMedium', 'utmCampaign', 'utmTerm', 'utmContent', 'gclid']
          .map((key) => [key, read(key)])
      )
      delivery = deliver(buildAppointmentEmail({ requestType, ...fields, attribution }))
      deliveries.set(key, delivery)
      delivery.then(
        () => setTimeout(() => deliveries.delete(key), 60000).unref(),
        () => deliveries.delete(key)
      )
    }
    await delivery
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json(
      { error: 'Versturen is niet gelukt. Probeer het opnieuw of bel ons.' },
      { status: 502 }
    )
  }
}
