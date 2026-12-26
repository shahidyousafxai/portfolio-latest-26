import { motion } from 'motion/react'

const EASE = [0.16, 1, 0.3, 1]

/** Section title whose words rise into place. `children` is an optional intro line. */
export default function SectionHeading({ title, children }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
      className="mb-14"
    >
      <h2 className="text-4xl font-semibold leading-[1.1] tracking-tight text-heading sm:text-6xl">
        <span className="sr-only">{title}</span>
        <span aria-hidden="true">
          {title.split(' ').map((word, i) => (
            // The padding keeps descenders (g, y) inside the clipping box.
            <span key={i} className="mr-[0.24em] -mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-top">
              <motion.span
                variants={{ hidden: { y: '120%' }, show: { y: '0%', transition: { duration: 0.8, ease: EASE } } }}
                className="inline-block"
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
          className="mt-4 max-w-xl text-lg text-text-muted"
        >
          {children}
        </motion.p>
      )}
    </motion.div>
  )
}
