import { motion, useInView, useReducedMotion } from 'motion/react'
import {
  BadgeCheck,
  Boxes,
  CreditCard,
  Factory,
  Handshake,
  Lock,
  LockOpen,
  Package,
  Server,
  ShieldCheck,
  Smartphone,
  Truck,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

/** Steps 0..count-1 on a timer, only while visible and motion is allowed. */
function useStep(count, ms, active) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (!active) return
    const id = setInterval(() => setStep((s) => (s + 1) % count), ms)
    return () => clearInterval(id)
  }, [count, ms, active])
  return step
}

function Panel({ children, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-xl border border-border bg-bg/70 p-4 ${className}`}
    >
      {children}
    </div>
  )
}

function useLive() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const reduceMotion = useReducedMotion()
  return { ref, live: inView && !reduceMotion, reduceMotion }
}

/* ILOLA: analytics dashboard + per-theme font switcher */
const BARS = [38, 62, 45, 80, 56, 92, 70, 100, 84]
const FONTS = [
  { name: 'Sans', family: 'Inter, system-ui, sans-serif' },
  { name: 'Serif', family: 'Georgia, "Times New Roman", serif' },
  { name: 'Mono', family: 'ui-monospace, Consolas, monospace' },
]

function AnalyticsVisual() {
  const { ref, live, reduceMotion } = useLive()
  const font = useStep(FONTS.length, 1800, live)

  return (
    <div ref={ref}>
      <Panel className="flex h-44 gap-4 sm:h-52 lg:h-72 lg:p-6">
        <div className="flex flex-1 flex-col">
          <div className="flex items-center justify-between font-mono text-sm text-text-muted">
            <span>events / day</span>
            <span className="flex items-center gap-1 text-accent-soft">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-soft" /> tracking
            </span>
          </div>
          <div className="mt-3 flex flex-1 items-end gap-1.5">
            {BARS.map((h, i) => (
              <motion.div
                key={i}
                className="flex-1 origin-bottom rounded-t bg-linear-to-t from-accent/40 to-accent-soft"
                style={{ height: `${h}%` }}
                initial={{ scaleY: reduceMotion ? 1 : 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.6, ease: 'easeOut' }}
              />
            ))}
          </div>
        </div>
        <div className="hidden w-40 flex-col justify-between rounded-lg border border-border bg-surface p-3 sm:flex">
          <span className="font-mono text-sm text-text-muted">theme font</span>
          <motion.span
            key={font}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-md text-heading"
            style={{ fontFamily: FONTS[font].family }}
          >
            Aa
          </motion.span>
          <div className="-mx-1.5 flex justify-between">
            {FONTS.map((f, i) => (
              <span
                key={f.name}
                className={`rounded px-1.5 py-0.5 text-sm transition-colors ${i === font ? 'bg-accent-bg text-accent-soft' : 'text-text-muted'}`}
              >
                {f.name}
              </span>
            ))}
          </div>
        </div>
      </Panel>
    </div>
  )
}

/* Rylyf: one API feeding two apps */
function Connector({ live, delay }) {
  return (
    <div className="relative mx-auto h-8 w-px bg-border lg:h-20">
      {live && (
        <motion.span
          className="absolute -left-0.75 h-1.75 w-1.75 rounded-full bg-accent-soft shadow-[0_0_10px_2px_rgba(231,121,79,0.6)]"
          animate={{ top: ['100%', '0%'], opacity: [0, 1, 0] }}
          transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut', delay }}
        />
      )}
    </div>
  )
}

function OneApiVisual() {
  const { ref, live } = useLive()
  const node = 'flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium'

  return (
    <div ref={ref}>
      <Panel className="flex h-44 flex-col justify-center lg:h-72 lg:p-7">
        <div className="grid grid-cols-2 gap-3">
          <div className={`${node} border-border bg-surface text-heading`}>
            <Smartphone size={14} className="shrink-0 text-accent-soft max-[399px]:hidden" /> Customer app
          </div>
          <div className={`${node} border-border bg-surface text-heading`}>
            <Smartphone size={14} className="shrink-0 text-accent-soft max-[399px]:hidden" /> Pro app
          </div>
          <Connector live={live} delay={0} />
          <Connector live={live} delay={0.65} />
        </div>
        <div className={`${node} border-accent/40 bg-accent-bg text-accent-soft`}>
          <Server size={14} /> REST API · MongoDB
        </div>
      </Panel>
    </div>
  )
}

/* ShiftERP: live operations pipeline */
const STAGES = [
  { icon: Boxes, label: 'Inventory' },
  { icon: Factory, label: 'Production' },
  { icon: Package, label: 'Orders' },
  { icon: Truck, label: 'Shipping' },
]

function PipelineVisual() {
  const { ref, live } = useLive()
  const active = useStep(STAGES.length, 1000, live)

  return (
    <div ref={ref}>
      <Panel className="flex h-44 flex-col justify-between lg:h-72 lg:p-7">
        <div className="flex items-center justify-between font-mono text-sm text-text-muted">
          <span>order #4821</span>
          <span className="flex items-center gap-1 text-accent-soft">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-soft" /> live
          </span>
        </div>
        <div className="relative">
          <div className="absolute left-[12.5%] right-[12.5%] top-5 h-px bg-border" />
          <motion.div
            className="absolute left-[12.5%] top-5 h-px bg-accent-soft"
            animate={{ width: `${(active / (STAGES.length - 1)) * 75}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
          <div className="relative grid grid-cols-4">
            {STAGES.map(({ icon: Icon, label }, i) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 ${
                    i <= active ? 'border-accent-soft bg-accent-bg text-accent-soft' : 'border-border bg-surface text-text-muted'
                  }`}
                >
                  <Icon size={16} />
                </span>
                {/* Phones have room for the current stage's name only. */}
                <span className={`whitespace-nowrap text-sm ${i === active ? 'text-heading' : 'text-text-muted max-sm:invisible'}`}>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div />
      </Panel>
    </div>
  )
}

/* LuxeLocker: smart-access locker grid */
const UNITS = ['A1', 'A2', 'A3', 'B1', 'B2', 'B3']
const UNLOCK_ORDER = [2, 4, 0, 5, 1, 3]

function LockersVisual() {
  const { ref, live } = useLive()
  const step = useStep(UNLOCK_ORDER.length, 1400, live)
  const open = UNLOCK_ORDER[step]

  return (
    <div ref={ref}>
      <Panel className="flex h-44 flex-col justify-between lg:h-72 lg:p-7">
        <div className="grid grid-cols-3 gap-2">
          {UNITS.map((unit, i) => {
            const isOpen = i === open
            const Icon = isOpen ? LockOpen : Lock
            return (
              <div
                key={unit}
                className={`flex items-center justify-between rounded-md border px-2.5 py-2 transition-colors duration-300 ${
                  isOpen ? 'border-accent-soft bg-accent-bg' : 'border-border bg-surface'
                }`}
              >
                <span className={`font-mono text-sm ${isOpen ? 'text-heading' : 'text-text-muted'}`}>{unit}</span>
                <Icon size={14} className={isOpen ? 'text-accent-soft' : 'text-text-muted'} />
              </div>
            )
          })}
        </div>
        <p className="font-mono text-sm text-text-muted">
          <span className="text-accent-soft">✓ access granted</span> · unit {UNITS[open]}
        </p>
      </Panel>
    </div>
  )
}

/* DealNest: two parties chatting in real time (Socket.io) while the deal clears auth → subscription → privacy */
const DEAL_CHAT = [
  { from: 'buyer', text: 'Terms look good 👍' },
  { from: 'seller', text: 'Sending the contract now' },
]

const DEAL_STEPS = [
  { icon: ShieldCheck, label: 'Auth' },
  { icon: CreditCard, label: 'Subscription' },
  { icon: BadgeCheck, label: 'Privacy' },
]

function DealsVisual() {
  const { ref, live } = useLive()
  const step = useStep(DEAL_STEPS.length + 1, 1100, live)
  const done = live ? step : DEAL_STEPS.length

  return (
    <div ref={ref}>
      <Panel className="flex h-44 flex-col justify-between lg:h-72 lg:p-7">
        <div className="flex items-center justify-between">
          <span className="rounded-md border border-border bg-surface px-2.5 py-1.5 text-sm text-heading">Buyer</span>
          <span className="relative flex flex-1 items-center justify-center">
            <span className="absolute inset-x-3 top-1/2 h-px bg-border" />
            <motion.span
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-accent/40 bg-accent-bg text-accent-soft"
              animate={done === DEAL_STEPS.length ? { scale: [1, 1.15, 1] } : { scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Handshake size={16} />
            </motion.span>
          </span>
          <span className="rounded-md border border-border bg-surface px-2.5 py-1.5 text-sm text-heading">Seller</span>
        </div>
        <div className="flex flex-col gap-1">
          {DEAL_CHAT.map((msg, i) => {
            const fromBuyer = msg.from === 'buyer'
            return (
              <motion.span
                key={msg.text}
                initial={false}
                animate={i < done ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
                transition={{ duration: 0.25 }}
                className={`max-w-[85%] rounded-lg px-2 py-0.5 text-sm ${
                  fromBuyer ? 'self-start rounded-bl-sm bg-surface text-text' : 'self-end rounded-br-sm bg-accent-bg text-accent-soft'
                }`}
              >
                {msg.text}
              </motion.span>
            )
          })}
        </div>
        <div className="flex justify-between gap-1 sm:gap-2">
          {DEAL_STEPS.map(({ icon: Icon, label }, i) => (
            <span
              key={label}
              className={`flex flex-auto items-center justify-center gap-1 rounded-md border px-0.5 sm:flex-1 sm:px-1.5 py-1.5 text-sm transition-colors duration-300 ${
                i < done ? 'border-accent/50 bg-accent-bg text-accent-soft' : 'border-border text-text-muted'
              }`}
            >
              <Icon size={12} className="shrink-0 max-sm:hidden" /> {label}
            </span>
          ))}
        </div>
      </Panel>
    </div>
  )
}

const VISUALS = {
  analytics: AnalyticsVisual,
  oneApi: OneApiVisual,
  pipeline: PipelineVisual,
  lockers: LockersVisual,
  deals: DealsVisual,
}

export default function ProjectVisual({ type }) {
  const Visual = VISUALS[type]
  return Visual ? <Visual /> : null
}
