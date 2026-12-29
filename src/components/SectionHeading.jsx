import { motion } from 'motion/react'

const EASE = [0.16, 1, 0.3, 1]

/**
 * Section title whose words rise into place. The last `accentWords` words are set in the
 * italic accent type. `children` is an optional intro line.
 */
export default function SectionHeading({ title, accentWords = 1, children }) {
  const words = title.split(' ')

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
      className="mb-14"
    >
      <h2 className="text-lg font-semibold leading-[1.1] tracking-tight text-heading">
        <span className="sr-only">{title}</span>
        <span aria-hidden="true">
          {words.map((word, i) => (
            // The padding keeps descenders (g, y) and the italic's overhang inside the clipping box.
            <span key={i} className="-ml-[0.14em] mr-[0.1em] -mb-[0.24em] inline-block overflow-hidden px-[0.14em] pb-[0.24em] align-top">
              <motion.span
                variants={{ hidden: { y: '130%' }, show: { y: '0%', transition: { duration: 0.8, ease: EASE } } }}
                className={`inline-block ${i >= words.length - accentWords ? 'accent-type' : ''}`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </span>
      </h2>
      {children && (
        <motion.p
          variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
          className="mt-4 max-w-xl text-sm text-text-muted"
        >
          {children}
        </motion.p>
      )}
    </motion.div>
  )
}
