import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from 'motion/react'
import { useRef } from 'react'

const COPIES = 4

/** Endless row of words that speeds up with the page's scroll speed and pauses under the mouse. */
export default function VelocityMarquee({ items, direction = 1, speed = 1.1, className = '' }) {
  const ref = useRef(null)
  const paused = useRef(false)
  const inView = useInView(ref)
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 300, damping: 60 })
  const base = useMotionValue(0)
  const x = useTransform(base, (v) => `${wrap(-100 / COPIES, 0, v)}%`)

  useAnimationFrame((_, delta) => {
    if (reduceMotion || !inView || paused.current) return
    const boost = 1 + Math.min(Math.abs(velocity.get()) / 350, 6)
    base.set(base.get() - direction * speed * boost * (Math.min(delta, 50) / 1000))
  })

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="overflow-hidden pb-[0.18em]"
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
    >
      <motion.div style={{ x }} className={`flex w-max ${className}`}>
        {Array.from({ length: COPIES }, (_, copy) => (
          <div key={copy} className="flex shrink-0">
            {items.map((item) => (
              <span key={item} className="whitespace-nowrap pr-10 sm:pr-14">
                {item}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
