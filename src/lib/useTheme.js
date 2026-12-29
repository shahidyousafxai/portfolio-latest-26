import { useCallback, useState } from 'react'
import { flushSync } from 'react-dom'

const STORAGE_KEY = 'theme'
const META_COLORS = { dark: '#12100f', light: '#fdf8f5' }

function setDom(theme) {
  document.documentElement.dataset.theme = theme
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.content = META_COLORS[theme]
}

/**
 * Switches theme. Where the View Transitions API exists, the browser snapshots
 * the page and animates old -> new snapshot on the GPU (a circle growing from
 * `origin`), so nothing on the page has to re-animate its own colours. That is
 * what keeps it smooth: transitioning colours on every element froze the page.
 * Elsewhere, or with reduced motion, it switches instantly.
 */
function switchTheme(next, update, origin) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduceMotion) {
    update()
    return
  }

  const transition = document.startViewTransition(() => flushSync(update))
  if (!origin) return

  const { x, y } = origin
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
    .catch(() => {})
}

/**
 * Current theme ('dark' | 'light') plus a toggle. index.html sets the initial
 * value before paint (light unless the visitor chose dark before); this hook
 * keeps React, localStorage and the <html> attribute in sync.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')

  /** Pass the click event so the reveal grows from the switch. */
  const toggle = useCallback((event) => {
    const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
    const next = current === 'dark' ? 'light' : 'dark'

    let origin
    const el = event?.currentTarget
    if (el?.getBoundingClientRect) {
      const r = el.getBoundingClientRect()
      origin = { x: r.left + r.width / 2, y: r.top + r.height / 2 }
    }

    switchTheme(
      next,
      () => {
        setDom(next)
        setTheme(next)
      },
      origin,
    )

    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage unavailable (private mode): the choice lasts for this visit only.
    }
  }, [])

  return { theme, toggle }
}
