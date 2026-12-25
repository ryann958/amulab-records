import type { Metadata } from "next";
import AmulabWordmark from "@/components/amulab-wordmark";
import MobileNavigation from "@/components/mobile-navigation";
import { artistSpotlight, featuredArtists } from "@/data/artists";
import ArtistMediaCard from "@/components/artists/artist-media-card";
import MagicRings from "@/components/artists/magic-rings";
import ArtistPageMotion from "./page-motion";

export const metadata: Metadata = {
  title: "Untuk Artis",
  description:
    "Ruang bagi artis untuk mengembangkan karya dan perjalanan musik bersama Amulab Records.",
};

const services = [
  {
    number: "01",
    title: "Distribusi digital",
    description:
      "Dukungan untuk menyiapkan metadata, artwork, dan jadwal rilis karya musik.",
  },
  {
    number: "02",
    title: "Music publishing",
    description:
      "Pendampingan pengelolaan karya dan hak musik sesuai kebutuhan artis.",
  },
  {
    number: "03",
    title: "Strategi & promosi",
    description:
      "Perencanaan komunikasi yang membantu memperkenalkan karya kepada pendengar.",
  },
];

const navigation = [
  { label: "Tentang", href: "/about" },
  { label: "Layanan", href: "#layanan" },
  { label: "Artis", href: "#artis" },
  { label: "Cerita", href: "#cerita" },
  { label: "Kontak", href: "/contact" },
];

function NavigationLinks() {
  return navigation.map((item) => (
    <a key={item.href} href={item.href}>
      {item.label}
    </a>
  ));
}

