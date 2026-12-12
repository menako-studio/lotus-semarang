# Audit UI/UX, Animasi, Aksesibilitas, Performa & SEO — Lotus Semarang

Tanggal audit: 12 Desember 2026 · Cakupan: `apps/web` (Next.js 15.5, App Router) · Commit dasar: `5cba468`

## Cara audit ini dilakukan

- **Baca kode penuh**: semua file di `app/`, `components/`, `lib/`, config Tailwind dan Next.
- **Build produksi** (`pnpm build`): lulus, 12 route statis, lint dan type-check bersih.
- **Lighthouse 12 (mobile, throttling default)** di 4 halaman.
- **Playwright** (Chromium) di 390 px dan 1440 px: screenshot full-page, uji keyboard, uji modal, uji `prefers-reduced-motion`, uji tanpa JavaScript, uji overflow horizontal, ukuran tap target dan ukuran teks.
- **Cek HTML hasil render server**: isi `<head>`, JSON-LD, struktur heading, konten yang tersembunyi.
- **Cek CSS hasil compile**: class Tailwind yang dipakai di kode tapi tidak pernah ter-generate.
- Kerangka penilaian: skill `frontend-design` (arah visual, motion, tipografi), proses `superpowers` (bukti sebelum klaim), WCAG 2.2 AA, Core Web Vitals, dan Google Search Essentials. Skill `ui-ux-pro-max` dan `impeccable` tidak terpasang di environment ini, jadi checklist setaranya diterapkan manual.

Prioritas: **P0** = bug yang sudah terlihat pengguna atau merugikan metrik langsung. **P1** = penting, kerjakan berikutnya. **P2** = peningkatan.

---

## Ringkasan

| Halaman (mobile) | Performance | Accessibility | Best Practices | SEO | LCP | TBT |
|---|---|---|---|---|---|---|
| `/` | 80–82 | 96 | 100 | 100 | 4,1–4,2 s | 250–280 ms |
| `/layanan/akupunktur` | 90 | 96 | 100 | 100 | 3,0 s | 240 ms |
| `/reservasi` | 87 | 96 | 100 | 100 | 4,0 s | 120 ms |
| `/tentang-kami` | 85 | 96 | 100 | 100 | 4,1 s | 170 ms |

CLS 0 di semua halaman. Skor SEO 100 di Lighthouse hanya berarti dasar teknisnya benar. Masalah SEO yang sebenarnya ada di konten, data NAP, dan konten yang tidak ter-render di server (lihat bagian 6).

### 10 perbaikan dengan dampak terbesar

1. **Teks dan hero tersembunyi sampai JavaScript jalan** → LCP 3–4 detik. 85–89% waktu LCP habis di *render delay* karena `initial={{ opacity: 0 }}` dari framer-motion (§2.1).
2. **Form kontak menampilkan key mentah** `contact.messageLabel` dan `contact.messagePlaceholder` (§1.1).
3. **Jam buka berbeda**: JSON-LD 09:00, situs 08.00. Ini merusak konsistensi NAP untuk local SEO (§1.4).
4. **Tidak ada dukungan `prefers-reduced-motion`** sama sekali (§2.2).
5. **Dropdown Layanan, galeri, dan reels tidak bisa dipakai dengan keyboard**. Modal tidak bisa ditutup dengan Esc (§3.1, §3.2).
6. **Jawaban FAQ tidak ada di HTML server**, jadi tidak bisa diindeks (§6.2).
7. **19 class Tailwind tidak ter-generate**: ukuran heading halaman layanan, seluruh palet form kontak, badge testimoni, dan padding kolom pencarian FAQ jatuh ke default (§1.6).
8. **Reels**: video ke-4 sama dengan video ke-1, kartu pertama terpotong di mobile, dan angka "likes" ditulis manual (§1.2, §1.3, §1.9).
9. **Seluruh homepage adalah Client Component**, 178 KB JS first load (§5.2).
10. **Halaman layanan tipis**: 207–256 kata, tanpa harga, durasi, FAQ, atau info praktisi. Untuk topik kesehatan (YMYL) ini lemah (§6.4).

---

## 1. Bug yang terlihat pengguna (P0)

### 1.1 Key terjemahan mentah di form kontak
`components/ContactSection.tsx:153` dan `:161` memanggil `t("contact.messageLabel")` dan `t("contact.messagePlaceholder")`. Kedua key tidak ada di `lib/translations.ts` (ID maupun EN), jadi label dan placeholder textarea tampil sebagai `contact.messageLabel`. Terlihat jelas di screenshot mobile.

Key lain yang hilang tapi belum terlihat: `services.swimCourse.eyebrow` dan `services.swimCourse.journey` (`ServicesGrid.tsx:60,63`).

Akar masalahnya ada di `t()` (`LanguageContext.tsx:49`), yang mengembalikan nama key saat key tidak ditemukan. Akibatnya semua pola `t("x") || "fallback"` (misalnya `ServicesGrid.tsx:21,36,50,63,66`) tidak pernah sampai ke fallback.

