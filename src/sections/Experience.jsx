import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, Clock, MapPin } from 'lucide-react'
import { useRef } from 'react'
import SectionHeading from '../components/SectionHeading'
import { experience } from '../data/experience'
import { fadeUp, stagger } from '../lib/animations'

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

function JobCard({ job }) {
  const current = job.end === null

  return (
    <motion.article
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className="relative grid gap-6 pl-10 lg:grid-cols-[14rem_1fr] lg:gap-10 lg:pl-0"
    >
      {/* Timeline node */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-1 flex h-[1.4rem] w-[1.4rem] -translate-x-1/2 items-center justify-center lg:left-[15.25rem]"
      >
        {current && <span className="absolute h-full w-full animate-ping rounded-full bg-accent-soft/40" />}
        <span
          className={`relative h-3.5 w-3.5 rounded-full border-2 ${current ? 'border-accent-soft bg-accent-soft' : 'border-accent bg-bg'}`}
        />
      </span>

      {/* Meta column */}
      <motion.div variants={fadeUp} className="lg:pt-0.5 lg:text-right">
        <p className="font-mono text-sm text-accent-soft">
          {formatMonth(job.start)} — {current ? 'Present' : formatMonth(job.end)}
        </p>
        <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-text-muted lg:justify-end">
          <Clock size={14} /> {tenure(job.start, job.end)}
        </p>
        {job.location && (
          <p className="mt-1 flex items-center gap-1.5 text-sm text-text-muted lg:justify-end">
            <MapPin size={14} /> {job.location}
          </p>
        )}
        {current && (
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent-bg px-2.5 py-0.5 text-xs font-medium text-accent-soft">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-soft" />
            Current role
          </span>
        )}
      </motion.div>

      {/* Card */}
      <motion.div
        variants={fadeUp}
        className="group rounded-2xl border border-border bg-surface/80 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-accent/40 sm:p-8 lg:ml-6"
      >
        <header className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent-bg font-mono text-sm font-bold text-accent-soft transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            {job.initials}
          </span>
          <div className="min-w-0">
            <h3 className="text-xl font-semibold text-heading">{job.role}</h3>
            <p className="mt-0.5 text-text-muted">{job.company}</p>
          </div>
        </header>

        {job.promotion && (
          <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
            <span className="font-mono text-xs uppercase tracking-widest text-text-muted">Promoted</span>
            <span className="rounded-md border border-border px-2 py-0.5 text-text-muted">{job.promotion[0]}</span>
            <ArrowRight size={14} className="text-accent-soft" aria-label="to" />
            <span className="rounded-md border border-accent/40 bg-accent-bg px-2 py-0.5 font-medium text-accent-soft">
              {job.promotion[1]}
            </span>
          </div>
        )}

        {job.metrics && (
          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {job.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-border bg-bg/60 px-4 py-3 transition-colors duration-300 hover:border-accent/50"
              >
                <dt className="sr-only">{m.label}</dt>
                <dd className="font-mono text-2xl font-semibold text-heading">{m.value}</dd>
                <dd aria-hidden="true" className="mt-0.5 text-xs text-text-muted">
                  {m.label}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <ul className="mt-6 space-y-4">
          {job.highlights.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent-bg text-accent-soft">
                <Icon size={15} />
              </span>
              <p className="text-text-muted">
                <span className="font-medium text-heading">{title}.</span> {text}
              </p>
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
          {job.tech.map((tag) => (
            <li key={tag} className="rounded-full bg-accent-bg px-3 py-1 font-mono text-xs text-accent-soft">
              {tag}
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.article>
  )
}

export default function Experience() {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 75%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Experience" title="Where I've worked" index="02" />

      <div ref={timelineRef} className="relative">
        {/* Timeline track + scroll-linked fill */}
        <div aria-hidden="true" className="absolute bottom-0 left-0 top-2 w-px bg-border lg:left-[15.25rem]">
          <motion.div
            style={{ scaleY: fill }}
            className="h-full w-full origin-top bg-gradient-to-b from-accent-soft via-accent to-accent/20"
          />
        </div>

        <div className="space-y-16">
          {experience.map((job) => (
            <JobCard key={`${job.company}-${job.role}`} job={job} />
          ))}
        </div>
      </div>
    </section>
  )
}
