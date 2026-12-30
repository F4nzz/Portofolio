import { portfolio, type Lang } from '../data/portfolio'
import { DrawLine, LangText, Reveal } from './Reveal'

interface AboutProps {
  lang: Lang
}

export function About({ lang }: AboutProps) {
  const t = portfolio.ui[lang]

  return (
    <section
      id="tentang"
      className="flex flex-col justify-center py-12 sm:py-16 lg:min-h-[calc(100svh-67px)] lg:py-12"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-32px))] sm:w-[min(1160px,calc(100%-64px))]">
        <Reveal>
          <div className="mb-6 flex items-center gap-3 font-mono text-xs font-medium tracking-[1px] text-muted sm:mb-10">
            <span className="text-accent-ink">01 /</span>
            <LangText lang={lang}>{t.aboutKicker}</LangText>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal delay={0.05}>
            <h2 className="text-[30px] font-bold leading-[1.12] tracking-[-0.035em] text-ink sm:text-[clamp(34px,4.5vw,56px)] sm:leading-[1.1] sm:tracking-[-0.04em]">
              <LangText lang={lang}>
                {t.aboutTitleStart}{' '}
                <em className="font-serif font-normal italic text-accent-ink">{t.aboutTitleEm}</em>
              </LangText>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="space-y-5 text-[15px] leading-[1.85] text-muted">
              {t.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>
                  <LangText lang={lang}>{paragraph}</LangText>
                </p>
              ))}
            </div>

            <DrawLine className="mt-9" delay={0.15} />

            <div className="grid gap-6 pt-6 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-[10.5px] font-medium tracking-[1px] text-accent-ink">
                  {t.factEduLabel}
                </span>
                <strong className="text-sm font-bold leading-relaxed text-ink">
                  {t.factEduTitle}
                </strong>
                <small className="text-xs text-muted">{t.factEduSub}</small>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-[10.5px] font-medium tracking-[1px] text-accent-ink">
                  {t.factStrengthLabel}
                </span>
                <strong className="text-sm font-bold leading-relaxed text-ink">
                  {t.factStrengthTitle}
                </strong>
                <small className="text-xs text-muted">{t.factStrengthSub}</small>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
