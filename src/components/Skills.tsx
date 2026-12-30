import { portfolio, type Lang } from '../data/portfolio'
import { DrawLine, LangText, Reveal } from './Reveal'

interface SkillsProps {
  lang: Lang
}

export function Skills({ lang }: SkillsProps) {
  const t = portfolio.ui[lang]

  return (
    <section
      id="keahlian"
      className="flex flex-col justify-center py-12 sm:py-16 lg:min-h-[calc(100svh-67px)] lg:py-12"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-32px))] sm:w-[min(1160px,calc(100%-64px))]">
        <Reveal>
          <div className="mb-6 flex items-center gap-3 font-mono text-xs font-medium tracking-[1px] text-muted sm:mb-10">
            <span className="text-accent-ink">04 /</span>
            <span>{t.skillsKicker}</span>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal delay={0.05}>
            <h2 className="text-[30px] font-bold leading-[1.12] tracking-[-0.035em] text-ink sm:text-[clamp(34px,4.5vw,56px)] sm:leading-[1.1] sm:tracking-[-0.04em]">
              <LangText lang={lang}>
                {t.skillsTitleStart}{' '}
                <em className="font-serif font-normal italic text-accent-ink">
                  {t.skillsTitleEm}
                </em>
              </LangText>
            </h2>
          </Reveal>

          <div>
            <DrawLine />
            {portfolio.skills.map((group, idx) => (
              <Reveal key={group.index} delay={0.07 * idx}>
                <div className="group grid grid-cols-[36px_1fr] gap-4 py-6 transition-transform duration-200 ease-out hover:translate-x-1">
                  <span className="font-mono text-xs font-semibold text-accent-ink">
                    {group.index}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-ink transition-colors duration-200 group-hover:text-accent-ink">
                      <LangText lang={lang}>{group.title[lang]}</LangText>
                    </h3>
                    <p className="mt-1.5 text-sm leading-[1.75] text-muted">{group.items}</p>

                    {/* Evidence pills tying skills directly to real projects & roles */}
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-[10.5px] font-medium text-muted">
                        {t.skillsProofLabel}
                      </span>
                      {group.proof.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-emerald-700/25 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-accent-ink dark:border-accent/35 dark:bg-accent/10"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <DrawLine delay={0.04 * idx} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