**Perbaikan**: tambahkan key yang hilang, ubah `t()` agar mengembalikan `undefined` atau melempar error di development, dan beri tipe pada dictionary (`as const` + tipe key) supaya key yang salah ketahuan saat type-check.

### 1.2 Reels: video ke-4 duplikat
`ReelsShowcase.tsx:23`: `["azv-Y1Or_Ps", "DqXYDhLji4Y", "VtuUAN56IfI", "azv-Y1Or_Ps"]`. Kartu "Proses Renang Anak" memutar video yang sama dengan "Penjelasan Lotus".

### 1.3 Reels: kartu pertama terpotong di mobile dan tidak bisa di-scroll
`ReelsShowcase.tsx:58` memakai `justify-center` pada container flex yang overflow. Di 390 px, sisi kiri kartu pertama berada di `left: -315px` dan tidak bisa dijangkau scroll (`scrollWidth` 685 px, padahal isinya sekitar 1.020 px). **Perbaikan**: pindahkan `justify-center` ke `md:justify-center` saja.

### 1.4 Jam operasional tidak konsisten (NAP)
- JSON-LD: `"opens": "09:00"` (`app/layout.tsx:166`)
- UI: `08.00 – 17.00` (`lib/translations.ts:184, 264, 419`)
- `docs/SEO_BLUEPRINT.md` §4 menyebut 09:00–17:00 untuk Google Business Profile

Google membandingkan jam di situs, schema, dan GBP. Konfirmasi jam yang benar ke klien, lalu jadikan satu konstanta di `lib/seo.ts` yang dipakai JSON-LD, footer, kontak, dan wizard. Jam Sabtu juga perlu dicek, apakah sama dengan hari kerja.

### 1.5 Badge kategori testimoni tidak punya style
`ReviewsSection.tsx:11–18` memakai `bg-akupunktur-soft`, `border-akupunktur/30`, `bg-hidro-soft`, `text-hydro-deep`, `border-hidro/30`. Tidak satu pun ada di `tailwind.config.js` (yang ada `service-akupunktur`, `hydro-*` tanpa `deep`). Badge tampil tanpa warna.

### 1.6 Class Tailwind yang tidak pernah ter-generate
Dicek langsung di CSS hasil build: ada 19 class yang dipakai di 12 file, tapi tidak dihasilkan Tailwind.

| Class | Dipakai di | Akibat |
|---|---|---|
| `lg:text-7.5xl`, `lg:text-8.5xl`, `md:text-5.5xl`, `lg:text-3.5xl` | H1/H2 halaman layanan, Tentang Kami, `ServicesGrid.tsx:201` | Heading desktop tidak membesar, tetap di ukuran dasarnya (misalnya H1 Tentang Kami tetap `text-5xl`) |
| `bg-sage-50`, `border-sage-100/200/300`, `bg-sage-100`, `text-terracotta` | `ContactSection.tsx` (24 pemakaian) | Border jatuh ke abu default, background kartu ikon hilang |
| `py-4.5`, `px-4.5`, `left-4.5` | `SearchableFaq.tsx:74,76,94` | Ikon kaca pembesar dan padding input pencarian salah posisi |
| `shadow-xs` | `ServicesGrid.tsx:213–221` | Tidak ada efek (class ini milik Tailwind v4) |
| `scrollbar-hide` | Galeri, Reels | Scrollbar tetap muncul (plugin tidak terpasang) |
| `border-espresso/8`, `/6` | Team, Reviews | Border jatuh ke default (opacity 6 dan 8 tidak ada di skala v3) |

**Perbaikan**: tambahkan nilai yang memang dibutuhkan ke `theme.extend` atau ganti dengan token yang ada, lalu pasang `eslint-plugin-tailwindcss` (rule `no-custom-classname`) agar kesalahan ini tertangkap di CI.

### 1.7 `id="kontak"` dipakai dua kali
`ContactSection.tsx:52` dan `Footer.tsx:20`. Di homepage ini HTML tidak valid. Di halaman lain, link "Kontak" (`Navbar.tsx:129,196`) men-scroll ke footer, bukan ke form. Ganti id footer (misalnya `id="footer"`) dan arahkan link ke `/#kontak`.

### 1.8 Event analytics salah
- `Footer.tsx:127`: klik Facebook dicatat sebagai `contact_method: "phone"`.
- `ReservasiClient.tsx:34–52`: `nextStep()` membaca `formData.layanan` dari closure lama, sehingga event `checkout_progress` step 2 selalu terkirim dengan `service_name` kosong. Funnel GA4 di §2 blueprint jadi tidak akurat.

### 1.9 Angka "likes" reels ditulis manual
`ReelsShowcase.tsx:24`: `["1.2k", "945", "1.5k", "1.1k"]`. Ini angka yang tidak berasal dari data asli. Untuk klinik kesehatan, social proof palsu merusak kepercayaan kalau ketahuan. Hapus badge-nya atau ambil angka asli.

### 1.10 Isi foto dan alt text tidak cocok
`GallerySection.tsx:31`: `memoria.jpg` adalah foto bersama tim, tapi diberi kategori "Fasilitas" dengan alt "Sudut Fasilitas & Ruang Tunggu Nyaman". Pindahkan ke kategori tim atau ganti fotonya.

