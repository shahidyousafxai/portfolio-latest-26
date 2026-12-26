import { motion, useInView, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import AnimatedCounter from '../components/AnimatedCounter'
import SectionHeading from '../components/SectionHeading'
import { experience } from '../data/experience'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function parseMonth(ym) {
  const [y, m] = ym.split('-').map(Number)
  return { y, m }
}

function formatMonth(ym) {
  const { y, m } = parseMonth(ym)
  return `${MONTHS[m - 1]} ${y}`
}

/** Counts both the start and end month, matching how resumes usually state tenure. */
function tenure(start, end) {
  const s = parseMonth(start)
  const now = new Date()
  const e = end ? parseMonth(end) : { y: now.getFullYear(), m: now.getMonth() + 1 }
  const months = Math.max(1, (e.y - s.y) * 12 + (e.m - s.m) + 1)
  const yrs = Math.floor(months / 12)
  const mos = months % 12
  return [yrs && `${yrs} yr${yrs > 1 ? 's' : ''}`, mos && `${mos} mo${mos > 1 ? 's' : ''}`].filter(Boolean).join(' ')
}

/** Achievement that brightens while it is in the reading zone in the middle of the screen. */
function Highlight({ icon: Icon, title, text }) {
  const ref = useRef(null)
  const focused = useInView(ref, { margin: '-28% 0px -32% 0px' })
  const reduceMotion = useReducedMotion()
  const lit = focused || reduceMotion

  return (
    <li
      ref={ref}
      className={`grid gap-x-5 gap-y-2 border-t border-border py-6 transition-opacity duration-500 sm:grid-cols-[2.75rem_1fr] ${lit ? 'opacity-100' : 'opacity-55'}`}
    >
      <motion.span
        initial={false}
        animate={{ scale: lit ? 1 : 0.86, rotate: lit ? 0 : -8 }}
        transition={{ type: 'spring', duration: 0.5, bounce: 0.3 }}
        className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-500 ${lit ? 'bg-accent-soft text-bg' : 'bg-accent-bg text-accent-soft'}`}
      >
        <Icon size={20} />
      </motion.span>
      <div>
        <h4 className="text-xl font-semibold tracking-tight text-heading">{title}</h4>
        <p className="mt-1.5 max-w-prose leading-relaxed text-text">{text}</p>
      </div>
    </li>
  )
}

/** The old title is struck out, then the new one springs in. */
function Promotion({ from, to }) {
  return (
    <motion.p
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 1 }}
      className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2"
    >
      <span className="sr-only">
        Promoted from {from} to {to}
      </span>
      <span aria-hidden="true" className="relative text-text-muted">
        {from}
        <motion.span
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { delay: 0.4, duration: 0.45, ease: [0.65, 0, 0.35, 1] } } }}
          className="absolute inset-x-0 top-1/2 h-0.5 origin-left bg-accent-soft"
        />
      </span>
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { opacity: 0, scale: 0.8, y: 8 },
          show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', delay: 0.8, duration: 0.6, bounce: 0.4 } },
        }}
        className="rounded-full bg-accent-soft px-3.5 py-1 text-sm font-semibold text-bg"
      >
        Promoted to {to}
      </motion.span>
    </motion.p>
  )
}

function Job({ job }) {
  const current = job.end === null

  return (
    <article className="relative grid gap-6 pl-8 lg:grid-cols-[17rem_1fr] lg:gap-20 lg:pl-0">
      {/* Timeline node */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-2 flex h-5 w-5 -translate-x-1/2 items-center justify-center lg:left-[19.5rem]"
      >
        {current && <span className="absolute h-full w-full rounded-full bg-accent-soft/40 motion-safe:animate-ping" />}
        <span
          className={`relative h-3.5 w-3.5 rounded-full border-2 ${current ? 'border-accent-soft bg-accent-soft' : 'border-accent bg-bg'}`}
        />
      </span>

      {/* Stays in view while the achievements scroll past */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h3 className="text-2xl font-semibold tracking-tight text-heading sm:text-3xl">{job.company}</h3>
        <p className="mt-2 text-text">
          {formatMonth(job.start)} to {current ? 'now' : formatMonth(job.end)}
        </p>
        <p className="mt-0.5 text-sm text-text-muted">
          {[tenure(job.start, job.end), job.location].filter(Boolean).join(', ')}
        </p>
      </div>

      <div className="min-w-0">
        <p className="text-2xl font-semibold leading-snug tracking-tight text-accent-soft sm:text-3xl">{job.role}</p>
        {job.promotion && <Promotion from={job.promotion[0]} to={job.promotion[1]} />}

        {job.metrics && (
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {job.metrics.map((m) => (
              <div key={m.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-sm text-text-muted">{m.label}</dt>
                <dd className="text-5xl font-semibold tracking-tight text-heading">
                  <AnimatedCounter value={parseInt(m.value, 10)} suffix={m.value.replace(/^\d+/, '')} />
                </dd>
              </div>
            ))}
          </dl>
        )}

        <ul className="mt-10">
          {job.highlights.map((h) => (
            <Highlight key={h.title} {...h} />
          ))}
        </ul>

        <p className="border-t border-border pt-5 text-sm leading-relaxed text-text-muted">{job.tech.join(', ')}</p>
      </div>
    </article>
  )
}

export default function Experience() {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 75%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading title="Where I've worked" />

      <div ref={timelineRef} className="relative">
        {/* Timeline track + scroll-linked fill */}
        <div aria-hidden="true" className="absolute bottom-0 left-0 top-2 w-px bg-border lg:left-[19.5rem]">
          <motion.div
            style={{ scaleY: fill }}
            className="h-full w-full origin-top bg-gradient-to-b from-accent-soft via-accent to-accent/20"
          />
        </div>

        <div className="space-y-28">
          {experience.map((job) => (
            <Job key={`${job.company}-${job.role}`} job={job} />
          ))}
        </div>
      </div>
    </section>
  )
}
