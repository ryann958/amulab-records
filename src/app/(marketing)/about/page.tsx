import type { Metadata } from "next";
import Image from "next/image";
import MobileNavigation from "@/components/mobile-navigation";
import { artistSpotlight, featuredArtists } from "@/data/artists";
import AmulabWordmark from "@/components/amulab-wordmark";
import ArtistMediaCard from "@/components/artists/artist-media-card";
import MagicRings from "@/components/artists/magic-rings";
import ArtistPageMotion from "../artists/page-motion";

export const metadata: Metadata = {
  title: "Tentang Amulab",
  description:
    "Kenali arah, nilai, dan prinsip kerja Amulab Records dalam mendukung perjalanan musik artis.",
};

const navigation = [
  { label: "Tentang", href: "/about" },
  { label: "Layanan", href: "/artists#layanan" },
  { label: "Artis", href: "#artis" },
  { label: "Cerita", href: "/artists#cerita" },
  { label: "Kontak", href: "/contact" },
];

const aboutArtists = [
  artistSpotlight,
  ...featuredArtists.filter((artist) => artist.imageSrc),
];

const values = [
  {
    number: "01",
    title: "Artis sebagai pusat",
    description:
      "Kebutuhan, karakter, dan tujuan artis menjadi titik awal percakapan.",
  },
  {
    number: "02",
    title: "Terbuka dan jelas",
    description:
      "Ruang lingkup layanan dan langkah kolaborasi dibicarakan dengan jujur.",
  },
  {
    number: "03",
    title: "Menghargai karya",
    description:
      "Setiap karya memiliki identitas dan arah yang layak dijaga.",
  },
  {
    number: "04",
    title: "Bertumbuh bersama",
    description:
      "Kami mengutamakan proses yang relevan dan berkelanjutan, bukan janji hasil instan.",
  },
];

const principles = [
  {
    number: "01",
    title: "Pahami ceritanya",
    description:
      "Kenali karya, tujuan, dan kebutuhan yang ingin dibicarakan oleh artis.",
  },
  {
    number: "02",
    title: "Pilih dukungan yang relevan",
    description:
      "Bahas distribusi, publishing, atau promosi sesuai kebutuhan karya.",
  },
  {
    number: "03",
    title: "Jaga komunikasi tetap jelas",
    description:
      "Selaraskan ruang lingkup dan langkah berikutnya secara terbuka.",
  },
];

function NavigationLinks() {
  return navigation.map((item) => (
    <a key={item.href} href={item.href}>
      {item.label}
    </a>
  ));
}

