import { useEffect, useRef, type ReactNode } from 'react'
import { motion } from 'motion/react'
import type { Lang } from '../data/portfolio'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function DrawLine({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: 'left' }}
      className={`h-px w-full bg-border ${className}`}
    />
  )
}

/**
 * Ultra-subtle instant glide when switching ID <-> EN.
 * Starts at opacity 0.72 (no blank flash, no wait delay) with a 3px micro-settle.
 */
export function LangText({
  lang,
  children,
  className = '',
}: {
  lang: Lang
  children: ReactNode
  className?: string
}) {
  const prevLang = useRef(lang)
  const switched = prevLang.current !== lang

  useEffect(() => {
    prevLang.current = lang
  }, [lang])

  return (
    <motion.span
      key={lang}
      initial={switched ? { opacity: 0.72, y: 3 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.span>
  )
}
