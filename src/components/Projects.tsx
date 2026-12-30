import { useEffect, useState } from 'react'
import { ArrowUpRight, BookOpen, Download, Lock, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { portfolio, type Lang, type ProjectData } from '../data/portfolio'
import { ProjectArtwork } from './ProjectArtwork'
import { LangText, Reveal } from './Reveal'

interface ProjectsProps {
  lang: Lang
}

export function Projects({ lang }: ProjectsProps) {
  const t = portfolio.ui[lang]
  const [selected, setSelected] = useState<ProjectData | null>(null)

  useEffect(() => {
    if (!selected) return undefined

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null)
      }
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selected])

  return (
    <section
      id="proyek"
      className="flex flex-col justify-center border-t border-border/60 py-12 sm:py-16 lg:min-h-[calc(100svh-67px)] lg:py-12"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-32px))] sm:w-[min(1160px,calc(100%-64px))]">
        <Reveal>
          <div className="mb-4 flex items-center gap-3 font-mono text-xs font-medium tracking-[1px] text-muted">
            <span className="text-accent-ink">02 /</span>
            <span>{t.projectsKicker}</span>
          </div>

          <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 sm:gap-4 lg:flex-row lg:items-end">
            <h2 className="text-[28px] font-bold leading-[1.12] tracking-[-0.035em] text-ink sm:text-[clamp(30px,3.8vw,46px)] sm:leading-[1.1] sm:tracking-[-0.04em]">
              <LangText lang={lang}>
                {t.projectsTitleStart}{' '}
                <em className="font-serif font-normal italic text-accent-ink">
                  {t.projectsTitleEm}
                </em>
              </LangText>
            </h2>
            <p className="max-w-[380px] text-sm leading-[1.7] text-muted lg:pb-1">
              <LangText lang={lang}>{t.projectsLead}</LangText>
            </p>
          </div>
        </Reveal>

        {/* 3-Column Breathable Showcase — entire card clickable for Case Study */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.projects.map((project, idx) => (
            <Reveal key={project.id} delay={0.07 * idx} className="h-full">
              <article
                role="button"
                tabIndex={0}
                onClick={() => setSelected(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setSelected(project)
                  }
                }}
                aria-label={`${project.title} — ${t.projectOpenHint}`}
                className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_1px_2px_rgba(17,24,39,0.04),0_12px_28px_-14px_rgba(17,24,39,0.12)] transition-all duration-200 ease-out hover:-translate-y-1 hover:border-accent/70 hover:shadow-[0_20px_38px_-16px_rgba(10,125,55,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:shadow-2xs dark:hover:shadow-md"
              >
                <div className="relative">
                  <ProjectArtwork artwork={project.artwork} />
                  {/* Hover hint pill (Enrico Deiana-inspired micro-interaction) */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-3 inline-flex translate-y-1 items-center gap-1 rounded-full bg-dark-panel/90 px-2.5 py-1 font-mono text-[9px] font-medium text-white opacity-0 shadow-sm backdrop-blur-xs transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <span>{t.projectOpenHint}</span>
                    <span>↗</span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.6px]">
                      <span
                        className={
                          project.isLive
                            ? 'rounded-full bg-accent px-2.5 py-0.5 font-bold text-[#111827]'
                            : 'font-semibold text-accent-ink'
                        }
                      >
                        {project.status[lang]}
                      </span>
                      <span className="font-medium text-muted">0{idx + 1}</span>
                    </div>

                    <h3 className="mt-3 text-xl font-extrabold tracking-[-0.03em] text-ink transition-colors duration-200 group-hover:text-accent-ink">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-[1.65] text-muted">
                      <LangText lang={lang}>{project.description[lang]}</LangText>
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-band/70 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-ink dark:bg-bg dark:text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3.5 border-t border-border pt-4">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-accent/15 px-3 py-1.5 text-[11px] font-bold text-accent-ink transition-colors duration-200 group-hover:bg-accent group-hover:text-[#111827]">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.projectCaseStudy}</span>
                    </span>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="group/link inline-flex items-center gap-1 text-[11.5px] font-extrabold text-ink transition-colors duration-200 hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <span>{project.liveLabel?.[lang]}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-accent-ink transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}

                    {project.secondaryUrl && (
                      <a
                        href={project.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted transition-colors duration-200 hover:text-ink"
                      >
                        <Download className="h-3 w-3" aria-hidden="true" />
                        <span>{project.secondaryLabel?.[lang]}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Case Study Modal with 3-Second Quick-Facts Strip (Tamara Sredojevic-inspired) */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[88svh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-surface p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.8px]">
                    <span className="text-muted">{selected.category[lang]}</span>
                    <span
                      className={
                        selected.isLive
                          ? 'rounded-full bg-accent px-2.5 py-0.5 font-bold text-[#111827]'
                          : 'font-medium text-accent-ink'
                      }
                    >
                      {selected.status[lang]}
                    </span>
                  </div>
                  <h3
                    id="case-study-title"
                    className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-3xl"
                  >
                    {selected.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label={t.caseLabels.close}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-bg text-ink transition-colors hover:border-accent hover:text-accent-ink cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* 3-Second Quick-Facts Strip */}
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                {selected.caseStudy.metrics.map((metric) => (
                  <div
                    key={metric.value}
                    className="rounded-xl border border-border bg-band px-3 py-3 text-center sm:px-4"
                  >
                    <p className="text-sm font-extrabold tracking-tight text-ink sm:text-base">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[9px] text-muted">
                      {metric.label[lang]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-bg p-4">
                  <p className="font-mono text-[9.5px] font-medium tracking-[1px] text-accent-ink">
                    01 · {t.caseLabels.problem}
                  </p>
                  <p className="mt-2 text-[13px] leading-[1.75] text-muted">
                    {selected.caseStudy.problem[lang]}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-bg p-4">
                  <p className="font-mono text-[9.5px] font-medium tracking-[1px] text-accent-ink">
                    02 · {t.caseLabels.solution}
                  </p>
                  <p className="mt-2 text-[13px] leading-[1.75] text-muted">
                    {selected.caseStudy.solution[lang]}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-bg p-4">
                  <p className="font-mono text-[9.5px] font-medium tracking-[1px] text-accent-ink">
                    03 · {t.caseLabels.contribution}
                  </p>
                  <p className="mt-2 text-[13px] leading-[1.75] text-muted">
                    {selected.caseStudy.contribution[lang]}
                  </p>
                </div>

                <div className="rounded-xl border border-accent/40 bg-accent/8 p-4">
                  <p className="font-mono text-[9.5px] font-medium tracking-[1px] text-accent-ink">
                    04 · {t.caseLabels.result}
                  </p>
                  <p className="mt-2 text-[13px] font-medium leading-[1.75] text-ink">
                    {selected.caseStudy.result[lang]}
                  </p>
                </div>
              </div>

              {selected.caseStudy.privacyNote && (
                <p className="mt-4 flex items-start gap-2 rounded-xl border border-border bg-band px-3.5 py-2.5 text-xs text-muted">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-ink" aria-hidden="true" />
                  <span>{selected.caseStudy.privacyNote[lang]}</span>
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-bg px-2 py-0.5 font-mono text-[9.5px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-bold text-[#111827] transition-colors hover:bg-accent-hover"
                    >
                      <span>{selected.liveLabel?.[lang]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {selected.secondaryUrl && (
                    <a
                      href={selected.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-bg px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{selected.secondaryLabel?.[lang]}</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
