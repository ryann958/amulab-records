# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## AMULAB RECORDS --- Website, Artist Portal, dan Admin Platform

**Dokumen:** PRD + Design & Implementation Blueprint\
**Versi:** 1.0\
**Status:** Draft untuk dikerjakan oleh coding agent di VS Code\
**Bahasa dokumen:** Indonesia\
**Produk:** Amulab Records\
**Referensi visual:** Believe for Artists (referensi arah kualitas dan
pengalaman, bukan untuk menyalin identitas, aset, atau kode)

------------------------------------------------------------------------

# 1. Ringkasan Produk

Amulab Records adalah platform perusahaan musik yang menggabungkan
website publik perusahaan, portal artis/label, dan panel administrasi
internal. Website publik harus membangun kepercayaan, menjelaskan
layanan, menampilkan roster artis, serta mengarahkan calon artis/label
untuk menghubungi Amulab.

Portal artis disiapkan sebagai area privat untuk melihat katalog
rilisan, performa streaming, laporan, dan pendapatan/royalti. Panel
admin digunakan tim Amulab untuk mengelola artis, rilisan, laporan,
platform digital, pengguna, dan data keuangan.

Produk dikembangkan bertahap. Versi awal memprioritaskan website publik
yang rapi dan responsif. Fitur portal dan admin boleh dibangun dengan
data dummy terlebih dahulu, tetapi struktur harus siap dihubungkan ke
backend nyata.

## 1.1 Tujuan bisnis

-   Membangun citra Amulab Records sebagai mitra distribusi dan layanan
    musik yang profesional.
-   Menjelaskan layanan perusahaan secara mudah dipahami.
-   Menampilkan artis, rilisan, berita, mitra, dan pencapaian secara
    terstruktur.
-   Menghasilkan prospek melalui formulir kontak/kerja sama.
-   Menyediakan fondasi portal artis untuk katalog, analitik, laporan,
    dan royalti.
-   Menyediakan panel admin untuk operasi internal.

## 1.2 Prinsip produk

1.  **Professional first:** visual premium, rapi, percaya diri, tidak
    terlihat seperti template generik.
2.  **Artist-centric:** artis dan karya musik menjadi pusat cerita.
3.  **Data clarity:** angka streaming dan pendapatan mudah dibaca serta
    memiliki periode dan sumber yang jelas.
4.  **Trust and transparency:** jangan menampilkan klaim, angka, mitra,
    atau testimoni palsu.
5.  **Responsive:** pengalaman konsisten di desktop, tablet, dan ponsel.
6.  **Accessible:** kontras, fokus keyboard, label form, dan struktur
    semantik harus diperhatikan.
7.  **Maintainable:** komponen reusable, tipe data jelas, dan pemisahan
    area publik, portal, serta admin.

------------------------------------------------------------------------

# 2. Ruang Lingkup Produk

## 2.1 Area A --- Website publik

URL dasar: `/`

Halaman: - `/` --- Homepage - `/about` --- Tentang Amulab - `/artists`
--- Daftar artis - `/artists/[slug]` --- Profil artis publik -
`/services` --- Ringkasan layanan - `/services/distribution` ---
Distribusi musik digital - `/services/publishing` --- Music publishing -
`/services/marketing` --- Marketing dan promosi -
`/services/label-services` --- Layanan label - `/news` --- Berita dan
artikel - `/news/[slug]` --- Detail artikel - `/partners` ---
Mitra/platform (hanya mitra terverifikasi) - `/careers` --- Karier
(opsional; tampilkan hanya jika ada lowongan) - `/contact` --- Kontak
dan formulir kerja sama

## 2.2 Area B --- Autentikasi

URL: - `/login` - `/register` (opsional, sebaiknya undangan admin pada
fase awal) - `/forgot-password` - `/reset-password`

## 2.3 Area C --- Portal artis/label

URL dasar: `/dashboard`

Halaman: - `/dashboard` --- Ringkasan - `/dashboard/overview` -
`/dashboard/artists` - `/dashboard/artists/[id]` -
`/dashboard/releases` - `/dashboard/releases/[id]` -
`/dashboard/tracks` - `/dashboard/analytics` - `/dashboard/royalties` -
`/dashboard/reports` - `/dashboard/platforms` -
`/dashboard/statements` - `/dashboard/notifications` -
`/dashboard/profile` - `/dashboard/settings`

