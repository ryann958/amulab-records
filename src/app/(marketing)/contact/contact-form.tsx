"use client";

const contactRoles = [
  { value: "artist", label: "Artis / penulis lagu" },
  { value: "label", label: "Label / publisher" },
  { value: "representative", label: "Manajer / perwakilan" },
  { value: "other", label: "Lainnya" },
];

const streamingPlatforms = [
  "Spotify",
  "Apple Music",
  "YouTube",
  "TikTok",
  "Lainnya",
];

export default function ContactForm() {
  return (
    <form
      aria-describedby="contact-form-notice"
      className="contact-form"
      method="post"
      onSubmit={(event) => event.preventDefault()}
    >
      <fieldset className="contact-form__section">
        <legend>
          <span>01</span> Informasi kontak
        </legend>

        <fieldset className="contact-form__roles">
          <legend>Saya menghubungi sebagai *</legend>
          <div className="contact-form__options">
            {contactRoles.map((role) => (
              <label className="contact-form__option" key={role.value}>
                <input
                  name="contactRole"
                  required
                  type="radio"
                  value={role.value}
                />
                <span>{role.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="contact-form__grid">
          <label className="contact-field">
            <span>Nama depan *</span>
            <input
              autoComplete="given-name"
              name="firstName"
              placeholder="Nama depan"
              required
            />
          </label>
          <label className="contact-field">
            <span>Nama belakang *</span>
            <input
              autoComplete="family-name"
              name="lastName"
              placeholder="Nama belakang"
              required
            />
          </label>
          <label className="contact-field">
            <span>Email *</span>
            <input
              autoComplete="email"
              name="email"
              placeholder="nama@email.com"
              required
              type="email"
            />
          </label>
          <label className="contact-field">
            <span>Nomor telepon / WhatsApp</span>
            <input
              autoComplete="tel"
              name="phone"
              placeholder="+62"
              type="tel"
            />
          </label>
          <label className="contact-field">
            <span>Negara</span>
            <input
              autoComplete="country-name"
              name="country"
              placeholder="Negara"
            />
          </label>
          <label className="contact-field">
            <span>Kota</span>
            <input
              autoComplete="address-level2"
              name="city"
              placeholder="Kota"
            />
          </label>
        </div>
      </fieldset>

      <fieldset className="contact-form__section">
        <legend>
          <span>02</span> Profil artis dan katalog
        </legend>
        <div className="contact-form__grid">
          <label className="contact-field">
            <span>Nama artis, band, atau label</span>
            <input
              autoComplete="organization"
              name="artistOrLabel"
              placeholder="Nama artis / label"
            />
          </label>
          <label className="contact-field">
            <span>Genre musik utama</span>
            <input name="genre" placeholder="Contoh: pop, hip-hop, elektronik" />
          </label>
          <label className="contact-field">
            <span>Distributor saat ini</span>
            <input
              name="currentDistributor"
              placeholder="Nama distributor (opsional)"
            />
          </label>
          <label className="contact-field">
            <span>Jumlah rilisan</span>
            <select defaultValue="" name="releaseCount">
              <option disabled value="">
                Pilih jumlah
              </option>
              <option value="none">Belum ada rilisan</option>
              <option value="1-5">1–5 rilisan</option>
              <option value="6-20">6–20 rilisan</option>
              <option value="21-plus">Lebih dari 20 rilisan</option>
            </select>
          </label>
          <label className="contact-field">
            <span>Tanggal rilisan pertama</span>
            <input name="firstReleaseDate" type="date" />
          </label>
          <label className="contact-field">
            <span>Rata-rata pendengar bulanan</span>
            <select defaultValue="" name="monthlyListeners">
              <option disabled value="">
                Pilih rentang (opsional)
              </option>
              <option value="under-1000">Di bawah 1.000</option>
              <option value="1000-10000">1.000–10.000</option>
              <option value="10000-100000">10.000–100.000</option>
              <option value="over-100000">Di atas 100.000</option>
              <option value="not-applicable">Belum tersedia</option>
            </select>
          </label>
          <fieldset className="contact-form__platforms contact-field--wide">
            <legend>Platform streaming</legend>
            <div className="contact-form__options">
              {streamingPlatforms.map((platform) => (
                <label className="contact-form__option" key={platform}>
                  <input name="platforms" type="checkbox" value={platform} />
                  <span>{platform}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="contact-field">
            <span>Link media sosial atau streaming</span>
            <input
              name="profileLink"
              placeholder="https://"
              type="url"
            />
          </label>
          <label className="contact-field">
            <span>Link privat rilisan / proyek</span>
            <input
              name="projectLink"
              placeholder="https://"
              type="url"
            />
          </label>
        </div>
      </fieldset>

      <fieldset className="contact-form__section">
        <legend>
          <span>03</span> Kebutuhan dan pesan
        </legend>
        <div className="contact-form__grid">
          <label className="contact-field contact-field--wide">
            <span>Topik yang ingin dibicarakan *</span>
            <select defaultValue="" name="inquiryType" required>
              <option disabled value="">
                Pilih topik
              </option>
              <option value="distribution">Distribusi digital</option>
              <option value="publishing">Music publishing</option>
              <option value="promotion">Strategi dan promosi</option>
              <option value="other">Kerja sama lainnya</option>
            </select>
          </label>
          <label className="contact-field contact-field--wide">
            <span>Pesan *</span>
            <textarea
              name="message"
              placeholder="Ceritakan kebutuhan atau rencana yang ingin didiskusikan."
              required
              rows={6}
            />
          </label>
        </div>
        <label className="contact-form__consent">
          <input name="privacyConsent" required type="checkbox" />
          <span>
            Saya menyetujui informasi ini digunakan untuk menindaklanjuti
            permintaan kontak saya.
          </span>
        </label>
      </fieldset>

      <div className="contact-form__notice" id="contact-form-notice" role="note">
        <strong>Formulir masih berupa prototipe.</strong>
        <span>
          Data yang diisi belum disimpan atau dikirim. Pengiriman akan
          diaktifkan setelah kanal resmi dan kebijakan privasi Amulab tersedia.
        </span>
      </div>
      <button className="button contact-form__submit" disabled type="submit">
        Kirim permintaan <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
