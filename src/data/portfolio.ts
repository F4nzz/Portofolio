export type Lang = 'id' | 'en'
export type SectionId = 'tentang' | 'proyek' | 'pengalaman' | 'keahlian' | 'kontak'
export type ProjectArtworkKey = 'spendy' | 'siap-markom' | 'rutiva'

export interface CaseStudyMetric {
  value: string
  label: Record<Lang, string>
}

export interface CaseStudyData {
  metrics: CaseStudyMetric[]
  problem: Record<Lang, string>
  solution: Record<Lang, string>
  contribution: Record<Lang, string>
  result: Record<Lang, string>
  privacyNote?: Record<Lang, string>
}

export interface ProjectData {
  id: string
  index: string
  category: Record<Lang, string>
  status: Record<Lang, string>
  isLive?: boolean
  title: string
  description: Record<Lang, string>
  stack: string[]
  artwork: ProjectArtworkKey
  watermark: string
  liveUrl?: string
  liveLabel?: Record<Lang, string>
  secondaryUrl?: string
  secondaryLabel?: Record<Lang, string>
  caseStudy: CaseStudyData
}

export interface ExperienceData {
  id: string
  index: string
  type: Record<Lang, string>
  period: Record<Lang, string>
  organization: string
  role: Record<Lang, string>
  summary: Record<Lang, string>
  bullets: Record<Lang, string[]>
  tags: string[]
}

export interface SkillGroupData {
  index: string
  title: Record<Lang, string>
  items: string
  proof: string[]
}

export const navItems: { id: SectionId; label: Record<Lang, string> }[] = [
  { id: 'tentang', label: { id: 'Tentang', en: 'About' } },
  { id: 'proyek', label: { id: 'Proyek', en: 'Projects' } },
  { id: 'pengalaman', label: { id: 'Pengalaman', en: 'Experience' } },
  { id: 'keahlian', label: { id: 'Keahlian', en: 'Skills' } },
  { id: 'kontak', label: { id: 'Kontak', en: 'Contact' } },
]

