'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { business } from '@/lib/site-data'
import { ArrowUpRight, Phone } from './Icons'

export default function MobileStickyCTA() {
  const path = usePathname()
  const [hidden, setHidden] = useState(path === '/')

  // Keep fixed controls clear of the hero and all forms.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setHidden(false)
      return
    }
    const targets = ['hero', 'contact', 'afspraak']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))
    const visible = new Set<Element>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target)
          else visible.delete(entry.target)
        }
        setHidden(visible.size > 0)
      },
      { threshold: 0 }
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [path])

  if (path === '/afspraak' || hidden) return null
  return (
    <div className="mobile-cta">
      <a href={`tel:${business.phone}`}>
        <Phone /> Bel direct
      </a>
      <a href={business.whatsappUrl}>WhatsApp <ArrowUpRight /></a>
    </div>
  )
}
