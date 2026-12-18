'use client'

import { useEffect } from 'react'

/** Adds `.lp-in` to every `.lp-rv` element as it scrolls into view. Styles live in landing.css. */
export default function RevealObserver() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.lp-rv'))
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('lp-in')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }
    )
    items.forEach((el) => {
      if (el.getBoundingClientRect().top >= window.innerHeight) el.classList.add('lp-waiting')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return null
}