### 1.11 Wizard reservasi
- Input tanggal tidak punya `min` (tanggal lampau bisa dipilih) dan tidak memblokir hari Minggu, padahal klinik tutup.
- Ringkasan dan pesan WhatsApp menampilkan tanggal ISO mentah (`2026-12-14`). Format dengan `Intl.DateTimeFormat("id-ID", { dateStyle: "full" })`.
- Tahun di footer tertulis `© 2025` (`translations.ts:189, 639`). Gunakan `new Date().getFullYear()`.

---

## 2. Animasi dan motion

### 2.1 (P0) Animasi masuk menyembunyikan elemen LCP
Framer-motion me-render `style="opacity:0;transform:..."` di HTML server. Elemen baru terlihat setelah bundle JS diunduh, di-parse, dan di-hydrate. Di homepage ada **55 elemen** yang di-render server dalam keadaan `opacity:0`.

| Halaman | Elemen LCP | Render delay | Porsi dari LCP |
|---|---|---|---|
| `/` (cache gambar hangat) | gambar hero | 3.682 ms | ~89% |
| `/reservasi` | `<h1>` | 3.531 ms | 89% |
| `/tentang-kami` | `<h1>` | 3.604 ms | 89% |
| `/layanan/akupunktur` | paragraf intro | 2.560 ms | 85% |

Gambar hero sendiri hanya 16 KB (AVIF) dan selesai diunduh jauh lebih awal. Yang menahan adalah `opacity:0` pada pembungkusnya (`Hero.tsx:98–103`).

**Perbaikan**:
- Elemen di atas lipatan (H1, intro, gambar hero, CTA) jangan pernah dimulai dari `opacity: 0`. Kalau mau ada gerak masuk, animasikan `transform` saja, atau gunakan animasi CSS murni (`@keyframes` dengan `animation-fill-mode: both`) yang berjalan tanpa menunggu hydration.
- Estimasi: LCP mobile turun dari ±4 s ke ±1,2–1,5 s, dan skor Performance naik ke kisaran 95.

### 2.2 (P0) Tidak ada dukungan reduced motion
- Tidak ada `MotionConfig`, `useReducedMotion`, atau media query `prefers-reduced-motion` di seluruh kode.
- Uji dengan `reducedMotion: 'reduce'`: H1 homepage tetap `opacity: 0` 150 ms setelah DOMContentLoaded, dan `scroll-behavior: smooth` tetap aktif (`globals.css:40`).
- Ini melanggar WCAG 2.3.3 dan bisa memicu keluhan vestibular. Untuk situs klinik yang pasiennya juga pasien vertigo dan pascastroke, ini relevan.

**Perbaikan**: bungkus app dengan `<MotionConfig reducedMotion="user">`, lalu tambahkan:
```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
```

### 2.3 (P1) Konten bergantung pada IntersectionObserver
- **Tanpa JavaScript**, 57 elemen tetap tidak terlihat. Pratinjau link, reader mode, dan sebagian crawler non-Google hanya melihat section kosong.
- **Scroll cepat**: screenshot full-page dengan scroll 400 px per 60 ms menunjukkan seluruh section Tim, Galeri, Reels, Testimoni, dan FAQ masih kosong. Pengguna yang lompat via anchor (`#kontak`) atau scroll cepat dengan flick di HP bisa melihat area kosong sesaat.

**Perbaikan**: jadikan reveal sebagai progressive enhancement. State tersembunyi hanya berlaku kalau JS aktif (misalnya class `.js` di `<html>` yang dipasang skrip inline kecil), atau pakai CSS `animation-timeline: view()` dengan `@supports`.

### 2.4 (P1) Terlalu banyak animasi yang seragam
Setiap header section (eyebrow, H2, paragraf) dan setiap kartu memakai fade-up + stagger yang sama, lalu hampir semua kartu punya hover lift dan shadow. Menurut prinsip `frontend-design`, pola ini adalah tanda paling umum dari halaman template: karena semua bergerak, tidak ada yang menonjol.

**Rekomendasi arah**:
- **Satu momen yang diorkestrasi**: entrance hero yang tenang (gambar dan headline) dan tidak menyembunyikan konten.
- **Motion yang menjawab aksi pengguna**: accordion FAQ, buka-tutup modal, pergantian step wizard (arah slide mengikuti maju atau mundur), konfirmasi kirim.
- Hapus fade-up per kartu dan per header section. Biarkan konten langsung ada.
- Kalau ingin satu ciri khas, ambil dari dunia klinik: air dan kolam. Contohnya transisi lembut seperti riak pada gambar kolam di halaman Hidroterapi saja, bukan di semua tempat.

