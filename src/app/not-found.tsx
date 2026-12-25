export default function NotFoundPage() {
  return (
    <main className="container section">
      <p className="section-kicker">404 · Tidak ditemukan</p>
      <h1>Halaman ini belum tersedia.</h1>
      <a className="text-link" href="/artists">
        Kembali ke halaman artis <span aria-hidden="true">↗</span>
      </a>
    </main>
  );
}