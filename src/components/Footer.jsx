import { motion } from 'motion/react'
import { socials } from '../data/socials'

const NAME = 'Shahid Bahadur'

/** Oversized name at the end of the page; letters rise one after another. */
function BigName() {
  return (
    <motion.p
      aria-hidden="true"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.03 } } }}
      className="overflow-hidden whitespace-nowrap pt-14 text-center text-[13.5vw] font-semibold leading-none tracking-tighter text-heading"
    >
      {[...NAME].map((letter, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { y: '110%' },
            show: { y: '0%', transition: { type: 'spring', duration: 0.9, bounce: 0.2 } },
          }}
          className="inline-block whitespace-pre"
        >
          {letter}
        </motion.span>
      ))}
    </motion.p>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <BigName />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-sm text-text-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Shahid Bahadur. All rights reserved.</p>
        <div className="flex items-center gap-4">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-heading"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
