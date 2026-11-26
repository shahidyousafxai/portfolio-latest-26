import { motion } from 'framer-motion'
import { fadeUp } from '../lib/animations'

/** Card with a soft green glow that follows the cursor. Animates in with the parent's stagger. */
export default function SpotlightCard({ as = 'div', className = '', children }) {
  const Component = as === 'article' ? motion.article : motion.div

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`)
  }

  return (
    <Component
      variants={fadeUp}
      onMouseMove={handleMove}
      className={`group relative overflow-hidden rounded-2xl border border-border bg-surface/80 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-accent/40 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(380px circle at var(--x, 50%) var(--y, 50%), rgba(52, 211, 153, 0.13), transparent 45%)',
        }}
      />
      <div className="relative h-full">{children}</div>
    </Component>
  )
}