export default function AboutPage() {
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

          <a className="header-cta" href="/contact">
            Mari berkolaborasi <span aria-hidden="true">↗</span>
          </a>

          <MobileNavigation
            action={{ label: "Mari berkolaborasi", href: "/contact" }}
            links={navigation}
          />
        </div>
      </header>

      <main>
        <MagicRings />
        <section className="container about-hero" aria-labelledby="about-title">
          <div className="about-hero__copy" data-reveal="up">
            <div className="about-hero__intro">
              <Image
                alt="Logo Amulab Records"
                className="about-hero__logo"
                height={64}
                src="/images/amulab-logo.png"
                width={64}
              />
              <p className="eyebrow">Tentang Amulab Records</p>
            </div>
            <h1 id="about-title">
              Di balik setiap karya, <em>ada perjalanan.</em>
            </h1>
            <div className="about-hero__lower">
              <p className="about-hero__description">
                Amulab Records berfokus pada distribusi digital, publishing,
                dan dukungan promosi—dengan artis dan karya mereka sebagai
                titik awal.
              </p>
              <div className="hero__actions">
                <a className="button" href="#artis">
                  Kenali roster <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link" href="/contact">
                  Diskusi kerja sama <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="container section about-story" id="tentang">
          <div className="about-story__intro" data-reveal="left">
            <p className="section-kicker">Cerita kami</p>
            <h2>
              Setiap artis punya cerita dan kebutuhan yang berbeda.
            </h2>
          </div>
          <div className="about-story__content" data-reveal="right">
            <p>
              Kami percaya dukungan musik sebaiknya tidak berangkat dari satu
              formula untuk semua. Amulab ingin membantu artis memahami pilihan
              dan menyusun langkah yang sesuai dengan karya serta arah mereka.
            </p>
            <div className="about-direction">
              <article className="about-direction__item">
                <span>Misi</span>
                <h3>
                  Memberi dukungan musik yang jelas dan relevan bagi perjalanan
                  artis.
                </h3>
              </article>
              <article className="about-direction__item">
                <span>Visi</span>
                <h3>
                  Menjadi ruang kolaborasi yang memberi tempat bagi karya untuk
                  bertumbuh.
                </h3>
              </article>
            </div>
          </div>
        </section>

        <section className="container section about-artists" id="artis">
          <div className="section-heading" data-reveal="up">
            <div>
              <p className="section-kicker">Artis Amulab</p>
              <h2>Kenali para artis di balik karya.</h2>
            </div>
            <p className="section-heading__aside">
              Setiap artis membawa identitas dan perjalanan musiknya sendiri.
            </p>
          </div>
          <div className="about-artists__grid">
            {aboutArtists.map((artist, index) => (
              <article
                className="about-artists__card"
                data-parallax
                data-reveal="up"
                key={artist.id}
              >
                <ArtistMediaCard
                  alt={`${artist.name}, artis Amulab Records`}
                  className="about-artists__media"
                  height={1024}
                  imageClassName="about-artists__image"
                  sizes="(max-width: 720px) 45vw, (max-width: 1023px) 46vw, (max-width: 1600px) 24vw, (max-width: 2200px) 22vw, 520px"
                  src={artist.imageSrc}
                  tone={artist.portraitTone}
                  width={768}
                >
                  <span className="about-artists__label">{artist.genre}</span>
                </ArtistMediaCard>
                <div className="about-artists__details">
                  <span>
                    {String(index + 1).padStart(2, "0")} / AMULAB RECORDS
                  </span>
                  <h3>{artist.name}</h3>
                  <p>{artist.genre}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container section about-values" id="nilai">
          <div className="section-heading" data-reveal="up">
            <div>
              <p className="section-kicker">Nilai yang kami pegang</p>
              <h2>Prinsip di balik setiap kolaborasi.</h2>
            </div>
            <p className="section-heading__aside">
              Nilai ini berangkat dari komitmen Amulab untuk bekerja secara
              berorientasi pada artis, jelas, dan saling menghargai.
            </p>
          </div>
          <div className="about-values__grid">
            {values.map((value) => (
              <article
                className="about-value"
                data-reveal="up"
                key={value.number}
              >
                <span>{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-approach section" id="pendekatan">
          <div className="container">
            <div className="section-heading" data-reveal="up">
              <div>
                <p className="section-kicker">Prinsip kolaborasi</p>
                <h2>Dukungan dimulai dengan mendengarkan.</h2>
              </div>
              <p className="section-heading__aside">
                Setiap bentuk kerja sama dibicarakan berdasarkan kebutuhan
                artis dan karya.
              </p>
            </div>
            <div className="about-approach__grid">
              {principles.map((principle) => (
                <article
                  className="about-approach__item"
                  data-reveal="up"
                  key={principle.number}
                >
                  <span>{principle.number}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="container contact-band about-contact">
          <div data-reveal="left">
            <p className="section-kicker">Mulai percakapan</p>
            <h2>Punya karya yang ingin kamu bicarakan?</h2>
          </div>
          <a className="button" href="/contact">
            Hubungi Amulab <span aria-hidden="true">↗</span>
          </a>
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
            <a href="#artis">Artis</a>
            <a href="/contact">Kontak</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}