## 2.4 Area D --- Admin internal

URL dasar: `/admin`

Halaman: - `/admin` --- Ringkasan operasional - `/admin/users` -
`/admin/artists` - `/admin/releases` - `/admin/finance` -
`/admin/reports` - `/admin/settings`

## 2.5 Di luar cakupan versi awal

-   Distribusi otomatis langsung ke DSP.
-   Integrasi API Spotify, Apple Music, YouTube, TikTok, atau DSP lain
    tanpa akses dan persetujuan resmi.
-   Pembayaran royalti otomatis.
-   Kontrak digital dan tanda tangan elektronik.
-   Aplikasi mobile native.
-   Chat real-time.
-   Klaim pendapatan real-time jika sumber datanya belum tersedia.

Semua fitur tersebut harus dianggap fase lanjutan dan tidak boleh
dipresentasikan sebagai fitur aktif sebelum benar-benar terintegrasi.

------------------------------------------------------------------------

# 3. Target Pengguna dan Hak Akses

## 3.1 Pengunjung publik

Dapat melihat semua halaman publik, mencari artis/rilisan/berita, dan
mengirim formulir kontak.

## 3.2 Artis atau manajer

Dapat melihat hanya data yang diizinkan untuk akun/organisasinya: -
Ringkasan performa. - Artis dan rilisan yang terhubung. - Data streaming
berdasarkan periode dan platform. - Laporan dan pernyataan royalti yang
telah dipublikasikan admin. - Profil dan pengaturan akun.

## 3.3 Admin

Dapat mengelola data operasional sesuai izin: - Pengguna dan akses. -
Artis, label, rilisan, dan track. - Data laporan dan periode. - Data
royalti/statement. - Konten website. - Pengaturan platform dan
konfigurasi.

## 3.4 Super admin

Memiliki seluruh izin admin, termasuk pengaturan peran dan audit
aktivitas. Akses sensitif harus dicatat.

**Aturan keamanan:** jangan hanya menyembunyikan menu di frontend. Semua
endpoint dan query backend wajib memeriksa autentikasi, role, dan
kepemilikan data.

------------------------------------------------------------------------

# 4. Arah Desain dan Identitas Visual

## 4.1 Arah kreatif

Gunakan arah **Modern Music Industry / Premium Editorial / Minimal
Corporate**. Website terasa seperti perusahaan musik global: tegas,
editorial, berani menggunakan fotografi, namun tetap sederhana dan mudah
dinavigasi.

Referensi Believe hanya untuk inspirasi kualitas layout, hierarki
konten, dan pengalaman pengguna. Jangan menyalin logo, copywriting,
foto, ilustrasi, atau komposisi unik milik Believe.

## 4.2 Karakter visual

-   Bersih, modern, editorial, dan premium.
-   Ruang kosong cukup; jangan memenuhi layar dengan kartu.
-   Foto artis dan artwork menjadi elemen visual utama.
-   Headline besar dan singkat.
-   Navigasi sederhana.
-   Animasi halus dan fungsional.
-   Hindari gradient berlebihan, efek glassmorphism berlebihan, dan
    dekorasi yang tidak membantu konten.

## 4.3 Design tokens awal

Agent boleh mengusulkan penyempurnaan, tetapi seluruh UI harus memakai
token terpusat.

**Warna dasar yang disarankan:** - Background utama: `#F7F7F5` atau
putih hangat. - Surface: `#FFFFFF`. - Teks utama: `#151515`. - Teks
sekunder: `#686868`. - Border: `#E7E7E4`. - Accent: pilih satu warna
khas Amulab setelah logo/brand direction dikonfirmasi. - Dark section:
`#111111` dengan teks putih.

Jangan mengunci warna accent final jika brand guideline/logo resmi belum
tersedia. Buat CSS variables agar mudah diganti.

**Tipografi:** - Gunakan keluarga sans-serif modern untuk body dan UI. -
Gunakan display sans-serif tegas untuk headline. - Utamakan font
lokal/self-hosted atau font yang lisensinya jelas. - Tetapkan skala:
display, H1, H2, H3, body, small, caption. - Headline responsif
menggunakan `clamp()`.