### 2.5 (P2) Detail teknis motion
- `transition-all` dipakai 40 kali. Ganti dengan properti spesifik (`transition-colors`, `transition-transform`, `transition-shadow`) supaya browser tidak memeriksa semua properti.
- Header navbar menganimasikan `padding` (`py-4` ke `py-2`, `transition-all duration-500`), yang memicu layout di setiap toggle scroll. Animasikan `transform` atau `background` saja.
- `.img-zoom img { will-change: transform }` (`globals.css:160`) membuat layer GPU untuk setiap gambar, termasuk yang tidak pernah di-hover. Pasang `will-change` hanya saat hover, atau hapus.
- Kartu reels menumpuk dua scale: `whileHover={{ scale: 1.02 }}` pada kartu dan `group-hover:scale-105` pada gambar.
- Modal galeri memakai `layout` dengan `key={i}` (index), sehingga animasi salah saat filter kategori berganti. Gunakan `key={photo.src}`.
- Keyframe `marquee`, `float`, `fade-up`, `scale-in`, kelas `.marquee-track`, dan komponen `Marquee.tsx` tidak dipakai. Hapus.

---

## 3. Aksesibilitas (WCAG 2.2 AA)

### 3.1 (P0) Navigasi keyboard
- **Dropdown Layanan** (`Navbar.tsx:97–126`) hanya terbuka lewat `onMouseEnter`. Diuji: Tab ke tombol "Layanan" lalu Enter tidak membuka apa-apa. Tambahkan `onClick` toggle, `aria-expanded`, `aria-controls`, tutup dengan Esc, dan tutup saat fokus keluar.
- **Kartu galeri dan kartu reels** berupa `<div onClick>` (`GallerySection.tsx:192–200`, `ReelsShowcase.tsx:60–72`). Diuji: `tabIndex = -1`, tanpa role, tidak bisa dijangkau Tab. Ganti dengan `<button>`.
- **Tidak ada skip link** ("Lewati ke konten utama").

### 3.2 (P0) Modal dan menu
Berlaku untuk galeri, lightbox, video, dan menu mobile:
- Tidak ada `role="dialog"` atau `aria-modal`, dan tidak ada `aria-labelledby`.
- **Esc tidak menutup** galeri maupun menu mobile (diuji).
- Fokus tidak dikurung di dalam modal dan tidak dikembalikan ke tombol pembuka.
- Scroll body tidak dikunci saat modal terbuka.
- Tombol tutup lightbox tidak punya `aria-label` (`GallerySection.tsx:329–334`).
- `<iframe>` YouTube tidak punya `title` (`ReelsShowcase.tsx:157`).

Elemen `<dialog>` native dengan `showModal()` menyelesaikan sebagian besar poin di atas sekaligus.

### 3.3 (P0) Form
- Wizard reservasi: semua `<label>` tidak terhubung ke input (tanpa `htmlFor`/`id`) di `ReservasiClient.tsx:190, 206, 262, 275, 288`.
- Input pencarian FAQ hanya punya placeholder, tanpa label.
- Pilihan jenis kelamin berupa dua tombol biasa. Gunakan `role="radiogroup"` + `role="radio"`/`aria-checked`, atau `<input type="radio">` yang diberi style.
- Usia memakai `type="text"`. Gunakan `inputMode="numeric"`.
- Validasi diam: `handleSubmit` langsung `return` tanpa pesan apa pun kalau field kosong. Tampilkan pesan error di dekat field, dihubungkan dengan `aria-describedby`.
- Pergantian step wizard tidak memindahkan fokus ke heading step baru, jadi pengguna screen reader tidak tahu kontennya sudah berubah. Stepper juga hanya berisi angka 1–4 tanpa nama step dan tanpa `aria-current="step"`.

### 3.4 (P1) Kontras
Gagal di Lighthouse dan dihitung ulang:

| Elemen | Warna | Rasio | Syarat |
|---|---|---|---|
| Teks footer kecil `text-cream/40` di atas `#2E2E2E` | ≈ `#828282` | 3,5 : 1 | 4,5 : 1 |
| Copyright `text-cream/25` | ≈ `#626262` | 2,2 : 1 | 4,5 : 1 |
| "Made with ❤" `text-cream/20` | ≈ `#585858` | 1,9 : 1 | 4,5 : 1 |
| Eyebrow hero `text-espresso/60` di atas putih, 12 px | ≈ `#828282` | 3,9 : 1 | 4,5 : 1 |
| Pill `text-blush-deep` di atas `bg-blush/20` | `#B84874` / `#F7DEE8` | 3,9 : 1 | 4,5 : 1 |
| Pink brand `#D65A8C` di atas putih | | 3,7 : 1 | Lolos hanya untuk teks besar |

Pink brand aman untuk heading besar ("Menyenangkan.", "di Semarang"). Untuk teks kecil dan link, pakai `blush-deep` di atas putih.

### 3.5 (P1) Ukuran teks dan tap target
- Deskripsi layanan, daftar indikasi, dan deskripsi 4 pilar memakai `text-xs` (12 px) di mobile (`ServicesGrid.tsx:137, 162`, `page.tsx`). Label footer 9,6–10,4 px (`text-[0.6rem]`, `text-[0.65rem]`). Teks isi minimal 16 px di mobile, label minimal 12 px.
- Tap target terlalu kecil di mobile (diukur): tombol ID/EN **32×24** dan **36×24**, tombol menu **36×36**, link footer setinggi **18 px**. Minimum WCAG 2.5.8 adalah 24×24, dan rekomendasi Apple/Google 44×44.

