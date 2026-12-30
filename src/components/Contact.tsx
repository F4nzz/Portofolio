import { useRef, useState, type MouseEvent } from 'react'
import { Check, Copy } from 'lucide-react'
import { motion } from 'motion/react'
import { portfolio, type Lang } from '../data/portfolio'
import { LangText, Reveal } from './Reveal'

interface ContactProps {
  lang: Lang
}

export function Contact({ lang }: ContactProps) {
  const t = portfolio.ui[lang]
  const [copied, setCopied] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${portfolio.email}`
    }
  }

  return (
    <section
      id="kontak"
      className="flex flex-col justify-between border-t border-border/60 lg:min-h-[calc(100svh-67px)]"
    >
      <div className="mx-auto flex w-[min(1160px,calc(100%-32px))] flex-1 flex-col justify-center py-10 sm:w-[min(1160px,calc(100%-64px))]">
        <Reveal>
          <div className="mb-7 flex items-center gap-3 font-mono text-[11px] tracking-[1.2px] text-muted">
            <span className="text-accent-ink">05 /</span>
            <span>{t.contactKicker}</span>
          </div>

          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            className="group/contact relative overflow-hidden rounded-2xl bg-dark-panel px-5 py-9 text-white sm:px-14 sm:py-14"
          >
            {/* Subtle cursor-tracking emerald spotlight on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/contact:opacity-100 motion-reduce:hidden"
              style={{
                background:
                  'radial-gradient(24rem circle at var(--mx, 50%) var(--my, 50%), rgba(22, 199, 91, 0.16), transparent 65%)',
              }}
            />
            {/* Giant editorial watermark */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 right-[3%] select-none text-[210px] font-extrabold leading-none tracking-[-20px] text-white/[0.04] sm:text-[260px]"
            >
              FA.
            </span>

            <p className="relative z-10 flex items-center gap-2.5 font-mono text-[10px] tracking-[1.2px] text-white/65">
              <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center" aria-hidden="true">
                <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-accent" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>{t.contactEyebrow}</span>
            </p>

            <h2 className="relative z-10 mt-5 max-w-2xl text-[32px] font-bold leading-[1.1] tracking-[-0.035em] text-white sm:mt-6 sm:text-[clamp(36px,5.5vw,64px)] sm:leading-[1.08] sm:tracking-[-0.04em]">
              <LangText lang={lang}>
                {t.contactTitleStart}{' '}
                <em className="font-serif font-normal italic text-accent">{t.contactTitleEm}</em>
              </LangText>
            </h2>

            <div className="relative z-10 mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <motion.a
                href={`mailto:${portfolio.email}`}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-accent px-5 py-3 text-xs font-bold text-[#111827] shadow-[0_12px_28px_-10px_rgba(22,199,91,0.55)] hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto sm:text-sm"
              >
                <span className="truncate">{portfolio.email}</span>
                <span
                  aria-hidden="true"
                  className="inline-block shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.2 }}
                onClick={handleCopyEmail}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-mono text-[11px] text-white/90 transition-colors duration-200 hover:border-accent hover:text-accent sm:w-auto cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>{t.copiedEmail}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.copyEmail}</span>
                  </>
                )}
              </motion.button>
            </div>

            {/* Quick email subject chips (stacked label cleanly above chips on mobile) */}
            <div className="relative z-10 mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              <span className="font-mono text-[10px] text-white/55">{t.contactQuickLabel}</span>
              <div className="flex flex-wrap gap-2">
                {t.contactTopics.map((topic) => (
                  <a
                    key={topic.label}
                    href={`mailto:${portfolio.email}?subject=${encodeURIComponent(topic.subject)}`}
                    className="group inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[10px] text-white/85 transition-all duration-200 hover:border-accent hover:bg-accent/15 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span>{topic.label}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-10 flex flex-wrap gap-6 font-mono text-[11px] text-white/75">
              <a
                href={portfolio.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-accent"
              >
                GitHub ({portfolio.githubLabel}) ↗
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Footer anchored cleanly at the bottom of the final viewport */}
      <footer className="border-t border-border">
        <div className="mx-auto flex min-h-[70px] w-[min(1160px,calc(100%-32px))] flex-wrap items-center justify-between gap-4 py-4 font-mono text-[9.5px] tracking-[0.8px] text-muted sm:w-[min(1160px,calc(100%-64px))]">
          <a
            href="#beranda"
            aria-label="Kembali ke beranda"
            className="inline-flex items-center gap-2 transition-transform duration-200 hover:scale-105"
          >
            <img
              src="/favicon.png"
              alt="Logo FA"
              className="h-7 w-7 rounded-md object-contain"
            />
          </a>
          <span>
            © {new Date().getFullYear()} {portfolio.name.toUpperCase()}
          </span>
          <a href="#beranda" className="transition-colors duration-200 hover:text-accent-ink">
            {t.backTop}
          </a>
        </div>
      </footer>
    </section>
  )
}
