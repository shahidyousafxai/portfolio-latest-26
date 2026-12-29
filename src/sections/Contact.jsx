import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import {
  AppWindow,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Moon,
  Sun,
  Terminal,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import SpotlightCard from '../components/SpotlightCard'
import { socials } from '../data/socials'
import { fadeUp, stagger } from '../lib/animations'
import { RESUME_URL } from '../lib/asset'

const EMAIL = 'shahid.yusafxai@gmail.com'
const SUBJECT = 'Opportunity for Shahid Bahadur'

// mailto: only works when the visitor has a desktop mail app set up, so web
// compose links come first.
const emailOptions = [
  {
    label: 'Gmail',
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(SUBJECT)}`,
    icon: ExternalLink,
    external: true,
  },
  {
    label: 'Outlook',
    href: `https://outlook.live.com/mail/0/deeplink/compose?to=${EMAIL}&subject=${encodeURIComponent(SUBJECT)}`,
    icon: ExternalLink,
    external: true,
  },
  {
    label: 'Default mail app',
    href: `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}`,
    icon: AppWindow,
    external: false,
  },
]

function copyText(text) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text)
  // Older browsers / insecure contexts: copy via a temporary textarea.
  return new Promise((resolve, reject) => {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    if (ok) resolve()
    else reject(new Error('copy failed'))
  })
}
const TIME_ZONE = 'Asia/Karachi' // PKT, UTC+5, no daylight saving
const PKT_OFFSET_HOURS = 5

const channelNotes = {
  LinkedIn: 'Connect professionally',
  GitHub: 'Browse my code',
  Medium: 'Read my articles',
  Phone: null, // falls back to the number
  WhatsApp: null,
}

const channels = socials.filter((s) => s.label !== 'Email')

function EmailCard() {
  const [copied, setCopied] = useState(false)

  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  async function copy() {
    try {
      await copyText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Copy is blocked entirely; offer the compose options instead.
      setMenuOpen(true)
    }
  }

  return (
    <SpotlightCard className="sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent-bg text-accent-soft transition-transform duration-300 group-hover:-rotate-6">
          <Mail size={20} />
        </span>
        <p className="font-mono text-sm uppercase tracking-widest text-text-muted">Best way to reach me</p>
      </div>

      <p className="mt-5 select-all text-md font-semibold text-heading">
        {EMAIL.split('@')[0]}
        <wbr />@{EMAIL.split('@')[1]}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="email-options"
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-transform active:scale-95"
        >
          <Mail size={16} /> Send an email
          <ChevronDown size={16} className={`transition-transform duration-200 ${menuOpen ? 'rotate-180' : ''}`} />
        </button>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent-soft hover:text-heading"
        >
          {copied ? <Check size={16} className="text-accent-soft" /> : <Copy size={16} />}
          {copied ? 'Copied!' : 'Copy address'}
        </button>
        <a
          href={RESUME_URL}
          download="Shahid_Bahadur_Resume.pdf"
          className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-5 py-2.5 text-sm font-medium text-accent-soft transition-colors hover:border-accent-soft hover:bg-accent-bg"
        >
          <Download size={16} /> Resume
        </a>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="email-options"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <p className="mt-5 font-mono text-sm uppercase tracking-widest text-text-muted">Open a draft in</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-3">
              {emailOptions.map(({ label, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between gap-2 rounded-xl border border-border bg-bg/60 px-4 py-3 text-sm text-heading transition-colors hover:border-accent-soft hover:bg-accent-bg"
                  >
                    {label}
                    <Icon size={14} className="text-accent-soft" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <span className="sr-only" role="status" aria-live="polite">
        {copied ? 'Email address copied' : ''}
      </span>
    </SpotlightCard>
  )
}

function ChannelTile({ channel }) {
  const { icon: Icon, href, label, display } = channel
  const external = href.startsWith('http')
  const note = channelNotes[label] ?? display

  return (
    <motion.a
      variants={fadeUp}
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-border bg-surface/80 p-4 transition-colors duration-300 hover:border-accent/50 hover:bg-accent-bg"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-bg/70 text-accent-soft transition-transform duration-300 group-hover:scale-110">
        <Icon size={18} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-medium text-heading">{label}</span>
        <span className="block truncate text-sm text-text-muted">{note}</span>
      </span>
      <ArrowUpRight
        size={18}
        className="shrink-0 text-text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft"
      />
    </motion.a>
  )
}

/** Code-style card listing what Shahid is open to; lines reveal one by one. */
function StatusCard() {
  const lines = [
    ['available', 'true', 'bool'],
    ['joining', '"immediately"', 'str'],
    ['roles', '["Senior Full-Stack (MERN)", "React Native"]', 'str'],
    ['openTo', '["full-time", "remote"]', 'str'],
    ['cities', '["Lahore", "Islamabad"]', 'str'],
  ]

  return (
    <SpotlightCard className="p-0! font-mono text-sm">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 flex items-center gap-1.5 text-sm text-text-muted">
          <Terminal size={12} /> status.json
        </span>
      </div>
      <motion.pre
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
        className="overflow-x-auto whitespace-pre-wrap p-4 leading-relaxed text-text"
      >
        <span className="text-text-muted">{'{'}</span>
        {lines.map(([key, value, type], i) => (
          <motion.span
            key={key}
            variants={{ hidden: { opacity: 0, x: -6 }, show: { opacity: 1, x: 0 } }}
            className="block pl-4"
          >
            <span className="text-accent-soft">"{key}"</span>
            <span className="text-text-muted">: </span>
            <span className={type === 'bool' ? 'text-warn' : 'text-heading'}>{value}</span>
            {i < lines.length - 1 && <span className="text-text-muted">,</span>}
          </motion.span>
        ))}
        <span className="text-text-muted">{'}'}</span>
        <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent-soft" aria-hidden="true" />
      </motion.pre>
    </SpotlightCard>
  )
}

function useLahoreTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15_000)
    return () => clearInterval(id)
  }, [])
  return now
}

