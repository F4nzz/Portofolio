import { portfolio, type Lang } from '../data/portfolio'
import { DrawLine, LangText, Reveal } from './Reveal'

interface ExperienceProps {
  lang: Lang
}

export function Experience({ lang }: ExperienceProps) {
  const t = portfolio.ui[lang]

  return (
    <section
      id="pengalaman"
      className="flex flex-col justify-center bg-band py-12 sm:py-16 lg:min-h-[calc(100svh-67px)] lg:py-12"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-32px))] sm:w-[min(1160px,calc(100%-64px))]">
        <Reveal>
          <div className="mb-6 flex items-center gap-3 font-mono text-xs font-medium tracking-[1px] text-muted sm:mb-8">
            <span className="text-accent-ink">03 /</span>
            <span>{t.expKicker}</span>
          </div>
        </Reveal>

        <DrawLine />

        <div>
          {portfolio.experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={0.08 * idx}>
              <article className="group grid gap-5 py-8 transition-transform duration-200 ease-out hover:translate-x-1 md:grid-cols-[185px_1fr_70px] md:gap-10">
                <div className="font-mono text-[11px] font-medium leading-[1.8] tracking-[0.6px] text-accent-ink">
                  <div>{exp.type[lang]}</div>
                  <div className="text-[11px] text-muted">{exp.period[lang]}</div>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-medium tracking-[0.9px] text-muted">
                    {exp.organization}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-bold tracking-[-0.03em] text-ink transition-colors duration-200 group-hover:text-accent-ink sm:text-[26px]">
                    <LangText lang={lang}>{exp.role[lang]}</LangText>
                  </h3>
                  <p className="mt-2.5 max-w-[660px] text-[14.5px] leading-[1.75] text-muted">
                    <LangText lang={lang}>{exp.summary[lang]}</LangText>
                  </p>

                  <ul className="mt-3.5 max-w-[680px] space-y-2 text-sm leading-[1.68] text-muted">
                    {exp.bullets[lang].map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <LangText lang={lang}>{bullet}</LangText>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[10.5px] font-medium text-ink transition-colors duration-200 group-hover:border-accent/50 dark:text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="hidden text-right font-serif text-[42px] leading-none text-ink/15 transition-colors duration-200 group-hover:text-accent-ink/70 dark:text-border md:block"
                >
                  {exp.index}
                </div>
              </article>
              <DrawLine delay={0.05 * idx} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
