# Amulab Records

Situs publik Amulab Records dibangun dengan Next.js, React, dan TypeScript.

## Menjalankan proyek

Gunakan Node.js dan npm:

```bash
npm ci
npm run dev
```

Buka `http://localhost:3000`. Perintah `npm run build` membuat build produksi,
sedangkan `npm run typecheck` menjalankan pemeriksaan TypeScript.

## Halaman yang tersedia

- `/` mengarahkan pengunjung ke `/artists`.
- `/artists` menampilkan artis dan layanan Amulab.
- `/about` menjelaskan Amulab serta menampilkan roster artis.
- `/contact` menyediakan formulir prototipe. Data formulir belum disimpan atau
  dikirim.

## Struktur proyek

- `src/app/` — halaman dan stylesheet aplikasi.
- `src/components/` — komponen antarmuka yang digunakan bersama.
- `src/data/` — data roster artis.
- `public/images/` — logo dan foto artis.
- `docs/PRD-Amulab-Records.md` — spesifikasi produk dan rencana pengembangan.

Route autentikasi, portal, admin, API, dan konten lain belum diimplementasikan;
lihat PRD sebelum menambahkannya.