import { useEffect, useState } from 'react'
import { FileText, Printer, Shield, X } from 'lucide-react'
import { portfolio, type Lang } from '../data/portfolio'

interface AtsResumeToolProps {
  lang: Lang
}

export function AtsResumeTool({ lang }: AtsResumeToolProps) {
  const [open, setOpen] = useState(false)
  const [phone, setPhone] = useState(() => import.meta.env.VITE_CV_PHONE || '')
  const [location, setLocation] = useState(
    () => import.meta.env.VITE_CV_LOCATION || 'Cikarang, Bekasi',
  )
  const [website, setWebsite] = useState(() => import.meta.env.VITE_CV_WEBSITE || '')
  const [gpa, setGpa] = useState(() => import.meta.env.VITE_CV_GPA || '')

  useEffect(() => {
    if (!open) return undefined
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open])

  const isId = lang === 'id'

  const contactParts = [
    location.trim(),
    portfolio.email,
    phone.trim(),
    portfolio.githubLabel,
    website.trim(),
  ].filter(Boolean)

  const atsSummary = isId
    ? 'Mahasiswa semester 5 Sistem Informasi Universitas Bina Sarana Informatika (UBSI) yang fokus membangun produk web dan mobile siap pakai. Berpengalaman memimpin organisasi (Ketua Umum HIMSI DPC Cikarang) dan magang di tim Marketing Communication BSI Cikarang, terbiasa menerjemahkan kebutuhan lapangan menjadi aplikasi fungsional.'
    : '5th-semester Information Systems student at Universitas Bina Sarana Informatika (UBSI) focused on shipping practical web and mobile applications. Experienced in student leadership (Chairman of HIMSI DPC Cikarang) and Marketing Communication internship at BSI Cikarang, translating operational needs into reliable software.'

  const resumeContent = (
    <div
      style={{
        fontFamily: 'Calibri, Arial, Helvetica, sans-serif',
        color: '#111111',
        backgroundColor: '#ffffff',
        fontSize: '9.5pt',
        lineHeight: 1.35,
      }}
    >
      {/* Header — Harvard ATS centered/clean block */}
      <header style={{ borderBottom: '1.5px solid #111111', paddingBottom: '7pt', marginBottom: '9pt' }}>
        <h1
          style={{
            margin: 0,
            fontSize: '16.5pt',
            fontWeight: 700,
            letterSpacing: '0.4px',
            textTransform: 'uppercase',
            color: '#111111',
          }}
        >
          {portfolio.name}
        </h1>
        <p style={{ margin: '2pt 0 0', fontSize: '9.5pt', fontWeight: 600, color: '#222222' }}>
          {isId
            ? 'Mahasiswa Sistem Informasi | Pengembangan Produk Digital, Web & Mobile'
            : 'Information Systems Student | Digital Product, Web & Mobile Development'}
        </p>
        <p style={{ margin: '3pt 0 0', fontSize: '8.8pt', color: '#333333' }}>
          {contactParts.join('  •  ')}
        </p>
      </header>

      {/* Summary */}
      <section style={{ marginBottom: '9pt' }}>
        <h2
          style={{
            margin: '0 0 4pt',
            fontSize: '9.5pt',
            fontWeight: 700,
            letterSpacing: '0.6px',
            textTransform: 'uppercase',
            borderBottom: '0.75px solid #999999',
            paddingBottom: '2pt',
            color: '#111111',
          }}
        >
          {isId ? 'Ringkasan Profil' : 'Professional Summary'}
        </h2>
        <p style={{ margin: 0, fontSize: '9.2pt', color: '#1a1a1a', textAlign: 'left' }}>
          {atsSummary}
        </p>
      </section>

      {/* Education */}
      <section style={{ marginBottom: '9pt' }}>
        <h2
          style={{
            margin: '0 0 4pt',
            fontSize: '9.5pt',
            fontWeight: 700,
            letterSpacing: '0.6px',
            textTransform: 'uppercase',
            borderBottom: '0.75px solid #999999',
            paddingBottom: '2pt',
            color: '#111111',
          }}
        >
          {isId ? 'Pendidikan' : 'Education'}
        </h2>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8pt' }}>
          <strong style={{ fontSize: '9.5pt', color: '#111111' }}>
            Universitas Bina Sarana Informatika (UBSI)
          </strong>
          <span style={{ fontSize: '8.8pt', color: '#333333', whiteSpace: 'nowrap' }}>
            {isId ? 'Semester 5 (Aktif)' : 'Semester 5 (Present)'}
          </span>
        </div>
        <p style={{ margin: '1pt 0 0', fontSize: '9pt', color: '#222222' }}>
          {isId ? 'Program Studi Sistem Informasi' : 'Information Systems'}
          {gpa.trim() ? `  |  ${isId ? 'IPK' : 'GPA'}: ${gpa.trim()}` : ''}
        </p>
      </section>

      {/* Experience */}
      <section style={{ marginBottom: '9pt' }}>
        <h2
          style={{
            margin: '0 0 5pt',
            fontSize: '9.5pt',
            fontWeight: 700,
            letterSpacing: '0.6px',
            textTransform: 'uppercase',
            borderBottom: '0.75px solid #999999',
            paddingBottom: '2pt',
            color: '#111111',
          }}
        >
          {isId ? 'Pengalaman' : 'Experience'}
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6.5pt' }}>
          {portfolio.experiences.map((exp) => (
            <div key={exp.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8pt' }}>
                <strong style={{ fontSize: '9.5pt', color: '#111111' }}>
                  {exp.role[lang]} — {exp.organization}
                </strong>
                <span style={{ fontSize: '8.8pt', color: '#333333', whiteSpace: 'nowrap' }}>
                  {exp.period[lang]}
                </span>
              </div>
              <ul
                style={{
                  margin: '2.5pt 0 0',
                  paddingLeft: '14pt',
                  listStyleType: 'disc',
                  fontSize: '9pt',
                  color: '#1a1a1a',
                }}
              >
                {exp.bullets[lang].map((bullet) => (
                  <li key={bullet} style={{ marginBottom: '1.5pt' }}>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Projects */}
      <section style={{ marginBottom: '9pt' }}>
        <h2
          style={{
            margin: '0 0 5pt',
            fontSize: '9.5pt',
            fontWeight: 700,
            letterSpacing: '0.6px',
            textTransform: 'uppercase',
            borderBottom: '0.75px solid #999999',
            paddingBottom: '2pt',
            color: '#111111',
          }}
        >
          {isId ? 'Proyek Pilihan' : 'Selected Projects'}
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6.5pt' }}>
          {portfolio.projects.map((project) => (
            <div key={project.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8pt' }}>
                <strong style={{ fontSize: '9.5pt', color: '#111111' }}>
                  {project.title}
                  <span style={{ fontWeight: 400, color: '#333333' }}>
                    {' '}
                    ({project.status[lang]})
                  </span>
                </strong>
                {project.liveUrl && (
                  <span style={{ fontSize: '8.5pt', color: '#333333', whiteSpace: 'nowrap' }}>
                    {project.liveUrl.replace(/^https?:\/\//, '')}
                  </span>
                )}
              </div>
              <p style={{ margin: '1pt 0 2pt', fontSize: '8.5pt', color: '#444444' }}>
                <strong>Stack:</strong> {project.stack.join(', ')}
              </p>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: '14pt',
                  listStyleType: 'disc',
                  fontSize: '9pt',
                  color: '#1a1a1a',
                }}
              >
                <li style={{ marginBottom: '1.5pt' }}>{project.caseStudy.solution[lang]}</li>
                <li>{project.caseStudy.result[lang]}</li>
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section>
        <h2
          style={{
            margin: '0 0 4pt',
            fontSize: '9.5pt',
            fontWeight: 700,
            letterSpacing: '0.6px',
            textTransform: 'uppercase',
            borderBottom: '0.75px solid #999999',
            paddingBottom: '2pt',
            color: '#111111',
          }}
        >
          {isId ? 'Keahlian' : 'Skills'}
        </h2>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', fontSize: '9pt', color: '#1a1a1a' }}>
          {portfolio.skills.map((group) => (
            <li key={group.index} style={{ marginBottom: '2pt' }}>
              <strong style={{ color: '#111111' }}>{group.title[lang]}:</strong> {group.items}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )

  return (
    <>
      {/* Local-only floating trigger button (desktop only so it never overlaps mobile UI) */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        title="Hanya tampil di mode lokal (localhost)"
        className="print:hidden fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full border border-border bg-dark-panel px-4 py-2.5 text-xs font-bold text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:border-accent md:inline-flex cursor-pointer"
      >
        <FileText className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        <span>{isId ? 'CV ATS (Lokal)' : 'ATS CV (Local)'}</span>
      </button>

      {/* Local-only configuration + live A4 preview modal */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pengaturan CV ATS Lokal"
          onClick={() => setOpen(false)}
          className="print:hidden fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90svh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-accent-ink">
                  <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>KHUSUS LOKAL · TIDAK IKUT KE PRODUKSI</span>
                </p>
                <h2 className="mt-0.5 text-lg font-extrabold text-ink">
                  {isId ? 'Pratinjau & Cetak CV ATS (1 Halaman A4)' : 'Preview & Print ATS Resume (1-Page A4)'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-bg text-ink hover:border-accent cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid flex-1 gap-5 overflow-y-auto p-6 lg:grid-cols-[270px_1fr]">
              {/* Left: Private fields */}
              <div className="space-y-3">
                <p className="text-xs leading-relaxed text-muted">
                  {isId
                    ? 'Isi data pribadi opsional sebelum cetak. Di jendela print pilih "Save as PDF", ukuran A4, dan matikan Headers & Footers.'
                    : 'Fill optional private details before printing. In the print dialog pick "Save as PDF", A4 size, and disable Headers & Footers.'}
                </p>

                <label className="block">
                  <span className="font-mono text-[10px] font-medium text-muted">
                    No. HP / WhatsApp (opsional)
                  </span>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+62 812-xxxx-xxxx"
                    className="mt-1 w-full rounded-xl border border-border bg-bg px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="font-mono text-[10px] font-medium text-muted">Domisili</span>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Cikarang, Bekasi"
                    className="mt-1 w-full rounded-xl border border-border bg-bg px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="font-mono text-[10px] font-medium text-muted">
                    Link Portofolio (opsional)
                  </span>
                  <input
                    type="text"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="fahri.pages.dev"
                    className="mt-1 w-full rounded-xl border border-border bg-bg px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="font-mono text-[10px] font-medium text-muted">
                    IPK (opsional, khusus CV)
                  </span>
                  <input
                    type="text"
                    value={gpa}
                    onChange={(e) => setGpa(e.target.value)}
                    placeholder="3,86 / 4,00"
                    className="mt-1 w-full rounded-xl border border-border bg-bg px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-bold text-[#111827] transition-colors hover:bg-accent-hover cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isId ? 'Cetak / Simpan PDF (ATS)' : 'Print / Save ATS PDF'}</span>
                </button>
              </div>

              {/* Right: Live A4 Paper Preview */}
              <div className="rounded-xl border border-border bg-band p-4">
                <div className="mx-auto max-w-[560px] rounded-md border border-slate-300 bg-white p-6 shadow-md">
                  {resumeContent}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dedicated print-only sheet */}
      <article id="ats-resume-sheet" className="hidden print:block">
        {resumeContent}
      </article>
    </>
  )
}
