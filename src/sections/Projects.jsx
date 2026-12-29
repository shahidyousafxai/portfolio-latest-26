import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Check } from 'lucide-react'
import { useEffect, useRef } from 'react'
import ProjectVisual from '../components/ProjectVisuals'
import SectionHeading from '../components/SectionHeading'
import SpotlightCard from '../components/SpotlightCard'
import { projects } from '../data/projects'
import { stagger } from '../lib/animations'

function ProjectCard({ project }) {
  const { title, category, role, visual, image, featured, stat, summary, highlights, tech } = project

  return (
    <SpotlightCard as="article" className="bg-surface! sm:p-8! lg:p-10!">
      <div className="flex h-full flex-col gap-8 lg:grid lg:min-h-96 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-12">
        <div className="lg:order-2">
          {image ? (
            <div className="overflow-hidden rounded-xl border border-border">
              <img
                {...image}
                loading="lazy"
                decoding="async"
                className="h-auto w-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
              />
            </div>
          ) : (
            <ProjectVisual type={visual} />
          )}
        </div>

        <div className="flex flex-1 flex-col">
          <h3 className="text-md font-semibold tracking-tight text-heading">
            {title}
            {featured && (
              <span className="ml-3 align-middle rounded-full bg-accent-bg px-2 py-0.5 font-mono text-sm font-medium text-accent-soft">
                Featured
              </span>
            )}
          </h3>
          <p className="mt-2 text-sm text-accent-soft">{category}</p>
          <p className="mt-0.5 text-sm text-text-muted">{role}</p>

          {stat && (
            <p className="mt-4 flex items-baseline gap-2">
              <span className="text-md font-semibold tracking-tight text-heading">
                {stat.value}
              </span>
              <span className="text-sm text-text-muted">{stat.label}</span>
            </p>
          )}

          <p className="mt-4 max-w-prose text-sm leading-relaxed text-text-muted">{summary}</p>

          {highlights && (
            <ul className="mt-4 space-y-2">
              {highlights.map((h) => (
                <li key={h} className="flex gap-2 text-sm text-text">
                  <Check size={16} className="mt-0.5 shrink-0 text-accent-soft" />
                  {h}
                </li>
              ))}
            </ul>
          )}

          <ul className="flex flex-wrap gap-2 pt-6">
            {tech.map((t) => (
              <li key={t} className="rounded-full bg-accent-bg px-3 py-1 font-mono text-sm text-accent-soft">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SpotlightCard>
  )
}

/**
 * Each card pins under the navbar and the next one slides over it, while the covered card
 * shrinks back. A card taller than the screen pins once its last line is visible, so it can
 * always be read to the end.
 */
function StackedCard({ project, index, total, progress }) {
  const reduceMotion = useReducedMotion()
  const behind = total - 1 - index
  const scale = useTransform(progress, [index / total, 1], [1, reduceMotion ? 1 : 1 - behind * 0.03])

  return (
    <div
      className="sticky"
      style={{ top: `min(${5.5 + index * 0.9}rem, calc(100svh - var(--card-height, 0px) - 1rem))` }}
    >
      <motion.div
        style={{ scale }}
        className="origin-top"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        <ProjectCard project={project} />
      </motion.div>
    </div>
  )
}

/**
 * Keeps --card-height up to date, and fades a covered card out when the next one is too
 * short to hide it; otherwise its last lines would stick out underneath.
 */
function useCardStack(ref) {
  useEffect(() => {
    const cards = [...ref.current.children]

    const fade = () => {
      const boxes = cards.map((card) => card.getBoundingClientRect())
      cards.forEach((card, i) => {
        const box = boxes[i]
        const next = boxes[i + 1]
        if (!next) return
        const hidden = next.height >= box.height - 8 && box.top >= 0
        const covered = (box.bottom - next.top) / box.height
        card.style.opacity = hidden ? 1 : Math.min(1, Math.max(0, (0.8 - covered) / 0.35))
      })
    }

    const measure = () => {
      cards.forEach((card) => card.style.setProperty('--card-height', `${card.offsetHeight}px`))
      fade()
    }

    const sizes = new ResizeObserver(measure)
    cards.forEach((card) => sizes.observe(card))
    window.addEventListener('scroll', fade, { passive: true })
    return () => {
      sizes.disconnect()
      window.removeEventListener('scroll', fade)
    }
  }, [ref])
}

export default function Projects() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useCardStack(ref)

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading title="Selected projects" />
      <div ref={ref} className="space-y-16 lg:space-y-24">
        {projects.map((project, i) => (
          <StackedCard
            key={project.title}
            project={project}
            index={i}
            total={projects.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  )
}