**Layout:** - Kontainer desktop terpusat dengan max-width konsisten. -
Grid 12 kolom untuk desktop bila diperlukan. - Jarak antarbagian
lapang. - Radius komponen moderat dan konsisten. - Border tipis, shadow
minimal.

## 4.4 Motion dan interaksi

-   Transisi hover 150--250 ms.
-   Reveal saat scroll hanya jika tidak mengganggu.
-   Menu mobile memiliki state buka/tutup yang jelas.
-   Animasi harus menghormati `prefers-reduced-motion`.
-   Jangan menambahkan animasi berat pada setiap elemen.
-   Semua kontrol interaktif memiliki hover, focus, active, disabled,
    dan loading state.

## 4.5 Responsive breakpoints

Gunakan breakpoint Tailwind sebagai dasar: - Mobile: default, sekitar
360--639 px. - Tablet: `sm`/`md`, sekitar 640--1023 px. - Desktop: `lg`,
sekitar 1024--1279 px. - Wide: `xl` ke atas.

Uji minimal pada lebar 360, 390, 768, 1024, 1280, dan 1440 px. Hindari
horizontal overflow.

------------------------------------------------------------------------

# 5. Spesifikasi Halaman Website Publik

## 5.1 Homepage `/`

Urutan bagian yang disarankan: 1. Header/navbar: logo, Artists,
Services, About, News, Contact, tombol CTA. 2. Hero: headline kuat,
subheadline singkat, CTA utama dan sekunder, visual artist/music. 3.
Brand statement: siapa Amulab dan nilai yang ditawarkan. 4. Services
overview: kartu/section layanan utama. 5. Featured artists: roster
pilihan dengan foto dan nama. 6. Why Amulab / capabilities: keunggulan
yang benar-benar dapat dibuktikan. 7. Artist stories/testimonials: hanya
testimoni dengan izin dan sumber nyata. 8. Partners/platforms: logo
hanya untuk mitra yang memiliki hubungan resmi dan izin penggunaan. 9.
News/insights: artikel terbaru. 10. CTA akhir: ajakan mengirim
demo/menjalin kerja sama. 11. Footer: navigasi, alamat/kontak resmi,
sosial, kebijakan privasi.

Acceptance criteria: - Hero langsung menjelaskan nilai Amulab. - CTA
terlihat tanpa harus scroll jauh. - Semua section memiliki spacing dan
hierarki konsisten. - Featured artists berasal dari data, bukan
hard-coded berulang di banyak tempat. - Tidak ada klaim atau logo mitra
fiktif.

## 5.2 About `/about`

Konten: - Misi dan visi. - Cerita perusahaan. - Nilai kerja. - Tim
(opsional, hanya jika data disetujui). - CTA kerja sama.

## 5.3 Artists `/artists`

Fitur: - Grid foto artis. - Nama dan genre (jika tersedia). - Search
berdasarkan nama. - Filter genre (jika jumlah artis cukup). - Pagination
atau load more jika data banyak. - Empty state jika belum ada artis
publik. - Kartu menuju `/artists/[slug]`.

Profil artis: - Foto/hero. - Nama artis, bio, genre. - Rilisan
pilihan. - Link sosial/streaming yang sudah diverifikasi. - CTA atau
kontak manajemen bila relevan.

## 5.4 Services

Setiap halaman layanan harus memiliki: - Hero dengan manfaat utama. -
Penjelasan layanan. - Proses kerja. - Siapa yang cocok menggunakan
layanan. - FAQ. - CTA kontak.

Jangan menjanjikan hasil streaming, pendapatan, playlist placement, atau
keberhasilan komersial.

## 5.5 News

Fitur: - Daftar artikel dengan kategori, tanggal, thumbnail, dan
ringkasan. - Detail artikel dengan judul, tanggal, penulis, gambar, isi,
dan artikel terkait. - Metadata SEO dan Open Graph. - Artikel harus
dikelola dari sumber data/CMS yang jelas pada fase implementasi.

## 5.6 Contact

Form minimal: - Nama. - Email. - Nama artis/label (opsional). - Jenis
kebutuhan. - Pesan. - Persetujuan kebijakan privasi.

Kriteria: - Validasi sisi klien dan server. - State loading, sukses, dan
gagal. - Proteksi spam/rate limit pada backend. - Jangan menampilkan
data pribadi di URL atau log publik.

