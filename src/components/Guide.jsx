import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUp, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ask, GREETING, GUIDE_NAME, SHORTCUTS, tourStop } from '../lib/guide'
import Robot from './Robot'

const EASE = [0.16, 1, 0.3, 1]
const THINK_MS = 550
const HINT_KEY = 'guide-hint-seen'

function Message({ message, onLink }) {
  const mine = message.from === 'visitor'
  return (
    <motion.li
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 wrap-anywhere ${
        mine ? 'self-end rounded-br-md bg-accent font-medium text-on-accent' : 'self-start rounded-bl-md bg-accent-bg text-heading'
      }`}
    >
      <span className="sr-only">{mine ? 'You: ' : `${GUIDE_NAME}: `}</span>
      {message.text}
      {message.links && (
        <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          {message.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              download={link.download}
              {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
              onClick={() => onLink(link)}
              className="py-0.5 font-semibold text-accent-soft underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent-soft"
            >
              {link.label}
            </a>
          ))}
        </span>
      )}
    </motion.li>
  )
}

function Thinking() {
  return (
    <li className="flex gap-1 self-start rounded-2xl rounded-bl-md bg-accent-bg px-3.5 py-3.5" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-accent-soft"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </li>
  )
}

function Panel({ messages, thinking, onAsk, onLink, onClose }) {
  const [draft, setDraft] = useState('')
  const input = useRef(null)
  const log = useRef(null)

  // Ready to type straight away, except on touch, where the keyboard would cover the page.
  useEffect(() => {
    if (window.matchMedia('(pointer: fine)').matches) input.current.focus()
  }, [])

  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight
  }, [messages, thinking])

  function submit(e) {
    e.preventDefault()
    if (!draft.trim() || thinking) return
    onAsk(draft.trim())
    setDraft('')
  }

  return (
    <motion.div
      id="guide"
      role="dialog"
      aria-label={`${GUIDE_NAME}, portfolio guide`}
      initial={{ opacity: 0, y: 16, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.96, transition: { duration: 0.15 } }}
      transition={{ duration: 0.35, ease: EASE }}
      className="fixed inset-x-4 bottom-20 z-50 flex h-[min(27rem,62svh)] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] sm:left-auto sm:right-6 sm:h-[min(30rem,calc(100svh-11rem))] sm:w-88"
    >
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <Robot size={32} busy={thinking} />
        <div>
          <p className="font-semibold text-heading">{GUIDE_NAME}</p>
          <p className="text-text-muted">Shahid's portfolio guide</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close guide"
          className="ml-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-text-muted transition-colors hover:bg-accent-bg hover:text-heading"
        >
          <X size={16} />
        </button>
      </div>

      {/* data-lenis-prevent: the wheel scrolls this list, not the page behind it. */}
      <ul
        ref={log}
        role="log"
        aria-label="Conversation"
        tabIndex={0}
        data-lenis-prevent
        className="flex flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain px-4 py-4"
      >
        {messages.map((m) => (
          <Message key={m.id} message={m} onLink={onLink} />
        ))}
        {thinking && <Thinking />}
      </ul>

      <div
        role="group"
        aria-label="Suggested questions"
        data-lenis-prevent
        className="flex shrink-0 gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:flex-wrap"
      >
        {SHORTCUTS.map((q) => (
          <button
            key={q}
            type="button"
            disabled={thinking}
            onClick={() => onAsk(q)}
            className="shrink-0 cursor-pointer rounded-full border border-border px-3 py-1.5 text-text transition-colors hover:border-accent-soft hover:text-heading"
          >
            {q}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="flex items-center gap-2 border-t border-border p-3">
        <div className="h-10 min-w-0 flex-1 overflow-hidden rounded-full border border-border bg-bg focus-within:border-accent-soft">
          {/* iPhones zoom the page when a field's text is under 16px, so on touch it is 16px, scaled down to look like 13px. */}
          <input
            ref={input}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={200}
            enterKeyHint="send"
            aria-label={`Ask ${GUIDE_NAME} about Shahid`}
            placeholder="Ask about Shahid's work"
            className="h-full w-full origin-left bg-transparent px-4 text-heading outline-none placeholder:text-text-muted pointer-coarse:w-[123.08%] pointer-coarse:scale-[0.8125] pointer-coarse:text-[1rem]"
          />
        </div>
        <button
          type="submit"
          aria-label="Send question"
          disabled={!draft.trim() || thinking}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-accent text-on-accent transition active:scale-95 disabled:cursor-default disabled:opacity-45"
        >
          <ArrowUp size={16} />
        </button>
      </form>
    </motion.div>
  )
}

/** Small robot in the corner that answers questions about Shahid from the site's own content. */
export default function Guide() {
  const reduceMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [hint, setHint] = useState(false)
  const [thinking, setThinking] = useState(false)
  const [messages, setMessages] = useState([{ id: 0, from: 'guide', ...GREETING }])
  const button = useRef(null)
  const timer = useRef(null)

  // One hello per visit, then it stays quiet.
  useEffect(() => {
    try {
      if (sessionStorage.getItem(HINT_KEY)) return
    } catch {
      return
    }
    const show = setTimeout(() => {
      setHint(true)
      sessionStorage.setItem(HINT_KEY, '1')
    }, 5000)
    const hide = setTimeout(() => setHint(false), 12000)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
    }
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function close() {
    setOpen(false)
    button.current.focus({ preventScroll: true })
  }

  function add(message) {
    setMessages((all) => [...all, { id: all.length, ...message }])
  }

  function reply(answer) {
    setThinking(true)
    timer.current = setTimeout(
      () => {
        setThinking(false)
        add({ from: 'guide', ...answer })
      },
      reduceMotion ? 0 : THINK_MS,
    )
  }

  function handleAsk(question) {
    add({ from: 'visitor', text: question })
    reply(ask(question))
  }

  function handleLink(link) {
    if (link.tour !== undefined) {
      if (!thinking) reply(tourStop(link.tour))
      return
    }
    // On phones the panel covers most of the page, so step aside to show the section.
    if (link.href.startsWith('#') && window.matchMedia('(max-width: 639px)').matches) setOpen(false)
  }

  return (
    <>
      <AnimatePresence>
        {open && <Panel messages={messages} thinking={thinking} onAsk={handleAsk} onLink={handleLink} onClose={close} />}
      </AnimatePresence>

      <AnimatePresence>
        {hint && !open && (
          <motion.p
            aria-hidden="true"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.3 }}
            className="pointer-events-none fixed bottom-20 right-6 z-50 origin-bottom-right rounded-2xl rounded-br-md border border-border bg-surface px-3.5 py-2 text-heading shadow-lg"
          >
            Hi! Ask me about Shahid.
          </motion.p>
        )}
      </AnimatePresence>

      <motion.button
        ref={button}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="guide"
        aria-label={open ? 'Close guide' : `Ask ${GUIDE_NAME}, the portfolio guide`}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, duration: 0.4, ease: 'backOut' }}
        whileHover={{ scale: 1.08, transition: { duration: 0.2 } }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-accent/50 bg-surface shadow-lg shadow-black/20"
      >
        <Robot size={28} busy={thinking} />
      </motion.button>
    </>
  )
}
