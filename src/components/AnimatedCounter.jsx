import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useEffect, useRef } from 'react'

/** Counts up once when scrolled into view. Writes to the DOM directly, so React doesn't re-render per frame. */
export default function AnimatedCounter({ value, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()
  const count = useMotionValue(0)
  const text = useTransform(count, (latest) => `${prefix}${Math.round(latest)}${suffix}`)

  useEffect(() => {
    if (!isInView) return
    if (reduceMotion) {
      count.set(value)
      return
    }
    const controls = animate(count, value, { duration: 1.2, ease: [0.16, 1, 0.3, 1] })
    return () => controls.stop()
  }, [isInView, reduceMotion, value, count])

  return (
    <motion.span ref={ref} className="tabular-nums">
      {text}
    </motion.span>
  )
}
