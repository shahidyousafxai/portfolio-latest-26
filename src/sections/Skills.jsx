import { motion, useReducedMotion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import SpotlightCard from '../components/SpotlightCard'
import { marqueeRows, skillGroups, spokenLanguages, stackLayers } from '../data/skills'
import { stagger } from '../lib/animations'

function CardHeader({ icon: Icon, title, count }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/30 bg-accent-bg text-accent-soft transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        <Icon size={18} />
      </span>
      <h3 className="text-base font-semibold text-heading">{title}</h3>
      {count != null && (
        <span className="ml-auto font-mono text-xs text-text-muted">{String(count).padStart(2, '0')}</span>
      )}
    </div>
  )
}

function Chip({ children }) {
  return (
    <li className="rounded-full border border-border bg-bg/60 px-3 py-1 text-sm text-text transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-soft hover:text-accent-soft">
      {children}
    </li>
  )
}

/** Vertical "API to UI" stack with a data packet travelling between layers. */
function StackDiagram() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="flex flex-col">
      {stackLayers.map(({ icon: Icon, altIcon: AltIcon, layer, title, items }, i) => (
        <div key={layer}>
          <div className="flex items-start gap-4 rounded-xl border border-border bg-bg/60 p-4 transition-colors duration-300 hover:border-accent/50">
            <div className="flex shrink-0 flex-col items-center gap-1">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-bg text-accent-soft">
                <Icon size={20} />
              </span>
              {AltIcon && <AltIcon size={14} className="text-text-muted" aria-hidden="true" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-xs font-semibold tracking-widest text-accent-soft">{layer}</span>
                <span className="text-sm text-text-muted">{title}</span>
              </div>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {items.map((item) => (
                  <li key={item} className="rounded-md bg-surface px-2 py-0.5 font-mono text-xs text-heading">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {i < stackLayers.length - 1 && (
            <div aria-hidden="true" className="relative ml-[2.35rem] h-8 w-px bg-border">
              {!reduceMotion && (
                <>
                  <motion.span
                    className="absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-accent-soft shadow-[0_0_10px_2px_rgba(52,211,153,0.6)]"
                    animate={{ top: ['0%', '100%'], opacity: [0, 1, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.7 }}
                  />
                  <motion.span
                    className="absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-heading/80"
                    animate={{ top: ['100%', '0%'], opacity: [0, 1, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.7 + 0.7 }}
                  />
                </>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function Marquee() {
  return (
    <div
      className="mb-12 flex flex-col gap-3 overflow-hidden"
      style={{ maskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)' }}
      aria-hidden="true"
    >
      {marqueeRows.map((row, i) => (
        <div key={i} className="group flex w-max">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className={`flex shrink-0 gap-3 pr-3 ${i % 2 ? 'animate-marquee-reverse' : 'animate-marquee'} group-hover:[animation-play-state:paused]`}
            >
              {row.map((tech) => (
                <li
                  key={tech}
                  className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-surface/70 px-4 py-2 font-mono text-sm text-text"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
                  {tech}
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  )
}

export default function Skills() {
  const [frontend, backend, ...restGroups] = skillGroups
  const beyondCode = restGroups.pop()
  const totalSkills = new Set(skillGroups.flatMap((g) => g.items)).size

  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Skills" title="What I work with" index="01" />

      <Marquee />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {/* Signature card: the full stack, API to UI */}
        <SpotlightCard className="md:col-span-2 lg:row-span-2">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent-soft">Core stack · MERN</p>
              <h3 className="mt-1 text-2xl font-semibold text-heading">
                I own features <span className="text-gradient">from API to UI</span>
              </h3>
            </div>
            <p className="font-mono text-sm text-text-muted">
              <span className="text-2xl font-semibold text-heading">{totalSkills}</span> skills total
            </p>
          </div>
          <StackDiagram />
        </SpotlightCard>

        {[frontend, backend, ...restGroups].map((group) => (
          <SpotlightCard key={group.category}>
            <CardHeader icon={group.icon} title={group.category} count={group.items.length} />
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Chip key={item}>{item}</Chip>
              ))}
            </ul>
          </SpotlightCard>
        ))}

        <SpotlightCard className="md:col-span-2 lg:col-span-2">
          <CardHeader icon={beyondCode.icon} title={beyondCode.category} count={beyondCode.items.length} />
          <ul className="flex flex-wrap gap-2">
            {beyondCode.items.map((item) => (
              <Chip key={item}>{item}</Chip>
            ))}
          </ul>
        </SpotlightCard>

        {spokenLanguages.map(({ icon, name, level }) => (
          <SpotlightCard key={name}>
            <CardHeader icon={icon} title="Spoken Languages" />
            <p className="text-lg font-semibold text-heading">{name}</p>
            <p className="mt-1 text-sm text-text-muted">{level}</p>
          </SpotlightCard>
        ))}
      </motion.div>
    </section>
  )
}
