import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { ArrowDown, ArrowRight, Check, Database, Monitor, Server } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { requests } from '../data/hero'

const EASE = [0.16, 1, 0.3, 1]
const HOP_MS = 520 // time a request spends on each layer
const HOLD_MS = 3400 // time a finished response stays up during the intro tour

// Closed -> exploded view. `closedY` pulls every layer onto the middle one.
const layers = {
  data: { closedY: 130, z: -60, className: 'left-0 top-0 w-[74%] sm:w-[66%]' },
  api: { closedY: 0, z: 0, className: 'left-[8%] top-[9.5rem] w-[80%] sm:left-[14%] sm:w-[70%]' },
  ui: { closedY: -130, z: 60, className: 'bottom-0 right-0 w-[90%] sm:w-[76%]' },
}

function Layer({ name, icon: Icon, title, tech, active, children }) {
  const reduceMotion = useReducedMotion()
  const { closedY, z, className } = layers[name]

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0, z } : { opacity: 0, y: closedY, z: 0 }}
      animate={{ opacity: 1, y: 0, z }}
      transition={{
        opacity: { duration: 0.4, delay: 0.25 },
        default: { type: 'spring', duration: 1.1, bounce: 0.22, delay: 0.55 },
      }}
      className={`absolute rounded-2xl border bg-surface shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] transition-colors duration-300 ${
        active ? 'border-accent-soft' : 'border-border'
      } ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <Icon size={15} className={active ? 'text-accent-soft' : 'text-text-muted'} />
        <span className="text-sm font-medium text-heading">{title}</span>
        <span className="ml-auto truncate font-mono text-[11px] text-text-muted">{tech}</span>
      </div>
      <div className="px-4 py-3">{children}</div>
    </motion.div>
  )
}

function Response({ id }) {
  if (id === 'impact') {
    const stats = [
      ['20%', 'faster page loads'],
      ['40%', 'smaller builds'],
      ['5', 'client products'],
    ]
    return (
      <div className="grid grid-cols-3 gap-3">
        {stats.map(([value, label], i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE, delay: i * 0.07 }}
          >
            <p className="text-3xl font-semibold tracking-tight text-heading sm:text-4xl">{value}</p>
            <p className="mt-1 text-xs leading-snug text-text-muted">{label}</p>
          </motion.div>
        ))}
      </div>
    )
  }

  if (id === 'experience') {
    return (
      <div>
        <p className="text-lg font-semibold text-heading">Senior Software Engineer</p>
        <p className="text-sm text-text-muted">Maqware Solutions, since April 2023</p>
        <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-text-muted">
          Promoted from Software Engineer
          <ArrowRight size={13} aria-hidden="true" className="text-accent-soft" />
          <span className="font-medium text-accent-soft">Senior</span>
        </p>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-lg font-semibold text-heading">Ready to join now</p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-text-muted">
          <Check size={14} className="text-accent-soft" /> Lahore, Islamabad or remote
        </p>
      </div>
      <a
        href="#contact"
        className="shrink-0 rounded-full bg-accent px-4 py-2 text-sm font-medium text-bg transition-transform active:scale-95"
      >
        Hire me
      </a>
    </div>
  )
}

/**
 * The hero's signature: an exploded view of the stack. Picking a request sends
 * it from the database, through the API, to the UI, which renders real facts.
 */
export default function StackScene() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [stage, setStage] = useState(reduceMotion ? 2 : -1) // 0 data, 1 api, 2 ui
  const [run, setRun] = useState(0)
  const [tour, setTour] = useState(0) // responses shown automatically so far
  const [picked, setPicked] = useState(false)
  const request = requests[index]

  const spring = { stiffness: 120, damping: 20, mass: 0.6 }
  const rotateX = useSpring(useMotionValue(8), spring)
  const rotateY = useSpring(useMotionValue(-14), spring)

  // Walk the request through the layers.
  useEffect(() => {
    if (reduceMotion || !inView || stage >= 2) return
    const wait = stage === -1 ? 1300 : HOP_MS
    const id = setTimeout(() => setStage((s) => s + 1), wait)
    return () => clearTimeout(id)
  }, [stage, inView, reduceMotion, run])

  // Show each response once, return to the first, then stop. Any click takes over.
  useEffect(() => {
    if (reduceMotion || picked || !inView || stage !== 2 || tour >= requests.length) return
    const id = setTimeout(() => {
      setTour((t) => t + 1)
      setIndex((i) => (i + 1) % requests.length)
      setStage(0)
    }, HOLD_MS)
    return () => clearTimeout(id)
  }, [stage, inView, picked, tour, reduceMotion])

  function send(i) {
    setPicked(true)
    setIndex(i)
    setRun((r) => r + 1)
    setStage(reduceMotion ? 2 : 0)
  }

  function handleMove(e) {
    if (reduceMotion || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    rotateY.set(-14 + ((e.clientX - r.left) / r.width - 0.5) * 16)
    rotateX.set(8 - ((e.clientY - r.top) / r.height - 0.5) * 12)
  }

  function handleLeave() {
    rotateX.set(8)
    rotateY.set(-14)
  }

  return (
    <div ref={ref} onPointerMove={handleMove} onPointerLeave={handleLeave} className="w-full">
      <div className="perspective-[1200px]">
        <motion.div style={{ rotateX, rotateY }} className="relative h-[27rem] transform-3d">
          <Layer name="data" icon={Database} title="Database" tech="MongoDB" active={stage === 0}>
            <div className="font-mono text-xs leading-relaxed">
              {request.doc.map(([key, value]) => (
                <p key={key} className="truncate">
                  <span className="text-text-muted">{key}: </span>
                  <span className="text-accent-soft">{value}</span>
                </p>
              ))}
            </div>
          </Layer>

          <Layer name="api" icon={Server} title="API" tech="Node.js, Express.js" active={stage === 1}>
            <p className="flex items-center gap-2 font-mono text-xs">
              <span className="font-semibold text-accent-soft">GET</span>
              <span className="truncate text-heading">{request.path}</span>
              <span
                className={`ml-auto text-accent-soft transition-opacity duration-200 ${stage >= 1 ? 'opacity-100' : 'opacity-0'}`}
              >
                200
              </span>
            </p>
          </Layer>

          <Layer name="ui" icon={Monitor} title="UI" tech="React, Next.js, React Native" active={stage === 2}>
            <div className="flex min-h-24 flex-col justify-center">
              <AnimatePresence mode="wait" initial={false}>
                {stage === 2 ? (
                  <motion.div
                    key={`${request.id}-${run}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                  >
                    <Response id={request.id} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="loading"
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-3"
                  >
                    <div className="h-6 w-2/3 rounded-md bg-border/70" />
                    <div className="h-3 w-1/2 rounded bg-border/70" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Layer>

          {/* The response dropping from one layer to the next */}
          <AnimatePresence>
            {(stage === 0 || stage === 1) && !reduceMotion && (
              <motion.span
                key={`${run}-${tour}-${stage}`}
                aria-hidden="true"
                initial={{ opacity: 0, y: -34, scale: 0.6, z: 90 }}
                animate={{ opacity: 1, y: 34, scale: 1, z: 90 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: HOP_MS / 1000, ease: [0.65, 0, 0.35, 1] }}
                className="absolute left-[46%] flex h-7 w-7 items-center justify-center rounded-full bg-accent-soft text-bg"
                style={{ top: stage === 0 ? '7.75rem' : '14.25rem' }}
              >
                <ArrowDown size={15} strokeWidth={2.5} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <div role="group" aria-label="Send a request through the stack" className="mt-8 flex flex-wrap items-center gap-1 lg:justify-end">
        <span className="mr-2 w-full text-sm text-text-muted sm:w-auto">Ask my API:</span>
        {requests.map((r, i) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={i === index}
            onClick={() => send(i)}
            className={`relative cursor-pointer rounded-full px-3.5 py-2 text-sm transition-colors active:scale-95 ${
              i === index ? 'text-accent-soft' : 'text-text-muted hover:text-heading'
            }`}
          >
            {i === index && (
              <motion.span
                layoutId="request-pill"
                transition={{ type: 'spring', duration: 0.45, bounce: 0.18 }}
                className="absolute inset-0 rounded-full border border-accent/40 bg-accent-bg"
              />
            )}
            <span className="relative">{r.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
