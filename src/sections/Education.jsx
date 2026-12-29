import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef } from 'react'
import SectionHeading from '../components/SectionHeading'
import { certifications, degree, milestones } from '../data/education'

function Milestone({ milestone, index, progress }) {
  const { icon: Icon, date, title, note } = milestone
  // Each stop fills just as the line reaches it.
  const at = index / (milestones.length - 1)
  const fill = useTransform(progress, [Math.max(0, at - 0.08), Math.max(0.02, at)], [0, 1])

  return (
    <li className="relative flex gap-5 md:flex-col md:gap-5">
      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-bg text-accent-soft">
        <Icon size={20} />
        <motion.span
          aria-hidden="true"
          style={{ opacity: fill, scale: fill }}
          className="absolute -inset-px flex items-center justify-center rounded-full bg-accent text-on-accent"
        >
          <Icon size={20} />
        </motion.span>
      </span>
      <div>
        <p className="text-sm text-accent-soft">{date}</p>
        <p className="mt-1 text-sm font-semibold leading-snug text-heading">{title}</p>
        <p className="mt-1 text-sm text-text-muted">{note}</p>
      </div>
    </li>
  )
}

/** Learning path drawn by scrolling: vertical on phones, horizontal from md up. */
function LearningPath() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  const progress = useTransform(smooth, (v) => (reduceMotion ? 1 : v))

  return (
    <div ref={ref} className="relative mt-14">
      <div aria-hidden="true" className="absolute bottom-16 left-6 top-6 w-0.5 -translate-x-1/2 bg-border md:hidden">
        <motion.div style={{ scaleY: progress }} className="h-full origin-top bg-accent-soft" />
      </div>
      {/* Ends at the last stop's circle: the start of the fourth of four columns. */}
      <div aria-hidden="true" className="absolute left-6 right-[calc(25%-2.25rem)] top-6 hidden h-0.5 -translate-y-1/2 bg-border md:block">
        <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-accent-soft" />
      </div>
      <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
        {milestones.map((m, i) => (
          <Milestone key={m.title} milestone={m} index={i} progress={progress} />
        ))}
      </ol>
    </div>
  )
}

/** Certificates start as one stacked deck and deal out into a row. */
function Certificates() {
  const wide = window.matchMedia('(min-width: 768px)').matches
  const middle = (certifications.length - 1) / 2

  return (
    <motion.ul
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.45 }}
      className="mt-24 grid gap-5 md:grid-cols-3"
    >
      {certifications.map(({ icon: Icon, name, issuer, kind }, i) => (
        <motion.li
          key={name}
          variants={{
            hidden: { opacity: 0, x: wide ? `${(middle - i) * 104}%` : 0, y: wide ? 24 : 40, rotate: (i - middle) * 7 },
            show: {
              opacity: 1,
              x: '0%',
              y: 0,
              rotate: 0,
              transition: {
                type: 'spring',
                duration: 1,
                bounce: 0.25,
                delay: 0.25 + i * 0.07,
                opacity: { duration: 0.25 },
              },
            },
          }}
          whileHover={{ y: -8, rotate: -1.5, transition: { type: 'spring', duration: 0.4, bounce: 0.35 } }}
          className="flex min-h-52 flex-col rounded-3xl border border-border bg-surface p-6 shadow-[0_20px_50px_-28px_rgba(0,0,0,0.6)]"
        >
          <div className="flex items-center justify-between text-accent-soft">
            <Icon size={26} />
            <span className="text-sm">{kind}</span>
          </div>
          <h3 className="mt-auto pt-8 text-sm font-semibold leading-snug tracking-tight text-heading">{name}</h3>
          <p className="mt-1.5 text-sm text-text-muted">{issuer}</p>
        </motion.li>
      ))}
    </motion.ul>
  )
}

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading title={degree.short}>
        {degree.institution}, {degree.location}. {degree.start} to {degree.end}.
      </SectionHeading>
      <LearningPath />
      <Certificates />
    </section>
  )
}