------------------------------------------------------------------------

# 6. Spesifikasi Portal Artis

## 6.1 Prinsip dashboard

Dashboard berbeda secara visual dari website marketing, tetapi tetap
menggunakan brand tokens Amulab. Utamakan kejelasan data, navigasi
sidebar, tabel yang mudah dipindai, dan tampilan mobile.

## 6.2 Dashboard overview

Komponen: - Greeting dan pemilih periode. - Total streams untuk periode
terpilih. - Estimasi pendapatan (jelaskan sebagai estimasi jika memang
estimasi). - Total rilisan aktif. - Performa per platform. - Grafik tren
streaming. - Grafik tren pendapatan jika data tersedia. - Top tracks. -
Recent releases. - Notifikasi/laporan terbaru.

Setiap metrik wajib menunjukkan: - Label. - Nilai. - Periode. -
Satuan. - Sumber data atau status estimasi. - Perbandingan periode
sebelumnya hanya jika datanya valid.

## 6.3 Artists

-   Daftar artis yang dimiliki/diakses akun.
-   Detail profil artis.
-   Rilisan terkait.
-   Status data.
-   Search/filter bila diperlukan.

## 6.4 Releases dan tracks

Release fields: - Judul rilisan. - Artis utama dan artis kolaborator. -
Tipe (single, EP, album). - Artwork. - Tanggal rilis. - UPC (jika
tersedia). - Label. - Status. - Daftar track.

Track fields: - Judul track. - Artis. - Durasi. - ISRC (jika
tersedia). - Explicit flag. - Status metadata.

Jangan membuat form yang mengklaim mengirim rilisan ke DSP sebelum
pipeline distribusi nyata tersedia.

## 6.5 Analytics

-   Filter rentang tanggal.
-   Filter artis, rilisan, track, dan platform.
-   Total stream.
-   Grafik tren.
-   Breakdown platform.
-   Top track/release.
-   Tabel data yang dapat diurutkan.
-   Keterangan timezone dan tanggal pembaruan data.

## 6.6 Royalties dan statements

-   Ringkasan pendapatan per periode.
-   Mata uang ditampilkan eksplisit.
-   Status: draft, under review, published, corrected.
-   Breakdown platform/territory bila tersedia.
-   Statement dapat dilihat/diunduh jika file tersedia.
-   Riwayat perubahan dan koreksi.

**Penting:** bedakan `gross revenue`, `net revenue`, `commission`,
`adjustment`, `tax`, dan `payable amount`. Jangan menghitung atau
mengarang nominal jika sumber data belum tersedia. Semua rumus bisnis
harus disetujui pemilik produk/keuangan sebelum implementasi.

## 6.7 Reports

-   Daftar laporan per periode.
-   Filter tanggal/platform/artis.
-   Status import/validasi.
-   Ringkasan dan detail baris.
-   Ekspor CSV hanya untuk data yang memang diizinkan.

## 6.8 Platforms

-   Daftar platform yang datanya tersedia.
-   Status integrasi atau status impor.
-   Tanggal data terakhir.
-   Jangan menampilkan logo sebagai tanda kemitraan resmi jika belum
    disetujui.

------------------------------------------------------------------------

# 7. Spesifikasi Admin

Admin harus mendukung: - CRUD artis. - CRUD label/organisasi bila
diperlukan. - CRUD release dan track. - Pengelolaan akun dan role. -
Impor laporan dari CSV/XLSX pada fase berikutnya. - Validasi format file
dan baris data. - Mapping nama platform. - Pengelolaan periode
laporan. - Review dan publikasi statement. - Pengelolaan konten
berita. - Pengaturan konfigurasi. - Audit log untuk perubahan data
penting.

Aksi destruktif harus meminta konfirmasi. Utamakan soft delete atau
archive untuk data bisnis yang perlu dipertahankan.

------------------------------------------------------------------------

# 8. Arsitektur Teknis

## 8.1 Stack yang ditetapkan

