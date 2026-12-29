# Fahri Akbar Indratama — Personal Portfolio

Website portofolio personal satu halaman (*single-page*) bergaya **Editorial Modern** yang dirancang untuk menampilkan profil, karya pilihan, pengalaman organisasi/magang, kompetensi, dan kontak secara ringkas, cepat, dan siap dibagikan untuk melamar magang maupun kerja.

---

## 1. Gambaran Umum & Visualisasi Alur Halaman

Setiap bagian (*section*) dirancang mengisi **1 layar penuh di desktop (`lg:min-h-[calc(100svh-67px)]`)** secara simetris agar fokus tertuju utuh pada satu bagian, sementara di **HP/tablet mengalir natural mengikuti tinggi konten** agar tetap nyaman digulir.

```mermaid
flowchart TD
    Nav["Sticky Header (67px)<br/>Live Scroll Progress Bar · Nav ID/EN · Mode Terang/Gelap"]
    Hero["Beranda (Hero · 100svh)<br/>Judul Editorial · Foto Rotasi + Stamp · Pita Kutipan Gelap"]
    S1["01 / Tentang Saya<br/>Profil UBSI Semester 5 · Kekuatan Utama"]
    S2["02 / Karya Terpilih<br/>3 Kolom Showcase: Spendy (Live) · SIAP Markom · Rutiva Notes"]
    S3["03 / Pengalaman<br/>Daftar Bernomor: Ketua Umum HIMSI · Magang Marcom BSI"]
    S4["04 / Kompetensi<br/>Web & Mobile · Backend & Offline-First · AI-Assisted Workflow"]
    S5["05 / Kontak & Footer<br/>Blok Gelap Watermark FA. · Email + Salin · GitHub"]

    Nav --> Hero --> S1 --> S2 --> S3 --> S4 --> S5
```

---

## 2. Arsitektur Komponen & Alur Data

Seluruh teks bilingual (**Indonesia & Inggris**), daftar proyek, pengalaman, dan tautan dipusatkan di satu file data (`src/data/portfolio.ts`) agar mudah diperbarui tanpa menyentuh kode tata letak.

```mermaid
flowchart LR
    Data["src/data/portfolio.ts<br/>(Single Source of Truth ID/EN)"]
    Theme["useTheme.ts<br/>(Light/Dark + localStorage)"]
    Active["useActiveSection.ts<br/>(IntersectionObserver)"]
    App["App.tsx<br/>(MotionConfig reducedMotion='user')"]

    Data --> App
    Theme --> App
    Active --> App

    App --> Navbar["Navbar.tsx"]
    App --> Hero["Hero.tsx"]
    App --> About["About.tsx"]
    App --> Projects["Projects.tsx + ProjectArtwork.tsx"]
    App --> Experience["Experience.tsx"]
    App --> Skills["Skills.tsx"]
    App --> Contact["Contact.tsx"]
```

---

## 3. Sistem Desain & Visual

### Palet Warna
| Token | Mode Terang | Mode Gelap | Fungsi |
| :--- | :---: | :---: | :--- |
| `bg` | `#FAFAF8` | `#0D1017` | Latar utama halaman (putih hangat / gelap pekat) |
| `surface` | `#FFFFFF` | `#141924` | Permukaan kartu & bingkai foto |
| `band` | `#F1F2EE` | `#111621` | Latar pembeda bagian *Pengalaman* |
| `ink` | `#0F172A` | `#F3F4F6` | Teks utama kontras tinggi |
| `muted` | `#334155` | `#9AA4B2` | Teks deskripsi & metadata |
| `accent` | `#16C75B` | `#16C75B` | Warna aksen emerald (teks di atas aksen selalu gelap `#111827`) |
| `accent-ink` | `#047857` | `#16C75B` | Warna teks aksen & tautan agar kontras tetap aman di mode terang |
| `dark-panel` | `#111827` | `#151C2A` | Pita kutipan Hero & blok utama Kontak |