### 3.6 (P1) Struktur dan bahasa
- `<main>` membungkus Navbar dan Footer di semua halaman (`page.tsx:19` dan semua `*Client.tsx`), sehingga landmark `header` dan `footer` ada di dalam `main`. Pindahkan Navbar dan Footer ke luar `<main>`, sebaiknya di `layout.tsx`.
- Saat bahasa diganti ke EN, `<html lang>` tetap `"id"` (diuji). Screen reader akan membaca teks Inggris dengan aturan pengucapan Indonesia. Update `document.documentElement.lang` di `setLanguage`.
- Tombol ID/EN tidak punya `aria-pressed`. `aria-label` hero, logo, dan tombol tutup galeri ditulis dalam bahasa Indonesia saja.
- Ikon Lucide di-render tanpa `aria-hidden="true"`.
- Eyebrow "AKUPUNKTUR · FISIOTERAPI · HIDROTERAPI SEMARANG" diletakkan di dalam `<h1>` (`Hero.tsx:41`). Akibatnya H1 dibaca sebagai satu kalimat campur aduk. Lebih bersih kalau H1 berisi kalimat natural yang memuat "Semarang", misalnya "Klinik Akupunktur, Hidroterapi & Fisioterapi di Semarang", dan slogan "Sehat Itu Menyenangkan." jadi tampilan display di atasnya.

---

## 4. UI/UX dan desain visual

### 4.1 (P1) Konversi di mobile
- Tombol **Reservasi disembunyikan di header mobile** (`Navbar.tsx:143`, `hidden sm:inline-flex`). Pengguna mobile, yang kemungkinan mayoritas, harus membuka menu dulu untuk menemukan CTA utama.
- **Rekomendasi**: bar CTA tetap di bawah layar mobile dengan dua aksi, "Reservasi" dan "WhatsApp". Di Indonesia, WhatsApp adalah kanal konversi utama, jadi aksesnya harus selalu satu ketukan.
- Ada **tiga jalur konversi yang berbeda field-nya**: form kontak (nama, jenis kelamin, usia, pesan), wizard reservasi (layanan, tanggal, jam, nama, keluhan, catatan), dan link WA langsung. Jenis kelamin dan usia ditanyakan di form kontak tapi tidak di wizard, sedangkan tanggal dan jam hanya ada di wizard. Satukan menjadi satu alur dengan field yang sama, dan jadikan form kontak sebagai pintu masuk ke wizard.
- Wizard: step 1 langsung maju saat layanan dipilih (bagus), tapi stepper tidak punya nama step. Ikon emoji (🪡 jarum jahit untuk akupunktur, 💪) tampil berbeda di tiap OS dan tidak cocok dengan ikon Lucide di bagian lain situs. Padahal klien sebelumnya sudah meminta emoji dihapus dari 4 pilar.

### 4.2 (P1) Sistem desain yang bergeser
- `tailwind.config.js` punya 12 keluarga warna dengan alias yang membingungkan. Contoh: `forest.DEFAULT` = `#2E2E2E` (abu gelap) tetapi `forest-500` = `#3D684E` (hijau). `peach`, `sand`, dan `terra` juga tidak ada di panduan warna brand. Akibatnya `text-forest` di form kontak dan tombol WhatsApp tampil abu gelap, bukan hijau.
- **Form kontak memakai bahasa visual sendiri**: serif `font-normal` (bagian lain `font-black`), sudut `rounded-xl`, warna emerald dan pink bawaan Tailwind, dan container `max-w-7xl px-4` (bagian lain `.container-wellness`). Section ini terlihat seperti tempelan dari template lain.
- **11 nilai border-radius berbeda**: `rounded-xl`, `2xl`, `3xl`, `[2rem]`, `[2.25rem]`, `[2.5rem]`, `[3rem]`, `[3.5rem]`, `[4rem]`, `lg`, dan nilai inline. Tetapkan 3 tingkat saja, misalnya kontrol 12 px, kartu 24 px, dan media 32 px.
- Token ukuran font `display-xl`, `display-lg`, `display`, dan `display-sm` sudah didefinisikan tapi dipakai **0 kali**. Komponen memakai `style={{ fontSize: "clamp(...)" }}` inline dan class arbitrer.
- Paket `@lotus/ui` (`SectionWrapper`, `EyebrowLabel`, dan lainnya) di-transpile tapi **tidak pernah di-import**.

### 4.3 (P1) Ciri template generik (lensa `frontend-design`)
- **Pill eyebrow uppercase dengan tracking lebar di atas hampir setiap heading**: 38 kemunculan. Label ini mengulang isi heading ("REELS & VIDEO" di atas "Reels Lotus", "TRUST & KREDIBILITAS" di atas "Kenali Tim"). Hapus sebagian besar dan pertahankan hanya yang membawa informasi.
- Satu kata di headline diberi warna aksen plus garis coretan (`Hero.tsx:45–63`). Ini pola paling umum di halaman hasil template.
- Semua konten dipotong jadi kartu bersudut besar dengan `shadow-warm` yang sama, plus hover lift di setiap kartu.