-   Framework: Next.js App Router.
-   Bahasa: TypeScript strict.
-   UI: React.
-   Styling: Tailwind CSS.
-   Motion: Framer Motion (secukupnya).
-   Icons: Lucide React.
-   Charts: Recharts.
-   Forms: React Hook Form + Zod.
-   ORM: Prisma.
-   Database: PostgreSQL.
-   Authentication: pilih solusi yang sesuai dan aman; jangan membuat
    autentikasi custom yang tidak teruji.
-   Testing: unit/integration/e2e dipilih sesuai kebutuhan proyek.

Versi package harus mengikuti versi yang kompatibel saat implementasi.
Agent harus memeriksa `package.json` dan dokumentasi resmi sebelum
menambahkan atau mengubah konfigurasi.

## 8.2 Struktur kode

-   `src/app`: route, layouts, loading/error boundaries.
-   `src/components`: komponen reusable yang dikelompokkan berdasarkan
    domain.
-   `src/lib`: koneksi database, auth, helper, integrasi.
-   `src/types`: tipe domain.
-   `src/config`: konfigurasi navigasi dan situs.
-   `src/data`: data mock terpusat untuk prototipe.
-   `src/hooks`: custom hooks.
-   `src/utils`: helper format.
-   `public`: aset statis.
-   `prisma`: schema dan migrations.
-   `docs`: dokumentasi.

Gunakan server components secara default. Tambahkan `"use client"` hanya
untuk komponen yang membutuhkan state, event handler, browser API, atau
library client.

## 8.3 Data dan mock mode

Pada tahap desain, gunakan data mock yang diberi label jelas. Pisahkan
mock data dari komponen UI. Jangan mencampur data contoh dengan data
produksi.

Buat satu sumber data bertipe untuk: - Artists. - Releases. - Tracks. -
Platforms. - Streaming reports. - Royalty statements. - News articles.

Mock angka harus ditandai sebagai contoh/demo. Jangan membuatnya tampak
sebagai data pendapatan nyata Amulab.

## 8.4 Database --- rancangan entitas awal

Entitas yang perlu dipertimbangkan: - User - Role / Permission -
Organization / Label - Artist - ArtistMembership - Release - Track -
Platform - Territory - ReportImport - StreamingRecord -
RoyaltyStatement - RoyaltyLineItem - NewsArticle - ContactSubmission -
AuditLog

Relasi, unique constraints, indeks, retention, dan aturan akses harus
dirancang sebelum migration produksi. Jangan langsung menganggap
rancangan ini final tanpa review.

## 8.5 Environment variables

-   Simpan rahasia hanya di `.env.local` atau secret manager.
-   `.env.example` hanya berisi nama variabel dan placeholder.
-   Jangan commit password, API key, token, atau credential.
-   Validasi environment variables di server saat aplikasi berjalan.

------------------------------------------------------------------------

# 9. Keamanan, Privasi, dan Kepatuhan

-   Terapkan autentikasi dan otorisasi di server.
-   Pastikan artis hanya dapat mengakses data miliknya/organisasinya.
-   Validasi seluruh input di server menggunakan schema.
-   Rate limit endpoint sensitif.
-   Lindungi upload file: tipe, ukuran, nama, dan lokasi penyimpanan.
-   Hindari menyimpan token rahasia di browser.
-   Terapkan CSRF/session protections sesuai mekanisme auth.
-   Gunakan HTTPS pada deployment.
-   Catat perubahan sensitif melalui audit log.
-   Sediakan privacy policy dan terms sebelum menerima data pengguna
    secara produksi.
-   Minimalkan data pribadi yang dikumpulkan.
-   Tentukan kebijakan backup, retensi, dan penghapusan data.

------------------------------------------------------------------------

# 10. SEO, Aksesibilitas, dan Performa

## SEO

-   Metadata title/description unik per halaman.
-   Open Graph/Twitter metadata.
-   Sitemap dan robots.
-   Canonical URL jika diperlukan.
-   Heading hierarchy yang benar.
-   Alt text bermakna untuk gambar.
-   Structured data hanya jika informasinya benar.

## Accessibility

-   Semantic HTML.
-   Navigasi keyboard.
-   Focus indicator jelas.
-   Label form eksplisit.
-   Kontras warna memadai.
-   Jangan mengandalkan warna saja untuk status.
-   `prefers-reduced-motion`.
-   Alt text dan caption sesuai konteks.

## Performance

