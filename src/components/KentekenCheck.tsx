'use client'

import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import Link from 'next/link'
import { useServiceChoice } from './ServiceChoice'
import { appointmentHref, serviceTypes } from '@/lib/appointment'
import { apkStatus, cleanKenteken, formatKenteken, lookupKenteken, type Vehicle } from '@/lib/kenteken'

type State =
  | { step: 'idle' | 'loading' }
  | { step: 'invalid' | 'unknown' | 'offline' }
  | { step: 'found'; car: Vehicle; today: string }

const MESSAGES = {
  invalid: 'Vul een Nederlands kenteken van zes tekens in, bijvoorbeeld AB-12-CD.',
  unknown: 'De RDW kent dit kenteken niet. Klopt het? Dan kunt u gewoon een afspraak aanvragen.',
  offline: 'We kunnen de RDW nu niet bereiken. U kunt wel gewoon een afspraak aanvragen.',
}

export default function KentekenCheck() {
  const { setKenteken } = useServiceChoice()
  const [value, setValue] = useState('')
  const [state, setState] = useState<State>({ step: 'idle' })
  const request = useRef(0)

  async function submit(event: FormEvent) {
    event.preventDefault()
    const plate = cleanKenteken(value)
    if (plate.length !== 6) return setState({ step: 'invalid' })
    const current = ++request.current
    setValue(formatKenteken(value))
    setKenteken(formatKenteken(value))
    setState({ step: 'loading' })
    try {
      const car = await lookupKenteken(plate)
      if (current !== request.current) return
      const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Amsterdam' }).format(new Date())
      setState(car ? { step: 'found', car, today } : { step: 'unknown' })
    } catch {
      if (current === request.current) setState({ step: 'offline' })
    }
  }

  const apk = state.step === 'found' ? apkStatus(state.car.apkExpires, state.today) : null
  const canBook = state.step === 'unknown' || state.step === 'offline' || state.step === 'found'

  return (
    <div className="check">
      <form className="check-form" onSubmit={submit} noValidate>
        <label htmlFor="check-kenteken">Uw kenteken</label>
        <div className="check-row">
          <div className="plate">
            <span className="plate-eu" aria-hidden="true">NL</span>
            <input
              id="check-kenteken"
              name="check-kenteken"
              value={value}
              onChange={(event) => {
                request.current++
                setValue(event.target.value.toUpperCase())
                setState({ step: 'idle' })
              }}
              onBlur={() => setValue(formatKenteken(value))}
              placeholder="AB-12-CD"
              maxLength={10}
              autoCapitalize="characters"
              autoComplete="off"
              spellCheck={false}
              aria-invalid={state.step === 'invalid' || undefined}
              aria-describedby="check-result"
            />
          </div>
          <button type="submit" disabled={state.step === 'loading'}>
            {state.step === 'loading' ? 'Even kijken…' : 'Bekijk APK-datum'}
          </button>
        </div>
      </form>

      <div id="check-result" aria-live="polite">
        {state.step !== 'idle' && state.step !== 'loading' && (
          <div className="check-result">
            <div>
              {state.step === 'found' && apk ? (
                <>
                  <p className="check-car">{state.car.name || 'Uw auto'}</p>
                  <p>
                    {apk}
                    {state.car.year && ` Eerste toelating in ${state.car.year}${state.car.color ? `, kleur ${state.car.color}` : ''}.`}
                  </p>
                </>
              ) : (
                <p>{MESSAGES[state.step as keyof typeof MESSAGES]}</p>
              )}
            </div>
            {canBook && (
              <Link className="btn-primary" href={appointmentHref(serviceTypes['apk-keuring'])}>
                APK aanvragen
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