**Arah yang disarankan**: aset terkuat Lotus adalah **foto asli** klinik, kolam semi-outdoor, dan terapis. Biarkan fotografi menjadi elemen utama (gambar lebih besar, lebih sedikit kartu), dan gunakan **warna layanan sebagai sistem wayfinding** yang konsisten: pink untuk akupunktur, biru untuk hidroterapi, hijau untuk fisioterapi, cyan untuk swim. Warna yang sama di kartu homepage, header halaman layanan, pilihan di wizard, dan badge testimoni. Itu pembeda yang spesifik untuk klien ini, bukan dekorasi.

### 4.4 (P2) Detail per section
- **Hero**: `min-h-screen` (100vh) di mobile ikut melebar saat address bar menyusut. Gunakan `min-h-svh`. Dua CTA di mobile ditumpuk dengan lebar berbeda; samakan lebarnya.
- **Header Layanan** rata kiri, sementara header section lain rata tengah. Pilih satu.
- **Swim Course**: pill "Swim Course" langsung diikuti H3 "Swim Course" (`ServicesGrid.tsx:198–203`), jadi teksnya dobel.
- **Tim**: foto 72–80 px terlalu kecil untuk membangun kepercayaan. Campuran foto dan monogram (NI, ES) terlihat belum selesai. Gunakan potret lebih besar dengan latar seragam, dan tambahkan bidang keahlian singkat.
- **Testimoni**: paragraf panjang dalam italic sulit dibaca. Tampilkan kutipan inti, beri opsi "baca selengkapnya", dan pakai teks tegak.
- **Reels**: thumbnail `hqdefault.jpg` dari YouTube untuk Shorts berformat 4:3 dengan bar hitam, lalu dipotong ke 9:16. Gunakan poster buatan sendiri.
- **Logo**: PNG 1024×682. Tagline kecil di dalamnya tidak terbaca di ukuran 165 px. Minta versi SVG.
- **Galeri**: judul foto hanya muncul saat hover, jadi pengguna layar sentuh tidak pernah melihatnya.

### 4.5 (P2) Konten dan kode
- 4 file halaman layanan (`AkupunkturClient.tsx`, `HidroterapiClient.tsx`, `FisioterapiClient.tsx`, `SwimCourseClient.tsx`) sekitar 300 baris masing-masing dengan struktur hampir identik. Konten ditulis inline dengan ternary `language === "id" ? ... : ...`, bukan lewat `translations.ts`. Satukan menjadi satu template `ServicePage` dan satu file data per layanan.
- Teks di `GallerySection`, `ServicesGrid`, `ReservasiClient`, dan `ContactSection` juga banyak memakai ternary bahasa inline.
- Kode mati: `Sanctuary.tsx` (278 baris), `BookingFlow.tsx` (544), dan `Marquee.tsx` (93) tidak di-import di mana pun.

---

## 5. Performa

### 5.1 (P0) LCP
Lihat §2.1. Ini perbaikan dengan dampak terbesar dan usahanya paling kecil.

### 5.2 (P1) JavaScript
- `app/page.tsx:1` adalah `"use client"`, dan semua section homepage adalah Client Component. First Load JS homepage **178 KB**, halaman layanan 170 KB. TBT 240–280 ms. Main thread homepage sibuk 2,7 s di mobile emulasi. Chunk berisi framer-motion (138 KB mentah) dimuat di semua halaman, dan Lighthouse menandai 24 KB di antaranya tidak terpakai.
- **Perbaikan bertahap**:
  1. Ganti `motion` dengan `LazyMotion` + `m` + `domAnimation` (hemat sekitar 15–25 KB gzip), atau pindahkan reveal ke CSS.
  2. Jadikan section statis (pilar, header section, testimoni, tim, footer) sebagai Server Component. Biarkan hanya bagian interaktif sebagai client island: Navbar, modal galeri, modal video, FAQ, dan form.
  3. Konsekuensinya, i18n berbasis Context harus diganti dengan i18n di server (lihat §6.3).
- `legacy-javascript`: 11 KB polyfill dikirim ke browser modern. Tambahkan `browserslist` modern di `package.json`.

### 5.3 (P1) Font
- Fraunces dimuat dengan axes `["opsz", "SOFT", "WONK"]` (`layout.tsx:34`). Axis `SOFT` dan `WONK` tidak dipakai di mana pun, tapi file woff2 yang di-preload menjadi **120 KB**. Total font yang diunduh homepage **155 KB**.
- Hapus `SOFT` dan `WONK`. Kalau `opsz` juga tidak dibutuhkan, tetapkan `weight` yang dipakai saja (700/900).