export const portfolio = {
  name: 'Fahri Akbar Indratama',
  shortName: 'FAHRI AKBAR',
  email: 'fahriakbarindratama@gmail.com',
  githubUrl: 'https://github.com/F4nzz',
  githubLabel: 'github.com/F4nzz',
  photo: '/images/fahri.jpg',

  ui: {
    id: {
      brandSub: 'PORTOFOLIO',
      heroEyebrow: 'SISTEM INFORMASI UBSI · SEMESTER 5',
      heroTitleStart: 'Membangun produk digital yang',
      heroTitleEm: 'benar-benar dipakai.',
      heroLead:
        'Halo, saya Fahri Akbar Indratama. Saya membuat aplikasi web dan mobile, mengelola sistem informasi kampus, serta aktif di organisasi dan tim komunikasi pemasaran.',
      heroCta: 'Lihat proyek',
      heroSecondary: 'Kontak',
      heroMeta: ['PRODUK DIGITAL', 'SISTEM INFORMASI', 'KOMUNIKASI'],
      sideNote: 'UBSI · SISTEM INFORMASI · SEMESTER 5',
      stamp: ['THINK', 'MAKE', 'IMPACT'],
      introQuote:
        'Aplikasi yang bagus bukan yang paling rumit fiturnya, tapi yang langsung membantu saat dipakai.',
      aboutKicker: 'TENTANG SAYA',
      aboutTitleStart: 'Berawal dari masalah',
      aboutTitleEm: 'sehari-hari.',
      aboutParagraphs: [
        'Saya mahasiswa semester 5 Sistem Informasi di Universitas Bina Sarana Informatika (UBSI). Sebagian besar proyek yang saya buat berangkat dari hal sederhana yang saya temui sendiri, lalu saya bangun jadi aplikasi web atau mobile yang siap pakai.',
        'Di luar membuat aplikasi, saya menjabat sebagai Ketua Umum HIMSI DPC Cikarang (2026/2027) dan sedang magang di tim Marketing Communication BSI Cikarang. Dari sana saya terbiasa bekerja dengan banyak orang dan melihat masalah dari sudut pandang pengguna.',
      ],
      factEduLabel: 'PENDIDIKAN',
      factEduTitle: 'Universitas Bina Sarana Informatika',
      factEduSub: 'Sistem Informasi · Semester 5',
      factStrengthLabel: 'KARAKTER KERJA',
      factStrengthTitle: 'Kreatif · Analitis · Kolaboratif',
      factStrengthSub: 'Teknologi, produk digital, dan komunikasi',
      projectsKicker: 'PROYEK PILIHAN',
      projectsTitleStart: 'Beberapa hal yang',
      projectsTitleEm: 'sudah saya buat.',
      projectsLead:
        'Mulai dari aplikasi keuangan pribadi sampai web analitik untuk kebutuhan kampus. Klik Studi Kasus untuk melihat ceritanya.',
      projectCaseStudy: 'Studi Kasus',
      projectOpenHint: 'Buka Studi Kasus',
      caseLabels: {
        problem: 'MASALAH',
        solution: 'YANG SAYA BUAT',
        contribution: 'PERAN SAYA',
        result: 'HASIL',
        close: 'Tutup',
      },
      expKicker: 'PENGALAMAN',
      skillsKicker: 'KEAHLIAN',
      skillsTitleStart: 'Alat dan hal yang',
      skillsTitleEm: 'biasa saya kerjakan.',
      skillsProofLabel: 'Dipakai di:',
      contactKicker: 'KONTAK',
      contactEyebrow: 'TERBUKA UNTUK MAGANG, KERJA, DAN KOLABORASI',
      contactTitleStart: 'Tertarik bekerja sama?',
      contactTitleEm: 'Mari kita ngobrol.',
      contactQuickLabel: 'Atau pilih topik cepat:',
      contactTopics: [
        { label: 'Tawaran Magang', subject: 'Tawaran Magang untuk Fahri Akbar Indratama' },
        { label: 'Diskusi Proyek', subject: 'Diskusi Proyek Web / Mobile' },
        { label: 'Kolaborasi', subject: 'Ajakan Kolaborasi dengan Fahri' },
      ],
      copyEmail: 'Salin Email',
      copiedEmail: 'Email disalin',
      backTop: 'KEMBALI KE ATAS ↑',
    },
    en: {
      brandSub: 'PORTFOLIO',
      heroEyebrow: 'UBSI INFORMATION SYSTEMS · SEMESTER 5',
      heroTitleStart: 'Building digital products people',
      heroTitleEm: 'actually use.',
      heroLead:
        "Hi, I'm Fahri Akbar Indratama. I build web and mobile apps, work on campus information systems, and stay active in student leadership and marketing communication.",
      heroCta: 'View projects',
      heroSecondary: 'Contact',
      heroMeta: ['DIGITAL PRODUCTS', 'INFORMATION SYSTEMS', 'COMMUNICATION'],
      sideNote: 'UBSI · INFORMATION SYSTEMS · SEMESTER 5',
      stamp: ['THINK', 'MAKE', 'IMPACT'],
      introQuote:
        "Good software isn't about having the most features. It's about genuinely helping the person using it.",
      aboutKicker: 'ABOUT ME',
      aboutTitleStart: 'Starting from',
      aboutTitleEm: 'everyday problems.',
      aboutParagraphs: [
        'I am a 5th-semester Information Systems student at Universitas Bina Sarana Informatika (UBSI). Most of my projects start from small, real problems I run into myself, which I then turn into working web or mobile apps.',
        'Outside of building software, I serve as Chairman of HIMSI DPC Cikarang (2026/2027) and intern with the Marketing Communication team at BSI Cikarang. Those roles taught me how to work across teams and look at products from a real user perspective.',
      ],
      factEduLabel: 'EDUCATION',
      factEduTitle: 'Universitas Bina Sarana Informatika',
      factEduSub: 'Information Systems · Semester 5',
      factStrengthLabel: 'HOW I WORK',
      factStrengthTitle: 'Creative · Analytical · Collaborative',
      factStrengthSub: 'Technology, digital products, and communication',
      projectsKicker: 'SELECTED PROJECTS',
      projectsTitleStart: 'A few things',
      projectsTitleEm: 'I have built.',
      projectsLead:
        'From a personal finance app to a campus analytics web tool. Click any card to open its Case Study.',
      projectCaseStudy: 'Case Study',
      projectOpenHint: 'Open Case Study',
      caseLabels: {
        problem: 'PROBLEM',
        solution: 'WHAT I BUILT',
        contribution: 'MY ROLE',
        result: 'OUTCOME',
        close: 'Close',
      },
      expKicker: 'EXPERIENCE',
      skillsKicker: 'SKILLS',
      skillsTitleStart: 'Tools and work I',
      skillsTitleEm: 'use regularly.',
      skillsProofLabel: 'Used in:',
      contactKicker: 'CONTACT',
      contactEyebrow: 'OPEN FOR INTERNSHIPS, ROLES, AND COLLABORATION',
      contactTitleStart: 'Want to work together?',
      contactTitleEm: "Let's talk.",
      contactQuickLabel: 'Or pick a quick topic:',
      contactTopics: [
        { label: 'Internship', subject: 'Internship Opportunity for Fahri Akbar Indratama' },
        { label: 'Project Inquiry', subject: 'Web / Mobile Project Discussion' },
        { label: 'Collaboration', subject: 'Collaboration Inquiry' },
      ],
      copyEmail: 'Copy Email',
      copiedEmail: 'Email copied',
      backTop: 'BACK TO TOP ↑',
    },
  },

  projects: [
    {
      id: 'spendy',
      index: '01',
      category: { id: '01 · PWA & ANDROID', en: '01 · PWA & ANDROID' },
      status: { id: 'LIVE · v2.16.3', en: 'LIVE · v2.16.3' },
      isLive: true,
      title: 'Spendy',
      description: {
        id: 'Aplikasi catatan keuangan offline untuk web dan Android dengan input cepat dan scan struk.',
        en: 'An offline-first personal finance app for web and Android with quick entry and receipt scanning.',
      },
      stack: ['React 19', 'Tailwind v4', 'Dexie.js', 'Supabase', 'Groq AI'],
      artwork: 'spendy',
      watermark: 'spendy.',
      liveUrl: 'https://spendy-df3.pages.dev',
      liveLabel: { id: 'Buka Web', en: 'Live App' },
      secondaryUrl: 'https://spendy-df3.pages.dev/Spendy.apk',
      secondaryLabel: { id: 'APK', en: 'APK' },
      caseStudy: {
        metrics: [
          { value: 'v2.16.3', label: { id: 'Status Rilis Live', en: 'Live Release' } },
          { value: '21 / 21', label: { id: 'Unit Test Lolos', en: 'Unit Tests Passing' } },
          { value: 'Web & APK', label: { id: 'PWA Offline-First', en: 'Offline-First PWA' } },
        ],
        problem: {
          id: 'Banyak aplikasi keuangan terlalu banyak langkah saat input, jadi orang cepat malas mencatat pengeluaran harian dan tidak tahu pos mana yang paling boros.',
          en: 'Most finance apps take too many taps to log a purchase, so people stop tracking after a few days and lose sight of where their money goes.',
        },
        solution: {
          id: 'Saya buat aplikasi PWA dan Android yang jalan penuh tanpa internet (IndexedDB). Pengguna bisa input lewat numpad cepat, ketik satu baris, atau foto struk, plus ada saran hemat memakai metode SAW.',
          en: 'I built an offline-first PWA and Android app powered by IndexedDB. Users can log via a fast numpad, single-line text, or receipt photos, backed by SAW-based saving recommendations.',
        },
        contribution: {
          id: 'Dikerjakan sendiri dari awal: ide produk, tampilan, penyimpanan lokal, sinkronisasi Supabase, scan struk AI, unit test, sampai rilis ke Cloudflare Pages dan APK Android.',
          en: 'Built solo from scratch: product design, UI, local storage, Supabase sync, AI receipt scanning, unit tests, and deployment to Cloudflare Pages and Android APK.',
        },
        result: {
          id: 'Sudah online di versi v2.16.3 (web dan APK Android bisa langsung dicoba), dengan 21 dari 21 unit test lolos.',
          en: 'Live at v2.16.3 on both web and Android APK, with all 21 unit tests passing.',
        },
      },
    },
    {
      id: 'siap-markom',
      index: '02',
      category: { id: '02 · SISTEM KAMPUS', en: '02 · CAMPUS SYSTEM' },
      status: { id: 'INTERNAL · BSI', en: 'INTERNAL · BSI' },
      title: 'SIAP Markom',
      description: {
        id: 'Web analitik promosi kampus dengan tren 5 tahun, peta sebaran wilayah, dan impor Excel massal.',
        en: 'A campus promotion analytics web app with 5-year trends, district maps, and bulk Excel imports.',
      },
      stack: ['React', 'Express.js', 'MySQL', 'Chart.js', 'Leaflet'],
      artwork: 'siap-markom',
      watermark: 'SIAP.',
      caseStudy: {
        metrics: [
          { value: '5.000 baris', label: { id: 'Impor Excel / CSV', en: 'Excel / CSV Import' } },
          { value: '2 Role', label: { id: 'Akses RBAC JWT', en: 'JWT RBAC Roles' } },
          { value: '6 Grafik + Peta', label: { id: 'Chart.js & Leaflet', en: 'Chart.js & Leaflet' } },
        ],
        problem: {
          id: 'Data mahasiswa baru, daftar sekolah mitra, dan riwayat kunjungan promosi sebelumnya masih terpisah di file spreadsheet, sehingga rekap dan evaluasi makan waktu.',
          en: 'Enrollment records, partner school lists, and outreach visits were kept in separate spreadsheets, making recaps and evaluations slow.',
        },
        solution: {
          id: 'Saya bangun web internal memakai React, Express.js, dan MySQL dengan grafik tren 5 tahun, peta sebaran kecamatan (Leaflet), impor Excel sampai 5.000 baris, dan login terpisah untuk Staf Markom serta Kepala Kampus.',
          en: 'I built an internal web app using React, Express.js, and MySQL with 5-year trend charts, Leaflet district maps, 5,000-row Excel imports, and separate access for Markom staff and Campus Leadership.',
        },
        contribution: {
          id: 'Merapikan kebutuhan dari tim lapangan, merancang database dan API Express dengan autentikasi JWT, lalu membangun tampilan dashboard serta ekspor laporan PDF dan Excel.',
          en: 'Translated field team needs into a database schema and JWT-protected Express API, then built the analytics dashboard and PDF/Excel report exports.',
        },
        result: {
          id: 'Tim Markom dan pimpinan kampus bisa memantau tren pendaftar, sekolah yang belum dikunjungi, dan perbandingan tiap periode dari satu halaman.',
          en: 'Markom staff and campus leadership can now monitor enrollment trends, unvisited schools, and period comparisons in one place.',
        },
        privacyNote: {
          id: 'Kode sumber dan data kampus tidak dibuka ke publik untuk menjaga privasi internal BSI Cikarang.',
          en: 'Source code and institutional data are kept private to protect BSI Cikarang internal confidentiality.',
        },
      },
    },
    {
      id: 'rutiva-notes',
      index: '03',
      category: { id: '03 · PRODUKTIVITAS', en: '03 · PRODUCTIVITY' },
      status: { id: 'DALAM PENGEMBANGAN', en: 'IN DEVELOPMENT' },
      title: 'Rutiva Notes',
      description: {
        id: 'Aplikasi catatan offline yang merapikan teks chat, PDF, Word, dan foto jadi deadline serta link.',
        en: 'An offline notes app that turns chat text, PDFs, Word docs, and photos into deadlines and links.',
      },
      stack: ['React 19', 'Tailwind v4', 'Dexie.js', 'pdfjs-dist', 'Tesseract.js'],
      artwork: 'rutiva',
      watermark: 'rutiva.',
      caseStudy: {
        metrics: [
          { value: '100% Offline', label: { id: 'IndexedDB Lokal', en: 'Local IndexedDB' } },
          { value: 'PDF · DOCX · OCR', label: { id: 'Impor Pintar', en: 'Smart Import' } },
          { value: 'PWA', label: { id: 'Mobile-First', en: 'Mobile-First' } },
        ],
        problem: {
          id: 'Banyak mahasiswa memakai chat WhatsApp ke nomor sendiri untuk menyimpan link tugas dan jadwal. Lama-lama menumpuk, link tenggelam, dan deadline sering lupa.',
          en: 'Many students message themselves on WhatsApp to save links and deadlines. Over time, links get buried and due dates slip through.',
        },
        solution: {
          id: 'Saya merancang aplikasi catatan yang jalan 100% offline. Cukup tempel teks atau unggah PDF, Word, maupun foto, lalu aplikasi otomatis memisahkan deadline, link penting, dan checklist tugas.',
          en: 'I am designing a 100% offline notes app where pasting text or uploading PDFs, Word files, or photos automatically extracts deadlines, key links, and task checklists.',
        },
        contribution: {
          id: 'Menyusun desain produk, tampilan bergaya buku catatan, pembaca file PDF/DOCX/OCR langsung di browser tanpa server, serta antarmuka mobile.',
          en: 'Created the product spec, stationery-inspired UI, in-browser PDF/DOCX/OCR parsing without a backend server, and mobile-first layout.',
        },
        result: {
          id: 'Fitur inti dan pembaca dokumen lokal sudah jalan di tahap pengembangan. Saat ini fokus merapikan pengalaman di HP sebelum dirilis.',
          en: 'Core note-taking and local document parsing are working in development, with current focus on polishing mobile usability before release.',
        },
      },
    },
  ] satisfies ProjectData[],

  experiences: [
    {
      id: 'himsi',
      index: '01',
      type: { id: 'ORGANISASI', en: 'ORGANIZATION' },
      period: { id: '2026 — 2027', en: '2026 — 2027' },
      organization: 'HIMSI DPC CIKARANG',
      role: { id: 'Ketua Umum HIMSI', en: 'Chairman of HIMSI' },
      summary: {
        id: 'Memimpin jalannya Himpunan Mahasiswa Sistem Informasi DPC Cikarang bersama jajaran pengurus lintas divisi.',
        en: 'Leading the Information Systems Student Association (DPC Cikarang) alongside officers across divisions.',
      },
      bullets: {
        id: [
          'Mengoordinasikan pengurus inti dan seluruh divisi agar program kerja berjalan sesuai rencana.',
          'Menyusun prioritas kegiatan tahunan dan memantau progres tiap program bersama tim.',
          'Menjadi penghubung komunikasi antara mahasiswa dan pihak kampus.',
        ],
        en: [
          'Coordinating core officers and divisions to keep student programs on track.',
          'Setting annual priorities and reviewing progress with each division.',
          'Serving as the main communication bridge between students and the university.',
        ],
      },
      tags: ['Leadership', 'Koordinasi Tim', 'Organisasi'],
    },
    {
      id: 'marcom',
      index: '02',
      type: { id: 'MAGANG', en: 'INTERNSHIP' },
      period: { id: '29 Des 2025 — Sekarang', en: 'Dec 29, 2025 — Present' },
      organization: 'UNIVERSITAS BSI CIKARANG',
      role: { id: 'Marketing Communication Intern', en: 'Marketing Communication Intern' },
      summary: {
        id: 'Membantu kegiatan promosi kampus, sosialisasi ke sekolah mitra, dan komunikasi dengan calon mahasiswa.',
        en: 'Supporting campus outreach, partner school visits, and communication with prospective students.',
      },
      bullets: {
        id: [
          'Ikut melakukan sosialisasi kampus dan program studi langsung ke sekolah-sekolah mitra.',
          'Melakukan follow up calon mahasiswa untuk membantu proses informasi dan pendaftaran.',
          'Membantu kebutuhan publikasi tim serta membangun web bantu analitik promosi (SIAP Markom).',
        ],
        en: [
          'Visiting partner high schools to introduce campus programs directly to students.',
          'Following up with prospective students to answer questions and support admissions.',
          'Helping with team publications and building an internal promotion analytics web tool (SIAP Markom).',
        ],
      },
      tags: ['Sosialisasi Sekolah', 'Follow Up', 'Marketing Communication'],
    },
  ] satisfies ExperienceData[],

  skills: [
    {
      index: '01',
      title: { id: 'Pengembangan Web & Mobile', en: 'Web & Mobile Development' },
      items: 'React 19, TypeScript, JavaScript, Tailwind CSS, Vite, PWA & Android TWA, Flutter',
      proof: ['Spendy (Live)', 'SIAP Markom', 'Rutiva Notes'],
    },
    {
      index: '02',
      title: { id: 'Backend, Database & Data', en: 'Backend, Database & Data' },
      items: 'Express.js, MySQL, Sequelize, Supabase, IndexedDB (Dexie.js), Chart.js, Leaflet',
      proof: ['SIAP Markom', 'Spendy'],
    },
    {
      index: '03',
      title: { id: 'Produk, Komunikasi & Alur Kerja', en: 'Product, Communication & Workflow' },
      items: 'Analisis Kebutuhan, Desain Produk, AI-Assisted Prototyping, Marketing Communication, Leadership',
      proof: ['HIMSI DPC Cikarang', 'Magang BSI Cikarang', 'Spendy'],
    },
  ] satisfies SkillGroupData[],
}
