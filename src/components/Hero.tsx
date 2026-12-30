import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { portfolio, type Lang } from '../data/portfolio'
import { LangText } from './Reveal'

interface HeroProps {
  lang: Lang
}

const heroEase = [0.16, 1, 0.3, 1] as const

export function Hero({ lang }: HeroProps) {
  const t = portfolio.ui[lang]
  const heroRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -28])
  const portraitRotate = useTransform(scrollYProgress, [0, 1], [2, -1])
  const stampY = useTransform(scrollYProgress, [0, 1], [0, -48])
  const stampRotate = useTransform(scrollYProgress, [0, 1], [-7, -2])

  return (
    <section
      ref={heroRef}
      id="beranda"
      className="relative flex flex-col justify-between overflow-hidden lg:min-h-[calc(100svh-67px)]"
    >
      {/* Subtle dot grid + 12s ambient emerald gradient */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="hero-dots absolute inset-0" />
        <div className="hero-ambient absolute -inset-24" />
      </div>

      {/* Centered Hero Content */}
      <div className="mx-auto flex w-[min(1160px,calc(100%-32px))] flex-1 flex-col justify-center py-6 sm:w-[min(1160px,calc(100%-64px))] lg:py-6">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          {/* Left editorial copy */}
          <div>
            <div className="overflow-hidden">
              <motion.p
                initial={{ opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0, ease: heroEase }}
                className="flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[1px] text-muted"
              >
                <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center" aria-hidden="true">
                  <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-accent" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <LangText lang={lang}>{t.heroEyebrow}</LangText>
              </motion.p>
            </div>

            <h1 className="mt-4 max-w-[640px] text-[34px] font-bold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[clamp(38px,4.5vw,58px)] sm:leading-[1.06] sm:tracking-[-0.04em]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: heroEase }}
                >
                  <LangText lang={lang}>{t.heroTitleStart}</LangText>
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1.5">
                <motion.em
                  className="block font-serif font-normal italic text-accent-ink"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.18, ease: heroEase }}
                >
                  <LangText lang={lang}>{t.heroTitleEm}</LangText>
                </motion.em>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: heroEase }}
              className="mt-4 max-w-[520px] text-[15px] leading-[1.75] text-muted"
            >
              <LangText lang={lang}>{t.heroLead}</LangText>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: heroEase }}
              className="mt-6 flex flex-wrap items-center gap-3 sm:gap-5"
            >
              <motion.a
                href="#proyek"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2, ease: heroEase }}
                className="group inline-flex flex-1 items-center justify-center gap-4 rounded-xl bg-accent px-5 py-3 text-xs font-bold tracking-[0.02em] text-[#111827] shadow-[0_12px_28px_-10px_rgba(22,199,91,0.6)] hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:flex-none sm:gap-5"
              >
                <LangText lang={lang}>{t.heroCta}</LangText>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </motion.a>

              <motion.a
                href="#kontak"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 text-xs font-bold text-ink transition-colors duration-200 hover:border-accent hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:flex-none sm:border-0 sm:bg-transparent sm:px-1 sm:py-2"
              >
                <LangText lang={lang}>{t.heroSecondary}</LangText>
                <span className="text-accent-ink" aria-hidden="true">↓</span>
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.44, ease: heroEase }}
              className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] font-medium tracking-[0.5px] text-muted sm:mt-7 sm:gap-6 sm:text-[11px]"
            >
              {t.heroMeta.map((item, idx) => (
                <span key={item}>
                  <b className="mr-1.5 font-medium text-accent-ink">0{idx + 1}</b>
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right editorial portrait */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: heroEase }}
            className="relative mx-auto w-[min(80%,290px)] lg:mx-0 lg:mr-6 lg:w-full lg:max-w-[320px] lg:justify-self-end"
          >
            <motion.div
              style={{ y: portraitY, rotate: portraitRotate }}
              whileHover={{ rotate: 0, scale: 1.015 }}
              transition={{ duration: 0.25, ease: heroEase }}
              className="rounded-2xl border border-border bg-surface p-2.5 shadow-[0_24px_48px_-18px_rgba(17,24,39,0.20)] dark:shadow-[0_24px_48px_-18px_rgba(0,0,0,0.55)]"
            >
              <div className="overflow-hidden rounded-xl border border-black/5 bg-band dark:border-white/5">
                <img
                  src={portfolio.photo}
                  alt={portfolio.name}
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between px-1 pb-0.5 pt-2.5 font-mono text-[10px] font-medium tracking-[0.6px] text-muted">
                <span>FIG. 01</span>
                <span>{portfolio.name.toUpperCase()}</span>
              </div>
            </motion.div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 top-8 hidden font-mono text-[8px] tracking-[1.4px] text-muted [writing-mode:vertical-rl] sm:block"
            >
              {t.sideNote}
            </div>

            <motion.div
              aria-hidden="true"
              style={{ y: stampY, rotate: stampRotate }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.42, ease: heroEase }}
              className="pointer-events-none absolute -left-4 bottom-9 sm:-left-8"
            >
              <div className="stamp-float relative rounded-lg bg-accent px-3.5 py-2.5 text-[10.5px] font-extrabold leading-[1.25] tracking-[-0.02em] text-[#111827] shadow-[5px_5px_0_#111827] dark:shadow-[5px_5px_0_#000000]">
                <span className="spin-slow absolute right-2 top-1 text-[10px]">✳</span>
                {t.stamp.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom dark editorial quote strip anchored cleanly at the bottom of the Hero viewport */}
      <div className="border-y border-white/10 bg-dark-panel text-white">
        <div className="mx-auto flex w-[min(1160px,calc(100%-32px))] flex-col items-start justify-between gap-2 py-5 sm:w-[min(1160px,calc(100%-64px))] sm:py-4 md:flex-row md:items-center">
          <p className="max-w-[760px] font-serif text-[15px] italic leading-relaxed text-white/95 sm:text-lg">
            &ldquo;<LangText lang={lang}>{t.introQuote}</LangText>&rdquo;
          </p>
          <span className="shrink-0 font-mono text-[9.5px] tracking-[1.2px] text-white/60">
            — {portfolio.shortName}
          </span>
        </div>
      </div>
    </section>
  )
}
