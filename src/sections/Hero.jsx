import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Download } from 'lucide-react'
import { useRef } from 'react'
import AnimatedCounter from '../components/AnimatedCounter'
import Magnetic from '../components/Magnetic'
import StackScene from '../components/StackScene'
import { socials } from '../data/socials'
import { RESUME_URL } from '../lib/asset'

const heroStats = [
  { prefix: '~', value: 5, suffix: ' yrs', label: 'Production experience' },
  { value: 5, label: 'Client products delivered' },
  { value: 10, suffix: 'k+', label: 'Users on ILOLA' },
  { value: 4, label: 'Interns mentored' },
]

const heroSocials = socials.filter((s) => ['LinkedIn', 'GitHub', 'Medium', 'Email'].includes(s.label))

const EASE = [0.16, 1, 0.3, 1]

const heroStagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

const headline = [
  { text: 'Building' },
  { text: 'full-stack', accent: true },
  { text: 'products,' },
  { text: 'from' },
  { text: 'API' },
  { text: 'to' },
  { text: 'UI.' },
]

/** Each word rises out of its own clipping box. Screen readers get one plain sentence. */
function Headline() {
  return (
    <motion.h1
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
      className="text-lg font-semibold leading-[1.05] tracking-tight text-heading"
    >
      <span className="sr-only">{headline.map((w) => w.text).join(' ')}</span>
      <span aria-hidden="true">
        {headline.map(({ text, accent }) => (
          <span key={text} className="-ml-[0.14em] mr-[0.1em] -mb-[0.24em] inline-block overflow-hidden px-[0.14em] pb-[0.24em] align-top">
            <motion.span
              variants={{
                hidden: { y: '130%' },
                show: { y: '0%', transition: { duration: 0.8, ease: EASE } },
              }}
              className={`inline-block ${accent ? 'accent-type' : ''}`}
            >
              {text}
            </motion.span>
          </span>
        ))}
      </span>
    </motion.h1>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 120])

  return (
    <section ref={ref} id="top" className="relative isolate overflow-hidden pt-28 pb-16 lg:pt-32">
      <motion.div
        variants={heroStagger}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-6xl px-6"
      >
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div>
            <motion.p variants={rise} className="mb-5 text-sm text-text">
              Hi, I'm <span className="font-semibold text-heading">Shahid Bahadur</span>, a senior engineer in Lahore,
              Pakistan.
            </motion.p>
            <Headline />
            <motion.p variants={rise} className="mt-6 max-w-xl text-sm leading-relaxed text-text-muted">
              Senior Full-Stack (MERN) and React Native developer. Nearly 5 years building marketplace, ERP and SaaS
              platforms.
            </motion.p>

            <motion.div variants={rise} className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#projects"
                  className="inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent transition-transform active:scale-95"
                >
                  View my work
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={RESUME_URL}
                  download="Shahid_Bahadur_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-6 py-3 text-sm font-medium text-accent-soft transition-colors hover:border-accent-soft hover:bg-accent-bg active:scale-95"
                >
                  <Download size={16} />
                  Download resume
                </a>
              </Magnetic>
              <a
                href="#contact"
                className="py-3 text-sm sm:px-3 font-medium text-text underline-offset-4 transition-colors hover:text-heading hover:underline"
              >
                Get in touch
              </a>
            </motion.div>

            <motion.div variants={rise} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <p className="flex items-center gap-2.5 text-sm text-text">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent-soft opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-soft" />
                </span>
                Immediate joiner in Lahore, Islamabad or remote
              </p>
              <div className="flex items-center gap-5">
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
              </div>
            </motion.div>
          </div>

          <motion.div style={{ y: sceneY }} className="min-w-0">
            <StackScene />
          </motion.div>
        </div>

        <motion.dl
          variants={rise}
          className="mt-16 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4"
        >
          {heroStats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <dt className="order-2 mt-1 text-sm text-text-muted">{stat.label}</dt>
              <dd className="text-md font-semibold tracking-tight text-heading">
                <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  )
}
