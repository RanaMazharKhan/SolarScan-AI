import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

// Scroll-reveal wrapper: fade-up once when the section enters the viewport.
export default function Reveal({ children, delay = 0, className, as = 'div' }) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] || motion.div
  if (reduce) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </MotionTag>
  )
}

export function Arrow() {
  return <span className="arrow" aria-hidden="true">↗</span>
}
