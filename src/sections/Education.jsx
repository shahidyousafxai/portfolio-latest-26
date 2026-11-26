import { motion, useReducedMotion } from 'framer-motion'
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SpotlightCard from '../components/SpotlightCard'
import { certifications, degree, milestones } from '../data/education'
import { stagger } from '../lib/animations'

/** Learning path: vertical on phones, horizontal from sm up. The line draws itself in on scroll. */
function LearningPath() {
  const reduceMotion = useReducedMotion()
  const draw = {
    initial: reduceMotion ? false : 'hidden',
    whileInView: 'show',
    viewport: { once: true, amount: 0.5 },
  }

  return (
    <div className="relative mt-8">
      <p className="mb-5 font-mono text-xs uppercase tracking-widest text-text-muted">Learning path</p>

      <motion.ol {...draw} className="relative grid gap-6 sm:grid-cols-4 sm:gap-4">
        {/* Track: vertical on mobile, horizontal on sm+ */}
        <span aria-hidden="true" className="absolute bottom-10 left-[1.05rem] top-4 w-px bg-border sm:hidden" />
        <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-[1.05rem] hidden h-px bg-border sm:block" />
        <motion.span
          aria-hidden="true"
          variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 1.2, ease: 'easeInOut' } } }}
          className="absolute bottom-10 left-[1.05rem] top-4 w-px origin-top bg-accent-soft sm:hidden"
        />
        <motion.span
          aria-hidden="true"
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.2, ease: 'easeInOut' } } }}
          className="absolute left-[12.5%] right-[12.5%] top-[1.05rem] hidden h-px origin-left bg-accent-soft sm:block"
        />

        {milestones.map(({ icon: Icon, date, title, note }, i) => {
          const last = i === milestones.length - 1
          return (
            <motion.li
              key={title}
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0, transition: { delay: 0.15 + i * 0.25, duration: 0.4 } },
              }}
              className="relative flex gap-4 sm:flex-col sm:items-center sm:gap-3 sm:text-center"
            >
              <span
                className={`relative z-10 flex h-[2.1rem] w-[2.1rem] shrink-0 items-center justify-center rounded-full border ${
                  last
                    ? 'border-accent-soft bg-accent-soft text-bg shadow-[0_0_16px_2px_rgba(52,211,153,0.45)]'
                    : 'border-accent/50 bg-surface text-accent-soft'
                }`}
              >
                <Icon size={15} />
              </span>
              <div>
                <p className="font-mono text-xs text-accent-soft">{date}</p>
                <p className="mt-0.5 text-sm font-medium text-heading">{title}</p>
                <p className="mt-0.5 text-xs text-text-muted">{note}</p>
              </div>
            </motion.li>
          )
        })}
      </motion.ol>
    </div>
  )
}

function DegreeCard() {
  return (
    <SpotlightCard className="sm:p-8 lg:col-span-3">
      <div className="flex flex-wrap items-start gap-5">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent-bg text-accent-soft transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
          <GraduationCap size={30} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-soft">Degree</p>
          <h3 className="mt-1 text-2xl font-semibold leading-snug text-heading">{degree.title}</h3>
          <p className="mt-1 text-text-muted">{degree.institution}</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-text-muted">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} /> {degree.start} — {degree.end}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={14} /> {degree.location}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-border pt-2">
        <LearningPath />
      </div>
    </SpotlightCard>
  )
}

/** Certificate-style card: ribbon icon, dashed "perforation", issuer stamp. */
function CertificateCard({ cert, index }) {
  const Icon = cert.icon
  return (
    <SpotlightCard className="p-0!">
      <div className="flex">
        <div className="flex w-16 shrink-0 flex-col items-center justify-center gap-2 border-r border-dashed border-border bg-bg/50 py-5">
          <Award size={20} className="text-accent-soft transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
          <span className="font-mono text-[10px] text-text-muted">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="min-w-0 flex-1 p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-accent-bg px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-soft">
              {cert.kind}
            </span>
            <Icon size={16} className="text-text-muted" aria-hidden="true" />
          </div>
          <h4 className="mt-2 font-semibold leading-snug text-heading">{cert.name}</h4>
          <p className="mt-1 text-sm text-text-muted">
            Issued by <span className="text-text">{cert.issuer}</span>
          </p>
        </div>
      </div>
    </SpotlightCard>
  )
}

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Education" title="Academic background" index="04" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="grid gap-5 lg:grid-cols-5"
      >
        <DegreeCard />

        <motion.div variants={stagger} className="flex flex-col gap-5 lg:col-span-2">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text-muted lg:mt-1">
            <Award size={14} className="text-accent-soft" /> Certifications · {certifications.length}
          </p>
          {certifications.map((cert, i) => (
            <CertificateCard key={cert.name} cert={cert} index={i} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
