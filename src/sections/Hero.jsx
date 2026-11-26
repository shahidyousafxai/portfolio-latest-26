import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { useEffect, useState } from 'react'
import AnimatedCounter from '../components/AnimatedCounter'
import { socials } from '../data/socials'
import { fadeUp, stagger } from '../lib/animations'

const roles = ['Full-Stack Engineer (MERN)', 'React Native Developer', 'API-to-UI Feature Owner']

const techStack = ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Next.js', 'React Native', 'TypeScript']

const heroStats = [
  { prefix: '~', value: 5, suffix: ' yrs', label: 'Production experience' },
  { value: 5, label: 'Client products delivered' },
  { value: 10, suffix: 'k+', label: 'Users on ILOLA' },
  { value: 4, label: 'Interns mentored' },
]

const heroSocials = socials.filter((s) => ['LinkedIn', 'GitHub', 'Medium', 'Email'].includes(s.label))

function Typewriter({ words }) {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduceMotion) return
    const word = words[index]
    const finishedTyping = !deleting && text === word
    const finishedDeleting = deleting && text === ''
    const delay = finishedTyping ? 1800 : finishedDeleting ? 300 : deleting ? 35 : 75

    const timer = setTimeout(() => {
      if (finishedTyping) setDeleting(true)
      else if (finishedDeleting) {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)))
      }
    }, delay)
    return () => clearTimeout(timer)
  }, [text, deleting, index, words, reduceMotion])

  return (
    <>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">
        {reduceMotion ? words[0] : text}
        <span className="ml-0.5 inline-block w-0.5 animate-pulse bg-accent-soft align-middle">&nbsp;</span>
      </span>
    </>
  )
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-screen items-center overflow-hidden pt-24 pb-24"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-6xl px-6"
      >
        <motion.div
          variants={fadeUp}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-bg px-4 py-1.5 text-xs font-medium text-accent-soft sm:text-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-soft opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-soft" />
          </span>
          Immediate joiner — open to full-time &amp; remote roles
        </motion.div>
        <motion.p variants={fadeUp} className="mb-4 text-sm font-medium uppercase tracking-widest text-accent-soft">
          Hi, I'm Shahid Bahadur · Lahore, Pakistan
        </motion.p>
        <motion.h1
          variants={fadeUp}
          className="max-w-3xl text-4xl font-semibold leading-tight text-heading sm:text-5xl lg:text-6xl"
        >
          Building <span className="text-gradient">full-stack</span> products,
          from API to UI.
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="mt-5 min-h-7 font-mono text-base text-accent-soft sm:text-lg"
        >
          <span className="text-text-muted">&gt; </span>
          <Typewriter words={roles} />
        </motion.p>
        <motion.p variants={fadeUp} className="mt-4 max-w-xl text-base text-text-muted sm:text-lg">
          Senior Full-Stack (MERN) Engineer and React Native developer with
          nearly 5 years of experience building marketplace, ERP and SaaS
          platforms with Node.js, Express.js, MongoDB, React.js and Next.js.
        </motion.p>

        <motion.ul variants={fadeUp} className="mt-6 flex max-w-2xl flex-wrap gap-2" aria-label="Core tech stack">
          {techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-surface/60 px-3 py-1 font-mono text-xs text-text"
            >
              {tech}
            </li>
          ))}
        </motion.ul>

        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-105"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border px-6 py-3 text-sm font-medium text-text transition-colors hover:border-accent-soft hover:text-heading"
          >
            Get in touch
          </a>
          <a
            href="/Shahid_Bahadur_Resume.pdf"
            download="Shahid_Bahadur_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-6 py-3 text-sm font-medium text-accent-soft transition-colors hover:border-accent-soft hover:bg-accent-bg"
          >
            <Download size={16} />
            Download Resume
          </a>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-6 flex items-center gap-5">
          {heroSocials.map(({ icon: Icon, href, label }) => {
            const external = href.startsWith('http')
            return (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="text-text-muted transition-colors hover:text-accent-soft"
              >
                <Icon size={20} />
              </a>
            )
          })}
        </motion.div>

        <motion.dl
          variants={fadeUp}
          className="mt-12 grid max-w-3xl grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4"
        >
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-mono text-2xl font-semibold text-heading sm:text-3xl">
                <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </dd>
              <dd aria-hidden="true" className="mt-1 text-xs text-text-muted sm:text-sm">
                {stat.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.a
        href="#skills"
        aria-label="Scroll to skills section"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-text-muted lg:block"
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  )
}
