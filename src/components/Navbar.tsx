import { useState, type MouseEvent } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { navItems, portfolio, type Lang, type SectionId } from '../data/portfolio'
import type { Theme } from '../hooks/useTheme'

interface NavbarProps {
  activeSection: SectionId | null
  lang: Lang
  onToggleLang: () => void
  theme: Theme
  onToggleTheme: () => void
}

export function Navbar({
  activeSection,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const t = portfolio.ui[lang]

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  const handleMobileNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: SectionId,
  ) => {
    event.preventDefault()
    setMobileOpen(false)
    const target = document.getElementById(id)
    if (!target) return
    const headerOffset = 67
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset
    window.scrollTo({ top, behavior: 'smooth' })
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <header className="sticky top-0 z-50 bg-bg/92 shadow-[0_1px_0_rgba(17,24,39,0.06)] backdrop-blur-lg dark:shadow-none">
      {/* Live emerald scroll progress bar */}
      <div className="relative h-[3px] w-full bg-border/60" aria-hidden="true">
        <motion.div
          style={{ scaleX, transformOrigin: 'left' }}
          className="h-full w-full bg-gradient-to-r from-[#16C75B] via-[#4ADE80] to-[#16C75B]"
        />
      </div>

      <div className="mx-auto flex h-[64px] w-[min(1160px,calc(100%-32px))] items-center justify-between border-b border-border sm:w-[min(1160px,calc(100%-64px))]">
        <motion.a
          href="#beranda"
          whileHover={{ x: 2 }}
          transition={{ duration: 0.2 }}
          className="inline-flex items-center gap-2.5 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <img
            src="/favicon.png"
            alt="Logo FA Fahri Akbar Indratama"
            className="h-9 w-9 shrink-0 rounded-lg object-contain shadow-xs"
          />
          <span className="text-[10px] font-extrabold leading-[1.35] tracking-[1.2px]">
            {portfolio.shortName}
            <br />
            <small className="font-mono text-[8.5px] font-normal text-muted">{t.brandSub}</small>
          </span>
        </motion.a>

        {/* Desktop monospace nav with 250ms sliding emerald underline */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-2 font-mono text-xs font-medium tracking-[0.03em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isActive ? 'text-ink font-semibold' : 'text-muted hover:text-accent-ink'
                }`}
              >
                {item.label[lang]}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-underline"
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-accent"
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onToggleLang}
            aria-label={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
            className="inline-flex h-8 min-w-[54px] items-center justify-center overflow-hidden rounded-full border border-border bg-transparent px-3 font-mono text-[10.5px] font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={lang}
                initial={{ y: '120%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-120%' }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {lang === 'id' ? 'EN ↗' : 'ID ↗'}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ubah ke mode terang' : 'Ubah ke mode gelap'}
            title={theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
            className="inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-border bg-surface text-ink transition-colors duration-200 hover:border-accent hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ y: -14, opacity: 0, rotate: -45 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={{ y: 14, opacity: 0, rotate: 45 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink active:scale-95 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Overlay mobile navigation drawer (never shifts page height) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Navigasi seluler"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 right-0 top-full z-50 border-b border-border bg-bg/98 shadow-xl backdrop-blur-xl md:hidden"
          >
            <ul className="divide-y divide-border/60 px-5 py-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(event) => handleMobileNavClick(event, item.id)}
                      className={`flex min-h-[46px] items-center justify-between font-mono text-xs font-medium transition-colors ${
                        isActive ? 'text-accent-ink font-semibold' : 'text-ink/85 active:text-accent-ink'
                      }`}
                    >
                      <span>{item.label[lang]}</span>
                      {isActive && <span className="h-2 w-2 rounded-full bg-accent" />}
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
