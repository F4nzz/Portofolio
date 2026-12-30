import type { ProjectArtworkKey } from '../data/portfolio'

interface ProjectArtworkProps {
  artwork: ProjectArtworkKey
  watermark: string
  index: string
}

export function ProjectArtwork({ artwork }: ProjectArtworkProps) {
  if (artwork === 'spendy') {
    return (
      <div className="relative h-[190px] w-full overflow-hidden border-b border-border/70 bg-[#071811]">
        <img
          src="/images/spendy-preview.jpg"
          alt="Pratinjau asli aplikasi Spendy dengan maskot Piko"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-200 ease-out group-hover:scale-[1.04]"
        />
      </div>
    )
  }

  if (artwork === 'siap-markom') {
    return (
      <div className="relative flex h-[190px] w-full items-center justify-between gap-2.5 overflow-hidden border-b border-border/70 bg-gradient-to-br from-[#07171A] via-[#0B2226] to-[#061316] px-3 py-3.5 text-white sm:gap-3 sm:px-4 sm:py-4">
        {/* Soft ambient glow matching Spendy banner depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#16C75B]/20 blur-2xl"
        />

        {/* Left brand & tagline column (mirrors Spendy's layout) */}
        <div className="relative z-10 flex min-w-0 flex-1 flex-col justify-between self-stretch py-0.5">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#16C75B]/30 bg-[#16C75B]/10 px-2 py-0.5 font-mono text-[7px] font-semibold tracking-[0.5px] text-[#67F59E] sm:text-[7.5px]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#16C75B]" />
              <span className="truncate">ANALITIK · BSI</span>
            </span>

            <p className="mt-2 text-[15px] font-extrabold leading-none tracking-[-0.03em] text-white sm:text-[17px]">
              SIAP<span className="text-[#16C75B]">.</span>
            </p>
            <p className="mt-1 text-[9.5px] font-bold leading-snug text-white/90 sm:text-[10.5px]">
              Tren PMB 5 Tahun &amp;{' '}
              <span className="text-[#16C75B]">Peta Wilayah.</span>
            </p>
          </div>

          <div className="mt-2 flex flex-wrap gap-1">
            <span className="rounded-md bg-[#16C75B] px-1.5 py-0.5 text-[7px] font-bold text-[#062012] sm:text-[7.5px]">
              5.000 Baris
            </span>
            <span className="rounded-md border border-white/15 bg-white/5 px-1.5 py-0.5 text-[7px] font-medium text-white/80 sm:text-[7.5px]">
              RBAC JWT
            </span>
            <span className="hidden rounded-md border border-white/15 bg-white/5 px-1.5 py-0.5 text-[7.5px] font-medium text-white/80 sm:inline-block">
              Leaflet
            </span>
          </div>
        </div>

        {/* Right dark-glass live analytics preview card */}
        <div className="relative z-10 w-[108px] shrink-0 rounded-xl border border-[#16C75B]/25 bg-[#0A1E21]/90 p-2 shadow-lg transition-transform duration-200 ease-out group-hover:scale-[1.04] sm:w-[124px] sm:p-2.5">
          <div className="flex items-center justify-between text-[7.5px]">
            <span className="font-mono text-white/60">TREN PMB</span>
            <span className="font-bold text-[#16C75B]">• LIVE</span>
          </div>
          <p className="mt-1 text-[13px] font-extrabold tracking-tight text-[#16C75B]">+18,4%</p>
          <div className="mt-2 flex h-11 items-end gap-1 rounded-md bg-white/5 p-1.5">
            {[42, 56, 68, 82, 96].map((h, i) => (
              <div
                key={i}
                className={`bar-breathe flex-1 rounded-t-xs ${i === 4 ? 'bg-[#16C75B]' : 'bg-[#16C75B]/40'}`}
                style={{ height: `${h}%`, animationDelay: `${i * 0.55}s` }}
              />
            ))}
          </div>
          <p className="mt-1.5 truncate font-mono text-[6.5px] text-white/55">
            Bekasi &amp; Karawang
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex h-[190px] w-full items-center justify-between gap-2 overflow-hidden border-b border-border/70 bg-gradient-to-br from-[#0A1224] via-[#101C36] to-[#080F1E] px-3 py-3.5 text-white sm:px-4 sm:py-4">
      {/* Soft cobalt ambient glow matching Noki */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#3B82F6]/25 blur-2xl"
      />

      {/* Left brand & tagline column (mirrors Spendy's layout) */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col justify-between self-stretch py-0.5">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#60A5FA]/30 bg-[#3B82F6]/15 px-2 py-0.5 font-mono text-[7px] font-semibold tracking-[0.5px] text-[#93C5FD] sm:text-[7.5px]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
            <span className="truncate">NOTES × NOKI</span>
          </span>

          <p className="mt-2 text-[15px] font-extrabold leading-none tracking-[-0.03em] text-white sm:text-[17px]">
            Rutiva<span className="text-[#60A5FA]">.</span>
          </p>
          <p className="mt-1 text-[9.5px] font-bold leading-snug text-white/90 sm:text-[10.5px]">
            Rapikan Chat, PDF &amp;{' '}
            <span className="text-[#60A5FA]">Deadline.</span>
          </p>
        </div>

        <div className="mt-2 flex flex-wrap gap-1">
          <span className="rounded-md bg-[#3B82F6] px-1.5 py-0.5 text-[7px] font-bold text-white sm:text-[7.5px]">
            100% Offline
          </span>
          <span className="rounded-md border border-white/15 bg-white/5 px-1.5 py-0.5 text-[7px] font-medium text-white/80 sm:text-[7.5px]">
            PDF · OCR
          </span>
          <span className="hidden rounded-md border border-white/15 bg-white/5 px-1.5 py-0.5 text-[7.5px] font-medium text-white/80 sm:inline-block">
            Kanban
          </span>
        </div>
      </div>

      {/* Right Noki mascot perched over dark-glass status card (exact Spendy mirror!) */}
      <div className="relative z-10 flex w-[108px] shrink-0 flex-col items-center transition-transform duration-200 ease-out group-hover:scale-[1.04] sm:w-[124px]">
        <img
          src="/images/noki-mascot.png"
          alt="Maskot Noki dari Rutiva Notes"
          loading="lazy"
          decoding="async"
          className="-mb-3 h-[72px] w-[72px] object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)] sm:h-[84px] sm:w-[84px]"
        />
        <div className="w-full rounded-xl border border-[#60A5FA]/25 bg-[#0D172E]/95 px-2 py-1.5 shadow-lg sm:px-2.5 sm:py-2">
          <div className="flex items-center justify-between text-[7px]">
            <span className="font-mono text-white/60">INBOX PINTAR</span>
            <span className="spin-slow font-bold text-[#60A5FA]">✳</span>
          </div>
          <p className="mt-0.5 text-[11px] font-extrabold text-[#93C5FD]">3 Deadline Rapi</p>
          <p className="truncate font-mono text-[6.5px] text-white/55">
            Link &amp; tugas otomatis
          </p>
        </div>
      </div>
    </div>
  )
}