-   Gunakan `next/image` untuk gambar.
-   Ukuran gambar dan rasio konsisten.
-   Lazy load media di luar viewport.
-   Hindari library besar yang tidak diperlukan.
-   Batasi animasi berat.
-   Gunakan font yang dioptimalkan.
-   Targetkan Core Web Vitals yang baik; ukur dengan tooling, jangan
    mengklaim lulus tanpa pengujian.

------------------------------------------------------------------------

# 11. Komponen Desain yang Harus Reusable

Bangun design system sederhana: - Button: primary, secondary, outline,
text, destructive. - Container dan section wrapper. - Typography:
display, heading, body, caption. - Input, textarea, select, checkbox. -
Badge/status. - Card. - Modal/dialog. - Dropdown. - Tabs. -
Breadcrumb. - Pagination. - Table. - Empty state. - Skeleton/loading. -
Alert/toast. - Avatar. - Image frame. - Chart wrapper.

Semua komponen harus memiliki props TypeScript yang jelas dan state
interaksi yang konsisten.

------------------------------------------------------------------------

# 12. Navigasi

## Website publik

-   Home
-   About
-   Artists
-   Services
    -   Distribution
    -   Publishing
    -   Marketing
    -   Label Services
-   News
-   Partners
-   Contact
-   Login / Artist Portal

## Portal artis

-   Overview
-   Artists
-   Releases
-   Tracks
-   Analytics
-   Royalties
-   Reports
-   Platforms
-   Statements
-   Notifications
-   Profile
-   Settings

## Admin

-   Overview
-   Users
-   Artists
-   Releases
-   Finance
-   Reports
-   Settings

Menu harus menyesuaikan role dan viewport. Jangan menampilkan link yang
belum tersedia sebagai fitur aktif; gunakan status "Coming soon" jika
memang dibutuhkan dan disetujui.

------------------------------------------------------------------------

# 13. Konten dan Aset

Sebelum publikasi, siapkan: - Logo resmi Amulab (SVG/PNG). - Brand
colors yang disetujui. - Foto artis dengan izin penggunaan. - Artwork
rilisan yang disetujui. - Deskripsi layanan yang benar. - Profil
perusahaan. - Kontak resmi. - Link sosial resmi. - Testimoni dengan
izin. - Logo mitra dengan izin. - Privacy policy dan terms.

Jika aset belum ada, gunakan placeholder netral yang jelas untuk
prototipe. Jangan mengambil aset Believe atau menggunakannya seolah
milik Amulab.

------------------------------------------------------------------------

# 14. Tahapan Pengerjaan

## Phase 0 --- Audit dan fondasi

-   Periksa struktur project yang sudah ada.
-   Periksa `package.json`, versi Next.js, Tailwind, dan TypeScript.
-   Jangan menimpa file konfigurasi yang sudah bekerja.
-   Buat design tokens dan aturan komponen.
-   Pastikan `npm run dev` dan lint/build berjalan.

## Phase 1 --- Website publik

-   Global layout, navbar, footer.
-   Homepage.
-   About.
-   Artists listing dan detail.
-   Services.
-   News listing dan detail.
-   Contact.
-   Responsive dan SEO.

## Phase 2 --- Design system dan prototipe dashboard

-   Komponen UI.
-   Dashboard shell dan sidebar.
-   Overview dengan mock data.
-   Artists, releases, tracks.
-   Analytics dan chart.
-   Royalties, reports, statements.
-   Empty/loading/error states.

## Phase 3 --- Admin

-   Admin shell.
-   CRUD data.
-   Form validation.
-   Table, filters, search.
-   Role-based UI.

## Phase 4 --- Backend dan database

-   Review schema.
-   PostgreSQL + Prisma.
-   Authentication/authorization.
-   API/server actions.
-   Import laporan.
-   Audit log.
-   Integrasi storage.

## Phase 5 --- Hardening dan launch

-   Security review.
-   Accessibility review.
-   Responsive testing.
-   SEO review.
-   Performance testing.
-   Backup/monitoring.
-   Deployment dan domain.

Setiap fase harus menghasilkan build yang tetap dapat dijalankan.

------------------------------------------------------------------------

# 15. Definition of Done

