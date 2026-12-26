import { useEffect, useState } from 'react'

/** Returns the href ("#skills") of the section crossing the middle of the screen, or null. */
export function useActiveSection(hrefs) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const visible = new Set()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(`#${e.target.id}`)
          else visible.delete(`#${e.target.id}`)
        }
        setActive(hrefs.find((h) => visible.has(h)) ?? null)
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    hrefs.forEach((h) => {
      const el = document.querySelector(h)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [hrefs])

  return active
}
