import type { ProjectArtworkKey } from '../data/portfolio'

interface ProjectArtworkProps {
  artwork: ProjectArtworkKey
  watermark: string
  index: string
}

export function ProjectArtwork({ artwork, watermark, index }: ProjectArtworkProps) {
  if (artwork === 'spendy') {
    return (
      <div className="relative flex h-[190px] w-full items-center justify-center overflow-hidden border-b border-border/70 bg-gradient-to-br from-[#D4F3E1] via-[#E8F8EE] to-[#C3EDD5] p-4 dark:bg-none dark:bg-[#11241B]">
        <span className="absolute left-4 top-3 font-mono text-[9.5px] font-semibold tracking-[0.8px] text-[#065F46] dark:text-[#7CE0A3]">
          ANDROID &amp; PWA / {index}
        </span>

        {/* Tilted editorial phone mockup — straightens & scales on hover (200ms) */}
        <div className="relative z-10 mt-3 w-[132px] rotate-[4deg] rounded-[18px] border-[4px] border-[#111827] bg-white px-2.5 pb-2.5 pt-4 shadow-[0_14px_30px_rgba(17,24,39,0.2)] transition-all duration-200 ease-out group-hover:rotate-[1deg] group-hover:scale-[1.05]">
          <div className="absolute left-1/2 top-1 h-1.5 w-8 -translate-x-1/2 rounded-b-md bg-[#111827]" />
          <p className="text-[10px] font-extrabold tracking-tight text-[#111827]">
            spendy<span className="text-[#16C75B]">.</span>
          </p>
          <p className="mt-1.5 text-[7px] font-medium text-slate-400">Safe-to-Spend</p>
          <p className="text-[11.5px] font-extrabold tracking-tight text-[#111827]">Rp 125.000</p>
          <div className="mt-2 flex h-8 items-end gap-1 rounded bg-[#EDF7F0] p-1">
            {[42, 68, 52, 92, 64, 76].map((h, i) => (
              <div
                key={i}
                className={`bar-breathe flex-1 rounded-xs ${i === 3 ? 'bg-[#16C75B]' : 'bg-[#16C75B]/35'}`}
                style={{ height: `${h}%`, animationDelay: `${i * 0.45}s` }}
              />
            ))}
          </div>
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 right-3 text-[34px] font-extrabold tracking-[-2.5px] text-white/75 dark:text-white/15"
        >
          {watermark}
        </span>
      </div>
    )
  }

  if (artwork === 'siap-markom') {
    return (
      <div className="relative flex h-[190px] w-full items-center justify-center overflow-hidden border-b border-border/70 bg-gradient-to-br from-[#D6E7E2] via-[#E9F3F0] to-[#C8DFD8] p-4 dark:bg-none dark:bg-[#131F24]">
        <span className="absolute left-4 top-3 font-mono text-[9.5px] font-semibold tracking-[0.8px] text-[#0F4C45] dark:text-[#8BC6BA]">
          ANALYTICS / {index}
        </span>

        {/* Tilted editorial dashboard window */}
        <div className="relative z-10 mt-3 w-[195px] -rotate-[3deg] rounded-xl border border-slate-900/15 bg-white p-3 shadow-[0_14px_30px_rgba(17,24,39,0.18)] transition-all duration-200 ease-out group-hover:-rotate-[1deg] group-hover:scale-[1.05]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
            <span className="text-[9px] font-extrabold text-[#111827]">SIAP Markom · PMB</span>
            <span className="rounded-full bg-[#16C75B]/20 px-1.5 py-0.5 text-[7px] font-bold text-[#0B873C]">
              5 Tahun
            </span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1">
            <div className="h-7 rounded bg-[#E8F6EE]" />
            <div className="h-7 rounded bg-[#DCF0E4]" />
            <div className="h-7 rounded bg-slate-100" />
          </div>
          <div className="mt-2 flex h-10 items-end gap-1 rounded bg-slate-50 p-1.5">
            {[45, 58, 70, 82, 95].map((h, i) => (
              <div
                key={i}
                className={`bar-breathe flex-1 rounded-t-xs ${i === 4 ? 'bg-[#16C75B]' : 'bg-[#111827]/20'}`}
                style={{ height: `${h}%`, animationDelay: `${i * 0.55}s` }}
              />
            ))}
          </div>
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 right-3 text-[34px] font-extrabold tracking-[-2.5px] text-white/75 dark:text-white/15"
        >
          {watermark}
        </span>
      </div>
    )
  }

  return (
    <div className="relative flex h-[190px] w-full items-center justify-center overflow-hidden border-b border-border/70 bg-gradient-to-br from-[#E6E9E0] via-[#F4F6F0] to-[#DAE3D5] p-4 dark:bg-none dark:bg-[#171C24]">
      <span className="absolute left-4 top-3 font-mono text-[9.5px] font-semibold tracking-[0.8px] text-[#334155] dark:text-[#A5B1AA]">
        OFFLINE PWA / {index}
      </span>

      {/* Tilted editorial stationery sheet */}
      <div className="relative z-10 mt-3 w-[185px] -rotate-[3deg] rounded-xl border border-slate-900/15 bg-white p-3.5 shadow-[0_14px_30px_rgba(17,24,39,0.18)] transition-all duration-200 ease-out group-hover:rotate-0 group-hover:scale-[1.05]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-extrabold text-[#111827]">Rutiva Notes</span>
          <span className="spin-slow text-[10px] font-bold text-[#0B873C]">✳</span>
        </div>
        <div className="mt-2.5 space-y-1.5">
          <div className="h-1.5 w-full rounded bg-slate-100" />
          <div className="h-1.5 w-5/6 rounded bg-slate-100" />
          <div className="h-1.5 w-3/5 rounded bg-[#DCFCE7]" />
        </div>
        <div className="mt-3 space-y-1 border-t border-slate-100 pt-2 font-mono text-[7.5px] text-[#0B873C]">
          <p>✓ PDF · DOCX · OCR Offline</p>
          <p>✓ Radar Deadline &amp; Kanban</p>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 right-3 text-[34px] font-extrabold tracking-[-2.5px] text-white/75 dark:text-white/15"
      >
        {watermark}
      </span>
    </div>
  )
}
