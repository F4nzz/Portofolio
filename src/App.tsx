import { useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { About } from './components/About'
import { AtsResumeTool } from './components/AtsResumeTool'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { type Lang } from './data/portfolio'
import { useActiveSection } from './hooks/useActiveSection'
import { useTheme } from './hooks/useTheme'

export function App() {
  const { theme, toggleTheme } = useTheme()
  const activeSection = useActiveSection()
  const [lang, setLang] = useState<Lang>('id')

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-bg text-ink print:hidden">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#111827]"
        >
          Langsung ke konten utama
        </a>

        <Navbar
          activeSection={activeSection}
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'id' ? 'en' : 'id'))}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="konten-utama">
          <Hero lang={lang} />
          <About lang={lang} />
          <Projects lang={lang} />
          <Experience lang={lang} />
          <Skills lang={lang} />
          <Contact lang={lang} />
        </main>
      </div>

      {/* Strictly local-only ATS CV PDF exporter (tree-shaken out of production build) */}
      {import.meta.env.DEV && <AtsResumeTool lang={lang} />}
    </MotionConfig>
  )
}

export default App
