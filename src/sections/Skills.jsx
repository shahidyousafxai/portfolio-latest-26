import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import VelocityMarquee from '../components/VelocityMarquee'
import { marquee, skillGroups, spokenLanguages } from '../data/skills'
import { fadeUp, stagger } from '../lib/animations'
import { proofFor } from '../lib/proof'

const EASE = [0.16, 1, 0.3, 1]

// Only skills that a project or job on this page backs up become buttons.
const proof = new Map(
  skillGroups
    .flatMap((g) => g.items)
    .map((skill) => [skill, proofFor(skill)])
    .filter(([, p]) => p.projects.length + p.jobs.length > 0),
)

function Skill({ name, selected, onSelect }) {
  if (!proof.has(name)) return <li className="px-3.5 py-1.5 text-text">{name}</li>

  return (
    <li>
      <button
        type="button"
        aria-pressed={selected}
        onClick={() => onSelect(name)}
        className={`relative cursor-pointer rounded-full border px-3.5 py-1.5 transition-colors active:scale-95 ${
          selected ? 'border-transparent text-bg' : 'border-border text-heading hover:border-accent-soft'
        }`}
      >
        {selected && (
          <motion.span
            layoutId="skill-pill"
            transition={{ type: 'spring', duration: 0.5, bounce: 0.18 }}
            className="absolute -inset-px rounded-full bg-accent-soft"
          />
        )}
        <span className="relative">{name}</span>
      </button>
    </li>
  )
}

function Proof({ skill }) {
  const { projects, jobs } = proof.get(skill)
  const rows = [
    ...projects.map((p) => ({ key: p.title, title: p.title, note: p.category, href: '#projects' })),
    ...jobs.map((j) => ({ key: j.company, title: j.company, note: j.role, href: '#experience' })),
  ]

  return (
    <div className="hidden rounded-3xl border border-accent/40 bg-surface p-8 lg:block" aria-live="polite">
      <p className="text-sm text-text-muted">Where I've used</p>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={skill}
          initial="hidden"
          animate="show"
          exit={{ opacity: 0, transition: { duration: 0.12 } }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
        >
          <motion.p
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } } }}
            className="mt-1 text-3xl font-semibold tracking-tight text-accent-soft sm:text-4xl"
          >
            {skill}
          </motion.p>
          <ul className="mt-6">
            {rows.map((row) => (
              <motion.li
                key={row.key}
                variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } } }}
                className="border-t border-border"
              >
                <a href={row.href} className="group block py-3">
                  <span className="block font-semibold text-heading transition-colors group-hover:text-accent-soft">
                    {row.title}
                  </span>
                  <span className="block text-sm text-text-muted">{row.note}</span>
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/** Phone version: one bar that stays under the navbar while you tap through the skills. */
function ProofBar({ skill }) {
  const { projects, jobs } = proof.get(skill)
  const names = [...projects.map((p) => p.title), ...jobs.map((j) => j.company)]

  return (
    <div className="rounded-2xl border border-accent/40 bg-surface px-4 py-3 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.7)] lg:hidden" aria-live="polite">
      <motion.div key={skill} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: EASE }}>
        <p className="font-semibold text-accent-soft">{skill}</p>
        <p className="mt-0.5 min-h-10 text-sm leading-5 text-text">Used on {names.join(', ')}</p>
      </motion.div>
    </div>
  )
}

export default function Skills() {
  const [selected, setSelected] = useState('React Native')

  return (
    <section id="skills" className="overflow-x-clip py-20">
      <div className="mb-16 text-4xl font-semibold tracking-tight sm:text-6xl">
        <VelocityMarquee items={marquee} className="text-heading" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="Skills I can back up">
          Pick an outlined skill to see the projects and jobs where I've used it.
        </SectionHeading>

        <div className="flex flex-col gap-8 lg:grid lg:items-start lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <motion.dl
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="order-2 lg:order-1"
          >
            {skillGroups.map((group) => (
              <motion.div
                key={group.category}
                variants={fadeUp}
                className="grid gap-2 border-t border-border py-3.5 sm:grid-cols-[10rem_1fr] sm:gap-6"
              >
                <dt className="font-semibold text-heading sm:pt-1.5">{group.category}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2 text-sm">
                    {group.items.map((item) => (
                      <Skill key={item} name={item} selected={item === selected} onSelect={setSelected} />
                    ))}
                  </ul>
                </dd>
              </motion.div>
            ))}
            {spokenLanguages.map(({ name, level }) => (
              <motion.div
                key={name}
                variants={fadeUp}
                className="grid gap-2 border-y border-border py-3.5 sm:grid-cols-[10rem_1fr] sm:gap-6"
              >
                <dt className="font-semibold text-heading">Languages</dt>
                <dd className="px-3.5 text-sm text-text-muted">
                  {name}: {level}
                </dd>
              </motion.div>
            ))}
          </motion.dl>

          <div className="sticky top-20 z-10 order-1 lg:top-28 lg:order-2">
            <Proof skill={selected} />
            <ProofBar skill={selected} />
          </div>
        </div>
      </div>
    </section>
  )
}
