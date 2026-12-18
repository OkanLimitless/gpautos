'use client'

import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import Link from 'next/link'
import { useServiceChoice } from './ServiceChoice'
import { ArrowUpRight, Check } from './Icons'
import { business } from '@/lib/site-data'
import {
  appointmentHref, tomorrow, validateRequest, workTypes,
  type FieldErrors, type RequestFields,
} from '@/lib/appointment'

const EMPTY_FORM = {
  kenteken: '', phone: '', name: '', email: '', date: '', description: '',
}

interface AppointmentFormProps {
  variant: 'home' | 'embedded'
  formId: string | null
}

export default function AppointmentForm({ variant, formId }: AppointmentFormProps) {
  const callback = variant === 'home'
  const prefix = useId()
  const id = (field: string) => `${prefix}-${field}`
  const [form, setForm] = useState(EMPTY_FORM)
  const { workType, setWorkType, initial } = useServiceChoice()
  const [minDate, setMinDate] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const sending = useRef(false)
  const focusInvalid = useRef(false)
  const successHeading = useRef<HTMLHeadingElement>(null)
  const failure = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    setMinDate(tomorrow())
  }, [])

  useEffect(() => {
    if (submitted) successHeading.current?.focus()
    else if (error) failure.current?.focus()
    else if (focusInvalid.current) {
      focusInvalid.current = false
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    }
  }, [submitted, error, errors])

  function field(key: keyof typeof form) {
    return {
      id: id(key),
      name: key,
      value: form[key],
      'aria-invalid': errors[key] ? true : undefined,
      'aria-describedby': [errors[key] && id(key + '-error'), key === 'date' && id('date-help')]
        .filter(Boolean).join(' ') || undefined,
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = event.target.value
        if (errors[key]) {
          setErrors((current) => {
            const next = { ...current }
            delete next[key]
            return next
          })
        }
        setForm((current) => ({ ...current, [key]: key === 'kenteken' ? value.toUpperCase() : value }))
      },
    }
  }

  function warning(key: keyof RequestFields) {
    return errors[key] && <p className="field-error" id={id(key + '-error')}>{errors[key]}</p>
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    setError('')
    const fields = {
      kenteken: form.kenteken.trim(), phone: form.phone.trim(), name: form.name.trim(),
      email: form.email.trim(), date: form.date, description: form.description.trim(), workType,
    }
    const invalid = validateRequest(fields, callback)
    focusInvalid.current = Object.keys(invalid).length > 0
    setErrors(invalid)
    if (focusInvalid.current) {
      setMinDate(tomorrow())
      return
    }

    sending.current = true
    setLoading(true)
    const landingPage = window.location.pathname
    const source = landingPage === '/ads' ? 'ads-landing' : callback ? 'homepage-callback' : 'appointment-page'
    const params = new URLSearchParams(window.location.search)
    const marketing: Record<string, string> = {}
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid']) {
      const value = params.get(key)
      if (value) marketing[key.replace(/_(.)/g, (_, letter) => letter.toUpperCase())] = value
    }

    try {
      const response = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...fields, requestType: callback ? 'callback' : 'appointment',
          ...marketing, source, landingPage,
        }),
      })
      const data = await response.json().catch(() => null)
      if (!response.ok || data?.success !== true) {
        if (data?.errors) {
          focusInvalid.current = true
          setErrors(data.errors)
        } else setError(data?.error || 'Versturen is niet gelukt. Probeer het opnieuw of bel ons.')
        return
      }
      setSubmitted(true)
    } catch {
      setError('We konden de ontvangst niet controleren. Controleer uw verbinding of bel ons.')
      return
    } finally {
      sending.current = false
      setLoading(false)
    }

    const analytics = window as Window & {
      dataLayer?: Record<string, string>[]
      gtag_report_conversion?: () => void
    }
    analytics.dataLayer?.push({
      event: 'lead_submit',
      form: source === 'ads-landing' ? 'ads_landing' : callback ? 'homepage_callback' : 'appointment_page',
      source,
    })
    analytics.gtag_report_conversion?.()
  }

  if (submitted) {
    return (
      <div id={formId ?? undefined} className="form-success" role="status">
        <span className="success-check"><Check /></span>
        <h3 ref={successHeading} tabIndex={-1}>
          {callback ? 'We hebben uw terugbelverzoek ontvangen.' : 'We hebben uw aanvraag ontvangen.'}
        </h3>
        <p>
          {callback ? 'Wij bellen u terug om uw vraag te bespreken. Er is nog geen afspraak gemaakt.' :
            `Uw voorkeur is ${new Date(form.date).toLocaleDateString('nl-NL', {
              dateStyle: 'long', timeZone: 'Europe/Amsterdam',
            })}. Wij nemen contact met u op. Uw afspraak is pas definitief na onze bevestiging.`}
        </p>
        <button className="text-link" onClick={() => {
          setSubmitted(false)
          setForm(EMPTY_FORM)
          setWorkType(initial)
          requestAnimationFrame(() => document.getElementById(id('kenteken'))?.focus())
        }}>
          Nog een verzoek doen <ArrowUpRight />
        </button>
      </div>
    )
  }

  const nameField = (
    <div>
      <label htmlFor={id('name')}>Uw naam</label>
      <input {...field('name')} autoComplete="name" required={!callback} maxLength={100} />
      {warning('name')}
    </div>
  )
  const descriptionField = (
    <div>
      <label htmlFor={id('description')}>{callback ? 'Uw vraag of klacht' : 'Wat wilt u laten doen?'}</label>
      <textarea {...field('description')} rows={3} required={!callback} maxLength={3000}
        placeholder="Bijvoorbeeld een onderhoudsbeurt of een lampje op het dashboard" />
      {warning('description')}
    </div>
  )

  return (
    <form aria-label={callback ? 'Terugbelverzoek' : 'Afspraak aanvragen'} ref={formRef} id={formId ?? undefined} method="post" onSubmit={submit} noValidate
      className="appointment-form space-y-5" aria-busy={loading}>
      <div className="form-intro">
        <p>{callback ? 'Alleen uw kenteken en telefoonnummer zijn verplicht.' :
          'Vul alle velden in. Alleen de dienst is optioneel.'}</p>
        <Link className="underline underline-offset-4"
          href={callback ? appointmentHref(workType) : `/${workType ? '?dienst=' + workType : ''}#afspraak`}>
          {callback ? 'Afspraak aanvragen met voorkeursdatum' : 'Liever alleen teruggebeld worden?'}
        </Link>
      </div>
      <fieldset disabled={loading} className="space-y-5">
        <fieldset>
          <legend>Dienst <span>(optioneel)</span></legend>
          <div className="work-types">
            {workTypes.map((type) => (
              <button key={type} type="button" className="work-type"
                aria-pressed={workType === type}
                onClick={() => setWorkType(workType === type ? '' : type)}>
                {workType === type && <Check />}{type}
              </button>
            ))}
          </div>
          {warning('workType')}
        </fieldset>
        <div>
          <label htmlFor={id('kenteken')}>Kenteken</label>
          <div className="license-plate flex overflow-hidden border">
            <div aria-hidden="true" className="flex w-10 shrink-0 flex-col items-center justify-center bg-[#274c9a] text-white">
              <span className="text-[10px] text-[#ffe373]">✦</span>
              <span className="text-xs font-semibold">NL</span>
            </div>
            <input {...field('kenteken')} required maxLength={15} autoCapitalize="characters"
              autoComplete="off" spellCheck={false} placeholder="AB-12-CD" />
          </div>
          {warning('kenteken')}
        </div>
        <div className={callback ? '' : 'contact-fields'}>
          <div>
            <label htmlFor={id('phone')}>Telefoonnummer</label>
            <input {...field('phone')} type="tel" autoComplete="tel" required maxLength={30} placeholder="06 12345678" />
            {warning('phone')}
          </div>
          {!callback && nameField}
        </div>
        {callback ? (
          <details>
            <summary>Naam of toelichting toevoegen (optioneel)</summary>
            <div className="space-y-4 pt-3">{nameField}{descriptionField}</div>
          </details>
        ) : (
          <>
            <div>
              <label htmlFor={id('email')}>E-mailadres</label>
              <input {...field('email')} autoComplete="email" type="email" required maxLength={254} />
              {warning('email')}
            </div>
            <div>
              <label htmlFor={id('date')}>Voorkeursdatum</label>
              <input {...field('date')} type="date" required min={minDate} onFocus={() => setMinDate(tomorrow())} />
              {warning('date')}
              <p id={id('date-help')}>Kies een dag vanaf morgen. Uw afspraak is pas definitief als wij de datum en tijd bevestigen.</p>
            </div>
            {descriptionField}
          </>
        )}
      </fieldset>
      {Object.keys(errors).length > 0 && (
        <p role="alert" className="field-error">Controleer de gemarkeerde velden.</p>
      )}
      {error && (
        <div ref={failure} tabIndex={-1} role="alert" className="form-error">
          {error}{' '}<a className="underline" href={`tel:${business.phone}`}>Bel {business.phoneDisplay}</a>
        </div>
      )}
      <button className="btn-primary w-full justify-between" type="submit" disabled={loading}>
        {loading ? 'Bezig met versturen…' : callback ? 'Bel mij terug' : 'Afspraak aanvragen'}
        <ArrowUpRight />
      </button>
      <p className="text-center">
        Wij gebruiken uw gegevens om contact op te nemen.{' '}
        <a href="/privacyverklaring" className="underline underline-offset-2">Privacyverklaring</a>
      </p>
    </form>
  )
}