Sebuah halaman dianggap selesai jika: - Tidak ada error TypeScript. -
Tidak ada error console yang diketahui. - Tampilan desktop dan mobile
sudah diperiksa. - Semua link dan tombol memiliki aksi yang benar. -
Loading, empty, error, dan success state tersedia sesuai kebutuhan. -
Form tervalidasi di server dan klien bila ada backend. - Konten tidak
meluber atau menyebabkan horizontal scroll. - Aksesibilitas dasar
diperiksa. - SEO metadata tersedia untuk halaman publik. - Tidak ada
data palsu yang disajikan sebagai data nyata. - Komponen mengikuti
design tokens dan pola project.

------------------------------------------------------------------------

# 16. Instruksi Khusus untuk Coding Agent di VS Code

Agent harus mengikuti urutan kerja berikut:

1.  Baca dokumen PRD ini sampai selesai.
2.  Audit folder dan file yang sudah ada sebelum membuat perubahan.
3.  Identifikasi file Next.js bawaan yang valid dan pertahankan.
4.  Jangan mengosongkan, menimpa, atau menghapus file yang sudah berisi
    kode tanpa alasan dan persetujuan.
5.  Buat `docs/IMPLEMENTATION_PLAN.md` berisi checklist per fase dan
    status.
6.  Buat `docs/DESIGN_SYSTEM.md` berisi warna, tipografi, spacing, grid,
    radius, shadow, breakpoint, dan aturan motion.
7.  Implementasikan Phase 0 terlebih dahulu.
8.  Setelah fondasi lolos build, lanjutkan Phase 1.
9.  Jangan mengerjakan semua fitur sekaligus dalam satu perubahan besar.
10. Gunakan data mock yang terpusat dan diberi label demo.
11. Jangan mengarang integrasi DSP, angka royalti, kemitraan, testimoni,
    atau klaim bisnis.
12. Jangan menambahkan package tanpa kebutuhan yang jelas.
13. Setelah setiap fase, jalankan lint, typecheck (jika tersedia), dan
    build; perbaiki error sebelum lanjut.
14. Laporkan file yang dibuat/diubah, fitur yang selesai, command
    pengujian, hasil pengujian, dan pekerjaan tersisa.
15. Jika ada keputusan bisnis yang belum jelas, buat asumsi yang aman
    dan dokumentasikan; tanyakan hanya jika keputusan tersebut
    menghambat implementasi.

## Prompt awal untuk coding agent

> Baca `PRD.md` dari awal sampai akhir dan audit project Amulab Records
> yang sedang terbuka. Tujuanmu adalah membangun website perusahaan
> musik yang premium, modern, editorial, dan responsif, dengan kualitas
> pengalaman setara website perusahaan distribusi musik profesional.
> Gunakan Believe for Artists hanya sebagai referensi arah desain,
> jangan menyalin aset, identitas, atau kontennya.
>
> Jangan langsung membuat semua fitur. Mulai dari Phase 0: audit
> project, pertahankan konfigurasi yang valid, pastikan aplikasi dapat
> dijalankan, lalu buat `docs/IMPLEMENTATION_PLAN.md` dan
> `docs/DESIGN_SYSTEM.md`. Setelah fondasi stabil, kerjakan Phase 1
> sesuai PRD. Gunakan komponen reusable, TypeScript strict, Tailwind,
> aksesibilitas, SEO, dan responsive design. Jangan mengarang data
> bisnis atau mengklaim integrasi yang belum dibuat. Jalankan
> pemeriksaan kualitas setelah setiap fase dan laporkan hasilnya.

------------------------------------------------------------------------

# 17. Keputusan yang Masih Perlu Dikonfirmasi

Hal-hal berikut jangan diasumsikan final oleh agent: - Logo dan brand
color final Amulab. - Bahasa utama website: Indonesia, Inggris, atau
bilingual. - Apakah pendaftaran portal terbuka atau hanya melalui
undangan. - Struktur komisi dan perhitungan royalti. - Sumber laporan
streaming dan frekuensi pembaruan. - Apakah dashboard dipakai artis,
label, manajer, atau seluruhnya. - Penyedia hosting, database, email,
dan file storage. - Integrasi DSP dan status akses API resmi.

**Prioritas rekomendasi:** selesaikan website publik dan design system
terlebih dahulu, lalu prototipe dashboard menggunakan data demo, baru
integrasikan database dan data royalti yang sebenarnya.
