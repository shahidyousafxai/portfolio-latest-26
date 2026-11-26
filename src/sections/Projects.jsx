import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import ProjectVisual from '../components/ProjectVisuals'
import SectionHeading from '../components/SectionHeading'
import SpotlightCard from '../components/SpotlightCard'
import { projects } from '../data/projects'
import { stagger } from '../lib/animations'

function ProjectCard({ project, index }) {
  const { title, category, role, visual, featured, stat, summary, highlights, tech } = project

  return (
    <SpotlightCard as="article" className={`flex flex-col ${featured ? 'md:col-span-2' : ''}`}>
      <div className={`flex h-full flex-col gap-6 ${featured ? 'lg:grid lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-8' : ''}`}>
        <div className={featured ? 'lg:order-2' : ''}>
          <ProjectVisual type={visual} />
        </div>

        <div className="flex flex-1 flex-col">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-text-muted">{String(index + 1).padStart(2, '0')}</span>
            <span className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-text-muted">{role}</span>
          </div>

          <h3 className={`mt-2 font-semibold text-heading ${featured ? 'text-3xl' : 'text-xl'}`}>
            {title}
            {featured && (
              <span className="ml-3 align-middle rounded-full bg-accent-bg px-2 py-0.5 font-mono text-[11px] font-medium text-accent-soft">
                Featured
              </span>
            )}
          </h3>
          <p className="mt-1 text-sm text-accent-soft">{category}</p>

          {stat && (
            <p className="mt-4 flex items-baseline gap-2">
              <span className={`font-mono font-semibold text-heading ${featured ? 'text-4xl' : 'text-2xl'}`}>
                {stat.value}
              </span>
              <span className="text-sm text-text-muted">{stat.label}</span>
            </p>
          )}

          <p className="mt-4 text-sm leading-relaxed text-text-muted">{summary}</p>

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

          <ul className="mt-auto flex flex-wrap gap-2 pt-6">
            {tech.map((t) => (
              <li key={t} className="rounded-full bg-accent-bg px-3 py-1 font-mono text-xs text-accent-soft">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SpotlightCard>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Work" title="Selected projects" index="03" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </motion.div>
    </section>
  )
}
