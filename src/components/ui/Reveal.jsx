import { motion } from 'framer-motion'

// Subtle scroll-reveal. Respects reduced-motion via CSS override in index.css.
export default function Reveal({ children, delay = 0, y = 18, className = '', as = 'div' }) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  )
}

// A small kicker/eyebrow label used above section headings.
export function Kicker({ children, className = '' }) {
  return (
    <span className={`kicker inline-flex items-center gap-2 ${className}`}>
      <span className="h-px w-6 bg-blue/60" aria-hidden="true" />
      {children}
    </span>
  )
}