export default function ArtistsLandingPage() {
  return (
    <div className="page-shell" id="atas">
      <ArtistPageMotion />
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#atas" aria-label="Amulab Records, ke atas">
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
        <section className="container hero" aria-labelledby="hero-title">
          <div className="hero__copy" data-reveal="left">
            <p className="eyebrow">Ruang untuk musik dan para pembuatnya</p>
            <h1 id="hero-title">
              Cerita musikmu <em>layak didengar.</em>
            </h1>
            <p className="hero__description">
              Amulab Records mendukung perjalanan artis melalui layanan musik
              yang dirancang untuk memberi ruang pada karya, identitas, dan
              perkembangan mereka.
            </p>
            <div className="hero__actions">
              <a className="button" href="#layanan">
                Kenali dukungan kami <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#artis">
                Jelajahi roster <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="hero-art" data-reveal="right">
            <div className="hero-art__frame">
              <ArtistMediaCard
                alt={artistSpotlight.name}
                className="hero-art__media"
                height={576}
                imageClassName="hero-art__image"
                priority
                src={artistSpotlight.imageSrc}
                width={477}
              >
                <div className="hero-art__label" aria-hidden="true">
                  <div>
                    <span>{artistSpotlight.genre} · Amulab Records</span>
                    <strong>{artistSpotlight.name}</strong>
                  </div>
                  <span>Artis unggulan</span>
                </div>
              </ArtistMediaCard>
            </div>
            <span className="hero-art__badge" aria-hidden="true">
              <strong>DJ</strong>
              <span>ARTIST</span>
            </span>
            <span className="hero-art__side-note" aria-hidden="true">
              ARTIST FIRST · AMULAB RECORDS
            </span>
          </div>
        </section>

        <div className="intro-strip" data-reveal="up">
          <div className="container intro-strip__inner">
            <strong>
              Musik punya banyak jalan. Kami membantu artis menemukan langkah
              yang sesuai dengan karyanya.
            </strong>
            <div className="intro-strip__item">
              <span aria-hidden="true">01</span> Berangkat dari karya
            </div>
            <div className="intro-strip__item">
              <span aria-hidden="true">02</span> Dibangun bersama
            </div>
            <div className="intro-strip__item">
              <span aria-hidden="true">03</span> Tumbuh berkelanjutan
            </div>
          </div>
        </div>

        <section
          className="container section statement"
          data-reveal="up"
          id="tentang"
        >
          <p className="section-kicker">Tentang Amulab</p>
          <div>
            <h2>
              Kami percaya musik yang baik dimulai dari <em>cerita yang jujur.</em>
            </h2>
            <p className="statement__detail">
              Setiap artis punya arah dan kebutuhan yang berbeda. Amulab
              membangun dukungan di sekitar perjalanan itu—dari persiapan
              rilisan hingga cara sebuah karya diperkenalkan.
            </p>
          </div>
        </section>

        <section className="services-section section" id="layanan">
          <div className="container">
            <div className="section-heading" data-reveal="up">
              <div>
                <p className="section-kicker">Apa yang kami lakukan</p>
                <h2>Dukungan yang berangkat dari kebutuhanmu.</h2>
              </div>
              <p className="section-heading__aside">
                Setiap bentuk kerja sama dibicarakan bersama, berdasarkan
                kebutuhan karya dan artis.
              </p>
            </div>

            <div className="service-grid">
              {services.map((service) => (
                <article
                  className="service-card"
                  data-reveal="up"
                  key={service.number}
                >
                  <div className="service-card__number">
                    <span>{service.number}</span>
                    <span aria-hidden="true">↗</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="container section roster-section" id="artis">
          <div className="section-heading" data-reveal="up">
            <div>
              <p className="section-kicker">Roster Amulab</p>
              <h2>Artis dengan cerita yang beragam.</h2>
            </div>
            <p className="section-heading__aside">
              Kenali para artis Amulab Records melalui karya dan identitas
              mereka.
            </p>
          </div>

          <div className="roster-grid">
            {featuredArtists.map((artist) => (
              <article
                className="artist-card"
                data-reveal="up"
                key={artist.id}
              >
                <ArtistMediaCard
                  alt={
                    artist.imageSrc
                      ? artist.name
                      : `Placeholder foto ${artist.name}`
                  }
                  className="artist-card__media"
                  imageClassName="artist-card__image"
                  sizes="(max-width: 720px) 46vw, (max-width: 1023px) 31vw, (max-width: 2200px) 30vw, 720px"
                  src={artist.imageSrc}
                  tone={artist.portraitTone}
                >
                  <span className="artist-card__hover-label" aria-hidden="true">
                    {artist.name}
                  </span>
                  <span className="artist-card__placeholder" aria-hidden="true">
                    {artist.imageSrc ? artist.genre : "Foto artis · placeholder"}
                  </span>
                </ArtistMediaCard>
                <div className="artist-card__details">
                  <div>
                    <h3>{artist.name}</h3>
                    <p>{artist.genre}</p>
                  </div>
                  <span className="artist-card__arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container stories-section" id="cerita">
          <div className="stories-panel" data-reveal="right">
            <div>
              <p className="section-kicker">Cerita dari perjalanan musik</p>
              <h2>Karya, proses, dan cerita di baliknya.</h2>
            </div>
            <div className="stories-panel__copy">
              <p>
                Kisah artis, kabar rilisan, dan cerita dari Amulab akan
                ditampilkan di sini setelah materi resminya siap.
              </p>
              <a className="text-link" href="#artis">
                Kenali roster <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section
          className="container contact-band"
          data-reveal="up"
          id="kontak"
        >
          <div>
            <p className="section-kicker">Mulai percakapan</p>
            <h2>Punya karya yang ingin kamu bicarakan?</h2>
          </div>
          <a className="button" href="/contact">
            Hubungi Amulab <span aria-hidden="true">↗</span>
          </a>
        </section>
        <p className="contact-placeholder" data-reveal="up" id="info-kontak">
          Formulir kerja sama tersedia di halaman Kontak. Pengiriman formulir
          akan diaktifkan setelah kanal resmi Amulab disiapkan.
        </p>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="wordmark" href="#atas" aria-label="Amulab Records, ke atas">
            <AmulabWordmark />
          </a>
          <p>© {new Date().getFullYear()} Amulab Records. Hak cipta dilindungi.</p>
          <nav className="footer-links" aria-label="Navigasi footer">
            <a href="/about">Tentang</a>
            <a href="#layanan">Layanan</a>
            <a href="/contact">Kontak</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}