function LocalTimeCard() {
  const now = useLahoreTime()
  const time = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, hour: 'numeric', minute: '2-digit' }).format(now)
  const hour = Number(new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, hour: 'numeric', hour12: false }).format(now)) % 24
  const isDay = hour >= 7 && hour < 19
  const Icon = isDay ? Sun : Moon

  const visitorOffset = -now.getTimezoneOffset() / 60
  const diff = PKT_OFFSET_HOURS - visitorOffset
  const abs = Math.abs(diff)
  const diffText =
    diff === 0
      ? 'Same time zone as you'
      : `${abs} hour${abs === 1 ? '' : 's'} ${diff > 0 ? 'ahead of' : 'behind'} you`

  return (
    <SpotlightCard>
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-1.5 font-mono text-sm uppercase tracking-widest text-text-muted">
          <Clock size={12} /> Local time · Lahore
        </p>
        <Icon size={18} className={isDay ? 'text-warn' : 'text-accent-soft'} />
      </div>
      <p className="mt-3 font-mono text-md font-semibold text-heading">{time}</p>
      <p className="mt-1 text-sm text-text-muted">
        PKT (UTC+5) · <span className="text-text">{diffText}</span>
      </p>
    </SpotlightCard>
  )
}

const PITCH = 'Need someone who can ship the API, the web app and the mobile app?'

function PitchWord({ children, className, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return <motion.span style={{ opacity }} className={className}>{children}</motion.span>
}

/** Closing line that fills in word by word as it scrolls up the screen. */
function Pitch() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = PITCH.split(' ')
  const type = (i) => (i >= words.length - 2 ? 'accent-type' : undefined) // "mobile app?"

  return (
    <h2
      ref={ref}
      className="max-w-5xl text-lg font-semibold leading-[1.1] tracking-tight text-heading"
    >
      {reduceMotion
        ? words.map((word, i) => (
            <span key={i} className={type(i)}>
              {word}{' '}
            </span>
          ))
        : words.map((word, i) => (
            <PitchWord
              key={i}
              className={type(i)}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
            >
              {word}{' '}
            </PitchWord>
          ))}
    </h2>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
      <Pitch />
      <p className="mb-16 mt-8 max-w-xl text-sm text-text-muted">
        I'm looking for Senior Full-Stack (MERN) and React Native roles in Lahore, Islamabad or
        remote, and I can join immediately.
      </p>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="grid gap-5 lg:grid-cols-5"
      >
        <motion.div variants={stagger} className="flex flex-col gap-5 lg:col-span-3">
          <EmailCard />
          <motion.div variants={stagger} className="grid gap-3 sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2">
            {channels.map((c) => (
              <ChannelTile key={c.label} channel={c} />
            ))}
          </motion.div>
        </motion.div>

        <motion.div variants={stagger} className="flex flex-col gap-5 lg:col-span-2">
          <StatusCard />
          <LocalTimeCard />
        </motion.div>
      </motion.div>
    </section>
  )
}