### 5.4 (P2) Pihak ketiga dan aset
- **Embed Google Maps** (`ContactSection.tsx:316`) memuat ratusan KB JS pihak ketiga. Gunakan *facade*: gambar peta statis dengan tombol "Buka di Google Maps", lalu muat iframe hanya setelah diklik.
- **18 gambar tidak terpakai** di `public/images` (sekitar 1,6 MB), termasuk `team-lotus.jpg`, `team-lotus-2.jpg`, `1669851155516.jpg`, dan `lotus_treatment_*` yang tidak direferensikan.
- **Favicon** memakai PNG 512×512 berukuran 134 KB untuk `icon` dan `apple-touch-icon`. Gunakan konvensi `app/icon.png` (32 px) dan `app/apple-icon.png` (180 px), plus `app/manifest.ts`.
- **`sizes` gambar** kurang tepat di beberapa tempat. Lighthouse menghitung potensi hemat 64 KB di `/layanan/akupunktur`, misalnya grid aplikasi memakai `sizes="25vw"` untuk kolom yang sebenarnya sekitar 15vw.

---

## 6. SEO

### 6.1 (P0) Konsistensi NAP
Lihat §1.4 soal jam buka. Selain itu, nomor telepon, URL Maps, Instagram, dan Facebook ditulis manual di `ContactSection.tsx`, `Footer.tsx`, `ReelsShowcase.tsx`, `ReservasiClient.tsx`, dan setiap `*Client.tsx`. Konstantanya sebenarnya sudah ada di `lib/seo.ts` (`PHONE`, `MAPS_URL`, `INSTAGRAM_URL`, `FACEBOOK_URL`). Pakai konstanta itu di semua tempat, dan tambahkan `WHATSAPP_URL` serta `OPENING_HOURS`.

### 6.2 (P0) Jawaban FAQ tidak ada di HTML
Di `SearchableFaq.tsx:130–144`, jawaban hanya di-render saat item dibuka (`AnimatePresence` + kondisi). Dicek: teks jawaban tidak ditemukan di HTML server. Google tidak mengindeks jawaban yang tidak ada di DOM.

**Perbaikan**: render semua jawaban, lalu sembunyikan dengan `<details>`/`<summary>` atau atribut `hidden`. Tambahkan juga `aria-expanded` dan `aria-controls` pada tombol. Schema `FAQPage` boleh ditambahkan untuk mesin pencari lain dan asisten AI, meskipun rich result FAQ di Google sekarang terbatas (lihat blueprint §0.4).

Bug kecil terkait: `openIndex` menyimpan indeks dari daftar yang sudah difilter. Saat kata kunci pencarian berubah, item lain bisa ikut terbuka. Simpan `openId` berupa string, bukan indeks.

### 6.3 (P1) Bahasa Inggris tidak bisa diindeks
- Pergantian ID/EN terjadi di client melalui `localStorage`. Google hanya melihat versi Indonesia.
- Pengunjung yang memilih EN melihat teks Indonesia sekilas di setiap halaman sebelum berganti (flash konten).
- Kalau trafik berbahasa Inggris penting (pasien ekspatriat, wisatawan medis), buat route `/en/...` dengan pasangan `hreflang` yang benar. Kalau tidak penting, pertimbangkan untuk menghapus toggle EN agar kode lebih sederhana.

### 6.4 (P1) Halaman layanan terlalu tipis untuk topik kesehatan
Jumlah kata di `<main>`, di luar header dan footer: akupunktur **207**, hidroterapi **256**, fisioterapi **212**, swim course **241**, tentang kami **275**.

Topik kesehatan termasuk YMYL, sehingga Google menuntut bukti keahlian (E-E-A-T). Tiap halaman layanan sebaiknya menjawab:
- Biaya atau kisaran harga per sesi, atau minimal "mulai dari"
- Durasi satu sesi dan perkiraan jumlah sesi
- Untuk siapa layanan ini, dan siapa yang tidak disarankan (kontraindikasi)
- Persiapan sebelum datang, termasuk pakaian dan jadwal makan
- Siapa terapisnya, dengan nama, gelar, dan nomor STR/SIP kalau relevan
- FAQ khusus layanan tersebut
- Testimoni yang relevan dengan layanan itu
- Link ke layanan terkait (misalnya Hidroterapi ↔ Fisioterapi)

Klaim medis seperti GERD, hipertensi, mual kemoterapi, dan persiapan bayi tabung (`AkupunkturClient.tsx:23, 29`) perlu didampingi keterangan "ditinjau oleh drg. Arini Jannata, S.Tr.Akup." beserta tanggal tinjauan, dan disclaimer bahwa terapi ini bersifat pendamping.

