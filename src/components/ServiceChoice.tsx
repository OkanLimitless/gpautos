'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { appointmentHref, workTypes } from '@/lib/appointment'

type Choice = {
  workType: string
  setWorkType: (value: string) => void
  initial: string
  kenteken: string
  setKenteken: (value: string) => void
}

const ServiceContext = createContext<Choice | null>(null)

const STORAGE_KEY = 'gp-kenteken'

// Only the service travels in a URL. The registration stays in this browser tab.
export function ServiceChoice({ initial, children }: { initial: string; children: ReactNode }) {
  const [workType, setWorkType] = useState(initial)
  const [kenteken, setPlate] = useState('')
  useEffect(() => {
    try {
      setPlate(sessionStorage.getItem(STORAGE_KEY) ?? '')
    } catch {}
  }, [])
  function setKenteken(value: string) {
    setPlate(value)
    try {
      sessionStorage.setItem(STORAGE_KEY, value)
    } catch {}
  }
  useEffect(() => {
    const selected = new URLSearchParams(window.location.search).get('dienst')
    if (!initial && selected && workTypes.includes(selected)) setWorkType(selected)
  }, [initial])

  return (
    <ServiceContext.Provider value={{ workType, setWorkType, initial, kenteken, setKenteken }}>
      <div className="site-shell">{children}</div>
    </ServiceContext.Provider>
  )
}

export function useServiceChoice() {
  const choice = useContext(ServiceContext)
  if (!choice) throw new Error('ServiceChoice provider missing')
  return choice
}

export function BookingLink({ className, children }: { className?: string; children: ReactNode }) {
  const { workType } = useServiceChoice()
  const pathname = usePathname()
  const href = pathname === '/afspraak' ? '#afspraak-uitgebreid' : appointmentHref(workType)
  return <Link className={className} href={href}>{children}</Link>
}
