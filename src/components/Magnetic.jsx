import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

/** Pulls its child a few pixels toward the mouse. Touch and reduced motion are left alone. */
export default function Magnetic({ children, strength = 0.22 }) {
  const reduceMotion = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 })

  function handleMove(e) {
    if (reduceMotion || e.pointerType !== 'mouse') return
    // currentTarget doesn't move (only the inner span does), so this can't feed back.
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * strength)
    y.set((e.clientY - r.top - r.height / 2) * strength)
  }

  function reset() {
    x.set(0)
    y.set(0)
  }

  return (
    <span className="inline-block" onPointerMove={handleMove} onPointerLeave={reset}>
      <motion.span style={{ x, y }} className="inline-block">
        {children}
      </motion.span>
    </span>
  )
}
