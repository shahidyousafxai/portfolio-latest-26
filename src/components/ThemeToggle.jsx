import { motion } from 'motion/react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../lib/useTheme'

/** Pill switch: sun on the left, moon on the right, a knob slides to the active side. */
export default function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
      className={`relative flex h-8 w-[3.75rem] shrink-0 items-center justify-between rounded-full border border-border bg-surface px-2 transition-colors hover:border-accent/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft ${className}`}
    >
      {/* Track icons (the knob covers the active one) */}
      <Sun size={13} className="text-text-muted" aria-hidden="true" />
      <Moon size={13} className="text-text-muted" aria-hidden="true" />

      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ x: isDark ? 28 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        className="absolute left-[3px] top-[3px] flex h-6 w-6 items-center justify-center rounded-full bg-accent text-on-accent shadow-md shadow-accent/30"
      >
        <motion.span
          key={theme}
          initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="flex"
        >
          {isDark ? <Moon size={13} /> : <Sun size={13} />}
        </motion.span>
      </motion.span>
    </button>
  )
}
