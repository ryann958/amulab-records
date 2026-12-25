"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="container section" role="alert">
      <p className="section-kicker">Terjadi kendala</p>
      <h1>Halaman belum dapat dimuat.</h1>
      <button className="button" onClick={reset} type="button">
        Coba lagi
      </button>
    </main>
  );
}