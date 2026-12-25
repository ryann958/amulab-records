import type { Metadata } from "next";
import AmulabWordmark from "@/components/amulab-wordmark";
import MobileNavigation from "@/components/mobile-navigation";
import MagicRings from "@/components/artists/magic-rings";
import ArtistPageMotion from "../artists/page-motion";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Amulab Records untuk membicarakan distribusi digital, publishing, promosi, atau kerja sama musik.",
};

const navigation = [
  { label: "Tentang", href: "/about" },
  { label: "Layanan", href: "/artists#layanan" },
  { label: "Artis", href: "/artists#artis" },
  { label: "Cerita", href: "/artists#cerita" },
  { label: "Kontak", href: "#atas" },
];

function NavigationLinks() {
  return navigation.map((item) => (
    <a key={item.href} href={item.href}>
      {item.label}
    </a>
  ));
}

export default function ContactPage() {
  return (
    <div className="page-shell" id="atas">
      <ArtistPageMotion />
      <header className="site-header">
        <div className="container header-inner">
          <a
            className="wordmark"
            href="/artists"
            aria-label="Amulab Records, ke halaman artis"
          >
            <AmulabWordmark />
          </a>

          <nav className="desktop-nav" aria-label="Navigasi utama">
            <NavigationLinks />
          </nav>

          <a className="header-cta" href="#formulir">
            Isi formulir <span aria-hidden="true">↗</span>
          </a>

          <MobileNavigation
            action={{ label: "Isi formulir", href: "#formulir" }}
            links={navigation}
          />
        </div>
      </header>

      <main>
        <MagicRings />
        <section className="container contact-hero" aria-labelledby="contact-title">
          <div className="contact-hero__copy" data-reveal="left">
            <p className="eyebrow">Hubungi Amulab Records</p>
            <h1 id="contact-title">
              Mari mulai percakapan <em>tentang musikmu.</em>
            </h1>
            <p className="contact-hero__description">
              Ceritakan kebutuhan, rencana, atau pertanyaan seputar perjalanan
              musikmu. Isi formulir di bawah agar konteksnya lebih jelas.
            </p>
            <div className="hero__actions">
              <a className="button" href="#formulir">
                Isi formulir <span aria-hidden="true">↘</span>
              </a>
              <a className="text-link" href="/artists#layanan">
                Lihat layanan <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <aside className="contact-hero__note" data-reveal="right">
            <span>UNTUK ARTIS, LABEL, DAN MITRA</span>
            <p>
              Distribusi digital <i>·</i> Music publishing <i>·</i> Strategi
              dan promosi
            </p>
          </aside>
        </section>

        <section
          className="container contact-form-section"
          id="formulir"
          aria-labelledby="contact-form-title"
        >
          <div className="contact-form-section__intro" data-reveal="left">
            <p className="section-kicker">Formulir kontak</p>
            <h2 id="contact-form-title">
              Ceritakan lebih banyak tentang kebutuhanmu.
            </h2>
            <p>
              Isi bagian yang relevan. Kolom bertanda * wajib diisi. Informasi
              profil dan rilisan bersifat opsional.
            </p>
            <ol className="contact-form-section__steps">
              <li>
                <span>01</span> Informasi kontak
              </li>
              <li>
                <span>02</span> Profil artis dan katalog
              </li>
              <li>
                <span>03</span> Kebutuhan dan pesan
              </li>
            </ol>
          </div>
          <div className="contact-form-section__panel" data-reveal="right">
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="wordmark" href="/artists" aria-label="Amulab Records">
            <AmulabWordmark />
          </a>
          <p>© {new Date().getFullYear()} Amulab Records. Hak cipta dilindungi.</p>
          <nav className="footer-links" aria-label="Navigasi footer">
            <a href="/about">Tentang</a>
            <a href="/artists#artis">Artis</a>
            <a href="#formulir">Kontak</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}