### Tipografi
- **Display & Body (`Plus Jakarta Sans`):** Judul utama tegas dengan *letter-spacing* rapat dan teks isi yang mudah dipindai.
- **Editorial Accent (`Georgia`, italic serif):** Penekanan pada frasa kunci di setiap judul bagian dan kutipan.
- **Label & Metadata (`DM Mono`):** Penomoran bagian (`01 /`–`05 /`), navigasi, tag teknologi, dan indeks pengalaman.

---

## 4. Rincian Isi Halaman

| Bagian | Isi Utama | Sorotan |
| :--- | :--- | :--- |
| **Beranda (Hero)** | Positioning multidisiplin (*Teknologi · Bisnis · Komunikasi*), intro UBSI Semester 5, 3 pilar (*Pengembangan Produk Digital*, *Sistem Informasi*, *Marketing & Komunikasi*), tombol *Lihat Proyek* & *Kontak*, bingkai foto miring + stamp `THINK MAKE IMPACT`, dan pita kutipan gelap. | Pas 1 layar penuh desktop dengan efek parallax halus pada foto & stamp saat digulir. |
| **01 / Tentang** | Ringkasan latar belakang mahasiswa Sistem Informasi UBSI Semester 5, kepemimpinan organisasi, dan pengalaman magang. | Fakta kunci: *Pendidikan (UBSI · Semester 5)* & *Kekuatan Utama (Kreatif · Analitis · Kolaboratif)*. |
| **02 / Proyek** | 3 kartu showcase sejajar: **Spendy** (*Live v2.16.3*, PWA & Android APK), **SIAP Markom** (*Internal*, React + Express.js + MySQL + Chart.js + Leaflet), dan **Rutiva Notes** (*Dalam Pengembangan*, Offline PWA). | Dilengkapi modal **Studi Kasus** (*Problem → Solution → Contribution → Result*) di setiap kartu, tautan langsung [Live Demo Spendy](https://spendy-df3.pages.dev) & APK, serta catatan privasi internal BSI. |
| **03 / Pengalaman** | **01. Ketua Umum HIMSI DPC Cikarang** (`2026 — 2027`) & **02. Marketing Communication Intern — BSI Cikarang** (`29 Des 2025 — Sekarang`). | Ditulis dalam poin kontribusi konkret dengan garis pembatas yang tergambar saat masuk layar. |
| **04 / Kompetensi** | 3 kelompok: *Web & Mobile Product Development*, *Backend, Database & Analitik Data*, serta *Produk, Bisnis & Komunikasi*. | Setiap kelompok disertai **badge Bukti nyata** (*Spendy*, *SIAP Markom*, *Rutiva Notes*, *HIMSI DPC Cikarang*, *Magang BSI Cikarang*). |
| **05 / Kontak** | Blok gelap dengan watermark `FA.`, tombol email `fahriakbarindratama@gmail.com`, tombol **Salin Email** satu klik, dan tautan GitHub (`github.com/F4nzz`). | Footer menempel rapi di bagian bawah layar terakhir. |

---

## 5. Sistem Animasi & Aksesibilitas

| Elemen | Jenis Animasi | Durasi | Implementasi |
| :--- | :--- | :---: | :--- |
| **Scroll Progress Bar** | Garis emerald di tepi atas mengikuti progres gulir | Real-time (spring) | Motion `useScroll` + `useSpring` |
| **Hero Entrance** | Teks meluncur keluar dari masking secara bergantian | `600 ms` | Motion `initial` / `animate` |
| **Latar Hero** | Gradasi emerald lembut bergeser pelan (satu-satunya animasi berulang) | `12 detik` | CSS `@keyframes hero-drift` |
| **Hero Foto & Stamp** | Parallax halus mengikuti gulir halaman | Scroll-linked | Motion `useScroll` + `useTransform` |
| **Masuk Tiap Bagian** | Fade + naik halus dua arah (turun & naik) + garis pembatas tergambar (`scaleX`) | `500 ms` | `Reveal.tsx` (`Reveal` & `DrawLine`) |
| **Ambient & Mikro-Interaksi** | Stamp mengambang (`5 dtk`), simbol `✳` berputar pelan (`18 dtk`), grafik mini bernapas (`4 dtk`), live pulse dot, dan spotlight kursor di blok Kontak | Berulang halus | CSS keyframes + CSS variables (`--mx`/`--my`) |
| **Kartu Proyek** | Kartu terangkat `4 px`, mockup meluruskan sudut & membesar halus | `200 ms` | Tailwind `transition-all duration-200` |
| **Menu Atas** | Garis bawah emerald bergeser ke bagian aktif | `250 ms` | Motion `layoutId="active-nav-underline"` |
| **Ganti Tema** | Transisi warna halus + rotasi ikon Sun/Moon | `300 ms` | Class `.theme-transition` + `AnimatePresence` |

**Aturan kenyamanan & aksesibilitas:**
- Tidak ada layar loading, kursor kustom, atau *scroll hijacking*.
- Skrip inline di `index.html` membaca tema sebelum React *mount* agar tidak berkedip putih saat mode gelap.
- Seluruh animasi otomatis dimatikan jika perangkat mengaktifkan `prefers-reduced-motion` (`<MotionConfig reducedMotion="user">` + media query CSS).
- Dilengkapi *skip-to-content link*, struktur heading semantik, dan dukungan navigasi keyboard.

---

## 6. Struktur Folder Proyek

```text
Portofolio/
├── index.html                  # Metadata SEO, font DM Mono, skrip anti-kedip dark mode
├── public/
│   ├── favicon.svg             # Ikon tab browser FA.
│   └── images/
│       └── fahri.jpg           # Foto profil studio (terkompresi ringan)
├── src/
│   ├── main.tsx                # Entry point React
│   ├── App.tsx                 # Root layout, state bahasa ID/EN, MotionConfig
│   ├── index.css               # Token tema Tailwind v4, animasi hero, reduced-motion
│   ├── data/
│   │   └── portfolio.ts        # Seluruh konten teks, proyek, pengalaman & kontak (ID/EN)
│   ├── hooks/
│   │   ├── useTheme.ts         # Pengelola mode terang/gelap + localStorage
│   │   └── useActiveSection.ts # Pelacak bagian aktif via IntersectionObserver
│   └── components/
│       ├── Navbar.tsx          # Header sticky, scroll progress bar, toggle ID/EN & tema
│       ├── Hero.tsx            # Hero editorial 100svh, foto parallax & pita kutipan
│       ├── About.tsx           # Bagian 01 / Tentang Saya
│       ├── Projects.tsx        # Bagian 02 / Karya Terpilih (grid 3 kolom)
│       ├── ProjectArtwork.tsx  # Ilustrasi mockup miring Spendy, SIAP Markom & Rutiva
│       ├── Experience.tsx      # Bagian 03 / Pengalaman
│       ├── Skills.tsx          # Bagian 04 / Kompetensi
│       ├── Contact.tsx         # Bagian 05 / Kontak (topik cepat + spotlight) & Footer
│       ├── AtsResumeTool.tsx   # Generator CV ATS 1 halaman A4 (khusus lokal DEV)
│       └── Reveal.tsx          # Wrapper animasi scroll reveal & garis pembatas
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 7. Menjalankan Lokal & Deploy

### Stack Teknis
- **Framework:** React 19 + TypeScript + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animasi & Ikon:** Motion (`motion/react`) + Lucide React
- **Font:** `@fontsource-variable/plus-jakarta-sans` + `DM Mono`

### Perintah Dasar
```powershell
# Instal dependensi
npm.cmd install

# Jalankan server pengembangan lokal (http://localhost:5173)
npm.cmd run dev

# Cek tipe TypeScript dan bangun bundle produksi (folder dist/)
npm.cmd run build

# Pratinjau hasil build produksi secara lokal
npm.cmd run preview
```

> **Catatan Windows PowerShell:** Gunakan `npm.cmd` apabila *Execution Policy* memblokir `npm.ps1`.

### Deploy ke Cloudflare Pages
1. Push repositori ini ke GitHub.
2. Buka **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Gunakan pengaturan build:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Klik **Save and Deploy**. Setiap `git push` ke branch utama akan otomatis memperbarui situs.

