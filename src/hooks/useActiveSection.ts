import { useEffect, useState } from 'react'
import { navItems, type SectionId } from '../data/portfolio'

export function useActiveSection(): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null)

  useEffect(() => {
    const ids = navItems.map((item) => item.id)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const visibleRatios = new Map<SectionId, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio)
          } else {
            visibleRatios.delete(id)
          }
        }

        if (window.scrollY < 160) {
          setActive(null)
          return
        }

        let bestId: SectionId | null = null
        let bestRatio = -1
        for (const [id, ratio] of visibleRatios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        }

        if (bestId) {
          setActive(bestId)
        }
      },
      {
        rootMargin: '-20% 0px -50% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    )

    elements.forEach((el) => observer.observe(el))

    const handleScrollTop = () => {
      if (window.scrollY < 140) {
        setActive(null)
      }
    }

    window.addEventListener('scroll', handleScrollTop, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScrollTop)
    }
  }, [])

  return active
}