### 6.5 (P1) Arsitektur URL dan structured data
- **`/layanan` mengembalikan 404**, padahal breadcrumb setiap halaman layanan menunjuk ke "Layanan" (dengan URL `/#layanan`, di keempat `app/layanan/*/page.tsx`). Buat halaman hub `/layanan` yang berisi ringkasan 4 layanan dan pakai URL itu di breadcrumb.
- **Person schema** untuk pendiri dan terapis: `founder` dan `employee` pada `MedicalClinic`, masing-masing dengan `hasCredential` dan `jobTitle`. Ini sinyal E-E-A-T langsung.
- **`VideoObject`** untuk 3–4 reels (dengan `thumbnailUrl`, `uploadDate`, `embedUrl`), supaya bisa muncul di hasil video.
- **`priceRange: "$$"`** tidak bermakna untuk pasar Indonesia. Ganti dengan kisaran nyata, misalnya `"Rp150.000–Rp500.000"`.
- **`openingHoursSpecification`**: perbaiki jam (§1.4), dan buat entri terpisah kalau jam Sabtu berbeda.
- **`medicalSpecialty`** hanya `Physiotherapy`. Akupunktur bisa dinyatakan lewat `availableService` dengan tipe `MedicalTherapy` atau `TherapeuticProcedure`.

### 6.6 (P2) Gambar
- Banyak nama file tidak deskriptif (`1669435688176.jpg`, `1670255493152.jpg`), dan ada yang memakai tanda kurung (`dicky(instruktur).jpg`). Ganti nama dengan pola seperti `kolam-hidroterapi-privat-semarang.jpg` atau `terapis-dicky-instruktur-renang.jpg`.
- Alt text banyak memakai Title Case dan mengulang "Lotus Semarang" seperti daftar kata kunci. Tulis alt sebagai deskripsi gambar yang natural, misalnya "Fisioterapis mendampingi pasien berlatih dengan dumbel ringan di kolam".
- Alt foto tim hanya berisi nama. Tambahkan peran, misalnya "Ayun, terapis akupunktur Lotus".
- Tambahkan field `images` pada `app/sitemap.ts` (didukung Next 15) agar foto masuk ke Google Images.

### 6.7 (P2) Lain-lain
- `sitemap.ts`: `lastModified: new Date()` untuk semua URL membuat Google mengabaikan nilainya. `changeFrequency` dan `priority` juga diabaikan Google. Isi tanggal edit yang sebenarnya.
- Footer tidak punya link ke Reservasi dan FAQ. Halaman layanan tidak saling menautkan.
- Sebagian link internal memakai `<a href>` (`Hero.tsx`, `ServicesGrid.tsx`, `Footer.tsx`), bukan `next/link`. Akibatnya navigasi memuat ulang seluruh halaman dan tidak ada prefetch.
- Meta `keywords` diabaikan Google. Tidak merugikan, tapi tidak perlu dirawat.

---

## 7. Rencana kerja yang disarankan

**Sprint 1 — perbaikan cepat dengan dampak besar (±1–2 hari)**
1. Tambahkan key terjemahan yang hilang dan perbaiki fallback `t()` (§1.1).
2. Perbaiki ID video duplikat, `justify-center` reels, `id="kontak"` ganda, dan event analytics (§1.2, §1.3, §1.7, §1.8).
3. Konfirmasi jam buka dan jadikan satu konstanta (§1.4).
4. Hapus `opacity: 0` dari elemen di atas lipatan, tambahkan `MotionConfig reducedMotion="user"` dan CSS reduced motion (§2.1, §2.2).
5. Perbaiki 19 class yang tidak ter-generate dan pasang lint Tailwind (§1.5, §1.6).
6. Render jawaban FAQ di HTML (§6.2).
7. Hapus angka likes palsu dan perbaiki alt `memoria.jpg` (§1.9, §1.10).
8. Hapus axis font SOFT/WONK (§5.3).

**Sprint 2 — aksesibilitas dan UX konversi (±3–4 hari)**
1. Dropdown keyboard, kartu galeri/reels jadi `<button>`, modal dengan `<dialog>`, skip link (§3.1, §3.2).
2. Label form, validasi, fokus pada step wizard, blokir tanggal lampau dan Minggu (§3.3, §1.11).
3. Kontras, ukuran teks minimum, tap target 44 px (§3.4, §3.5).
4. Bar CTA tetap di bawah layar mobile, satukan alur kontak dan reservasi (§4.1).
5. Navbar dan Footer dipindah ke layout, `lang` mengikuti bahasa (§3.6).

**Sprint 3 — arsitektur, konten, dan SEO (±1–2 minggu, sebagian butuh input klien)**
1. Template `ServicePage` + data, hub `/layanan`, dan konten per layanan sesuai §6.4 (butuh harga, durasi, dan kredensial dari klien).
2. Server Components dan LazyMotion (§5.2).
3. Person, VideoObject, dan perbaikan schema lain (§6.5).
4. Rapikan token desain: palet, radius, ukuran display; hapus kode dan gambar mati (§4.2, §4.5, §5.4).
5. Keputusan soal bahasa Inggris: route `/en` atau hapus toggle (§6.3).
6. Arah visual: kurangi eyebrow dan kartu, beri ruang lebih ke foto asli, warna layanan sebagai wayfinding (§4.3).

**Data yang perlu diminta dari klien**: jam operasional final (termasuk Sabtu), kisaran harga per layanan, durasi sesi, nomor STR/SIP terapis (kalau ingin ditampilkan), foto Nikmah dan Esti, logo SVG, ID video reels ke-4 yang benar, dan apakah versi bahasa Inggris memang dibutuhkan.
