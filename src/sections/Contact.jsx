import { AnimatePresence, motion } from 'framer-motion'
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
import { useEffect, useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import SpotlightCard from '../components/SpotlightCard'
import { socials } from '../data/socials'
import { fadeUp, stagger } from '../lib/animations'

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
        <p className="font-mono text-xs uppercase tracking-widest text-text-muted">Best way to reach me</p>
      </div>

      <p className="mt-5 select-all text-xl font-semibold text-heading sm:text-3xl">
        {EMAIL.split('@')[0]}
        <wbr />@{EMAIL.split('@')[1]}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="email-options"
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-105"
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
          href="/Shahid_Bahadur_Resume.pdf"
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
            <p className="mt-5 font-mono text-xs uppercase tracking-widest text-text-muted">Open a draft in</p>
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
    ['location', '"Lahore, Pakistan"', 'str'],
  ]

  return (
    <SpotlightCard className="p-0! font-mono text-[13px]">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 flex items-center gap-1.5 text-xs text-text-muted">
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
            <span className={type === 'bool' ? 'text-[#febc2e]' : 'text-heading'}>{value}</span>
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
        <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-text-muted">
          <Clock size={12} /> Local time · Lahore
        </p>
        <Icon size={18} className={isDay ? 'text-[#febc2e]' : 'text-accent-soft'} />
      </div>
      <p className="mt-3 font-mono text-4xl font-semibold text-heading">{time}</p>
      <p className="mt-1 text-sm text-text-muted">
        PKT (UTC+5) · <span className="text-text">{diffText}</span>
      </p>
    </SpotlightCard>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Contact" title="Let's work together" index="05" />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        <motion.div variants={fadeUp} className="mb-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-bg px-3 py-1 text-xs font-medium text-accent-soft">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-soft opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-soft" />
            </span>
            Immediate joiner — open to full-time &amp; remote roles
          </span>
          <p className="mt-5 text-2xl font-semibold leading-snug text-heading sm:text-3xl">
            Need someone who can ship the <span className="text-gradient">API, the web app and the mobile app</span>?
          </p>
          <p className="mt-3 text-text-muted">
            I'm looking for Senior Full-Stack (MERN) and React Native roles. Reach out through whichever channel suits
            you.
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-5">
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
        </div>
      </motion.div>
    </section>
  )
}
