import { motion, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useRef } from 'react'

/** The guide's face. It blinks, looks towards the pointer, and its antenna pulses while `busy`. */
export default function Robot({ size = 28, busy = false }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const x = useSpring(0, { stiffness: 200, damping: 20 })
  const y = useSpring(0, { stiffness: 200, damping: 20 })

  useEffect(() => {
    if (reduceMotion) return
    const look = (e) => {
      if (e.pointerType !== 'mouse') return
      const box = ref.current.getBoundingClientRect()
      const dx = e.clientX - (box.left + box.width / 2)
      const dy = e.clientY - (box.top + box.height / 2)
      const far = Math.max(60, Math.hypot(dx, dy))
      x.set((dx / far) * 2.4)
      y.set((dy / far) * 1.8)
    }
    window.addEventListener('pointermove', look, { passive: true })
    return () => window.removeEventListener('pointermove', look)
  }, [reduceMotion, x, y])

  return (
    <svg ref={ref} width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 10V6" className="stroke-heading" strokeWidth="2" strokeLinecap="round" />
      <motion.circle
        cx="20"
        cy="4.5"
        r="2.5"
        className="fill-accent"
        animate={busy && !reduceMotion ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={busy ? { duration: 0.7, repeat: Infinity } : { duration: 0.2 }}
      />
      <rect x="1.5" y="18" width="5" height="10" rx="2.5" className="fill-heading" />
      <rect x="33.5" y="18" width="5" height="10" rx="2.5" className="fill-heading" />
      <rect x="5" y="10" width="30" height="26" rx="9" className="fill-accent" />
      <rect x="9" y="15" width="22" height="15" rx="6.5" fill="#202020" />
      <motion.g style={{ x, y }}>
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          animate={reduceMotion ? undefined : { scaleY: [1, 1, 0.1, 1] }}
          transition={{ duration: 4, times: [0, 0.94, 0.97, 1], repeat: Infinity }}
        >
          <circle cx="15.5" cy="21.5" r="2.3" fill="#fff" />
          <circle cx="24.5" cy="21.5" r="2.3" fill="#fff" />
        </motion.g>
      </motion.g>
      <path d="M17.5 26.2q2.5 1.8 5 0" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}
