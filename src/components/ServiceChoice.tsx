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
}

const ServiceContext = createContext<Choice | null>(null)

// Keep the editable choice local to this page. Only the service travels in a URL.
export function ServiceChoice({ initial, children }: { initial: string; children: ReactNode }) {
  const [workType, setWorkType] = useState(initial)
  useEffect(() => {
    const selected = new URLSearchParams(window.location.search).get('dienst')
    if (!initial && selected && workTypes.includes(selected)) setWorkType(selected)
  }, [initial])

  return (
    <ServiceContext.Provider value={{ workType, setWorkType, initial }}>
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
