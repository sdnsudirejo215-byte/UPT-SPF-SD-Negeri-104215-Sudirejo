"use client";

import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

/* ============================================================
   ICON FACEBOOK
============================================================ */

function FacebookIcon({
  size = 20,
}: {
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M14 8h3V4h-3c-3.314 0-5 1.686-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-.668.332-1 1-1Z" />
    </svg>
  );
}

/* ============================================================
   ICON INSTAGRAM
============================================================ */

function InstagramIcon({
  size = 20,
}: {
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
      />

      <circle
        cx="12"
        cy="12"
        r="4"
      />

      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

/* ============================================================
   ICON YOUTUBE
============================================================ */

function YoutubeIcon({
  size = 21,
}: {
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.7V8.3l6.5 3.7-6.5 3.7Z" />
    </svg>
  );
}

/* ============================================================
   ICON TIKTOK
============================================================ */

function TiktokIcon({
  size = 20,
}: {
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.7 3c.3 1.8 1.4 3.2 3.3 3.7v3.2a8.2 8.2 0 0 1-3.3-1v6.6a5.5 5.5 0 1 1-5.5-5.5c.4 0 .8 0 1.2.1v3.3a2.4 2.4 0 1 0 1.1 2.1V3h3.2Z" />
    </svg>
  );
}

/* ============================================================
   DATA KONTAK
============================================================ */

const contactItems = [
  {
    icon: Phone,
    title: "Telepon",
    value: "Coming Soon",
    description: "Hubungi kami melalui layanan telepon sekolah.",
    tone: "green",
  },
  {
    icon: Mail,
    title: "Email",
    value: "sdnsudirejo@gmail.com",
    description: "Kirim pertanyaan dan informasi melalui email.",
    tone: "blue",
  },
  {
    icon: MapPin,
    title: "Alamat Sekolah",
    value: "Jl. Pahlawan Desa Sudirejo",
    description:
      "Kec. Namorambe, Kab. Deli Serdang, Sumatera Utara - 20356.",
    tone: "orange",
  },
  {
    icon: Clock3,
    title: "Jam Layanan",
    value: "Senin - Jumat",
    description: "07.30 - 15.30 WIB",
    tone: "purple",
  },
];

/* ============================================================
   HOME PAGE / KONTAK
============================================================ */

export default function KontakPage() {
  return (
    <main className="public-site kontak-page">

      {/* ======================================================
          TOP BAR
      ======================================================= */}

      <div className="public-topbar">
        <div className="public-container public-topbar-inner">

          <div className="public-motto">
            <Sparkles
              size={15}
              aria-hidden="true"
            />

            <span>
              Berakhlak Mulia, Berprestasi,
              Berwawasan Lingkungan
            </span>
          </div>

          <div className="public-top-actions">

            <span>
              <Clock3
                size={14}
                aria-hidden="true"
              />

              Jam Layanan: Senin - Jumat
              07.30 - 15.30 WIB
            </span>

            <span
              className="public-socials"
              aria-label="Media sosial"
            >

              <a
                href="#facebook"
                aria-label="Facebook"
                title="Facebook"
              >
                <FacebookIcon size={16} />
              </a>

              <a
                href="#instagram"
                aria-label="Instagram"
                title="Instagram"
              >
                <InstagramIcon size={16} />
              </a>

              <a
                href="#youtube"
                aria-label="YouTube"
                title="YouTube"
              >
                <YoutubeIcon size={17} />
              </a>

              <a
                href="#tiktok"
                aria-label="TikTok"
                title="TikTok"
              >
                <TiktokIcon size={16} />
              </a>

            </span>
          </div>
        </div>
      </div>

      {/* ======================================================
          HEADER
      ======================================================= */}

      <header className="public-header">

        <div className="public-container public-header-inner">

          {/* BRAND */}

          <a
            className="public-brand"
            href="/."
          >

            <img
              src="/logo.png"
              alt="Logo UPT SPF SD Negeri 104215 Sudirejo"
            />

            <div>
              <small>UPT SPF</small>

              <strong>
                SD NEGERI 104215 SUDIREJO
              </strong>

              <span>
                Desa Sudirejo, Kec. Namorambe -
                Kab. Deli Serdang
              </span>
            </div>

          </a>

          {/* NAVIGATION */}

          <nav
            className="public-nav kontak-nav"
            aria-label="Navigasi utama"
          >

            <a href="/.">
              Beranda
            </a>

            <a href="/profil">
              Profil
            </a>

            <a href="/layanan">
              Layanan
            </a>

            <a href="/informasi">
              Informasi
            </a>

            <a href="/publikasi">
              Publikasi
            </a>

            <a href="/galeri">
              Galeri
            </a>

            <a href="/spmb">
              SPMB
            </a>

            <a
              href="/kontak"
              className="active"
            >
              Kontak
            </a>

          </nav>

        </div>
      </header>

      {/* ======================================================
          HOME BAR
      ======================================================= */}

      <div className="kontak-homebar">

        <div className="public-container kontak-homebar-inner">

          <a
            href="/."
            className="kontak-home-button"
          >

            <span className="kontak-home-icon">
              ⌂
            </span>

            <span>
              Beranda
            </span>

          </a>

          <span className="kontak-breadcrumb">
            / Kontak
          </span>

        </div>

      </div>

      {/* ======================================================
          HERO KONTAK
      ======================================================= */}

      <section className="kontak-hero">

        <div className="kontak-hero-decoration kontak-decoration-one" />
        <div className="kontak-hero-decoration kontak-decoration-two" />

        <div className="public-container kontak-hero-inner">

          <div className="kontak-hero-content">

            <span className="kontak-kicker">
              HUBUNGI KAMI
            </span>

            <h1>
              Mari Terhubung
              <br />
              <span>Dengan Sekolah Kami</span>
            </h1>

            <p>
              Kami siap membantu memberikan informasi
              dan pelayanan terbaik bagi peserta didik,
              orang tua, masyarakat, dan seluruh pihak
              yang membutuhkan informasi sekolah.
            </p>

            <div className="kontak-hero-buttons">

              <a
                href="#kontak-form"
                className="kontak-primary-button"
              >
                Kirim Pesan
                <ArrowRight size={17} />
              </a>

              <a
                href="#lokasi"
                className="kontak-secondary-button"
              >
                Lihat Lokasi
                <MapPin size={17} />
              </a>

            </div>

          </div>

          <div className="kontak-hero-card">

            <div className="kontak-hero-card-icon">
              <MessageCircle size={28} />
            </div>

            <div>
              <small>
                PELAYANAN INFORMASI
              </small>

              <strong>
                Kami Siap Membantu
              </strong>

              <p>
                Sampaikan pertanyaan,
                saran, maupun kebutuhan
                informasi Anda kepada kami.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ======================================================
          KONTAK CARDS
      ======================================================= */}

      <section className="public-section kontak-info-section">

        <div className="public-container">

          <div className="kontak-section-heading">

            <span className="public-section-kicker">
              INFORMASI KONTAK
            </span>

            <h2>
              Hubungi UPT SPF SD Negeri
              <br />
              <span>104215 Sudirejo</span>
            </h2>

            <p>
              Pilih salah satu informasi kontak
              berikut untuk mendapatkan bantuan.
            </p>

          </div>

          <div className="kontak-info-grid">

            {contactItems.map((item) => {

              const Icon = item.icon;

              return (
                <article
                  className="kontak-info-card"
                  key={item.title}
                >

                  <span
                    className={`kontak-info-icon ${item.tone}`}
                  >
                    <Icon size={22} />
                  </span>

                  <div>

                    <span className="kontak-card-label">
                      {item.title}
                    </span>

                    <strong>
                      {item.value}
                    </strong>

                    <p>
                      {item.description}
                    </p>

                  </div>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* ======================================================
          CONTACT CONTENT
      ======================================================= */}

      <section
        id="kontak-form"
        className="public-section kontak-main-section"
      >

        <div className="public-container kontak-main-grid">

          {/* FORM */}

          <div className="kontak-form-card">

            <div className="kontak-form-heading">

              <span className="public-section-kicker">
                KIRIM PESAN
              </span>

              <h2>
                Ada yang ingin
                <br />
                <span>ditanyakan?</span>
              </h2>

              <p>
                Silakan isi formulir berikut.
                Tim sekolah akan memberikan
                informasi yang diperlukan.
              </p>

            </div>

            <form
              className="kontak-form"
              onSubmit={(event) => {
                event.preventDefault();
                alert(
                  "Fitur pengiriman pesan akan segera tersedia.",
                );
              }}
            >

              <div className="kontak-form-row">

                <label>
                  <span>Nama Lengkap</span>

                  <input
                    type="text"
                    placeholder="Masukkan nama lengkap"
                    required
                  />
                </label>

                <label>
                  <span>Email</span>

                  <input
                    type="email"
                    placeholder="Masukkan alamat email"
                    required
                  />
                </label>

              </div>

              <label>
                <span>Nomor Telepon</span>

                <input
                  type="tel"
                  placeholder="Masukkan nomor telepon"
                />
              </label>

              <label>
                <span>Subjek</span>

                <input
                  type="text"
                  placeholder="Perihal pesan"
                  required
                />
              </label>

              <label>
                <span>Pesan</span>

                <textarea
                  rows={6}
                  placeholder="Tuliskan pesan Anda..."
                  required
                />
              </label>

              <button
                type="submit"
                className="kontak-submit-button"
              >
                <Send size={17} />
                Kirim Pesan
                <ArrowRight size={16} />
              </button>

            </form>

          </div>

          {/* SIDE INFO */}

          <aside className="kontak-side-column">

            <div className="kontak-service-card">

              <span className="kontak-service-icon">
                <ShieldCheck size={25} />
              </span>

              <span className="public-section-kicker">
                PELAYANAN SEKOLAH
              </span>

              <h3>
                Pelayanan Mudah,
                <br />
                Cepat & Transparan
              </h3>

              <p>
                Kami berkomitmen memberikan
                pelayanan publik yang mudah
                diakses, informatif, dan
                transparan.
              </p>

              <div className="kontak-service-list">

                <div>
                  <span>
                    ✓
                  </span>

                  <p>
                    Informasi yang jelas
                  </p>
                </div>

                <div>
                  <span>
                    ✓
                  </span>

                  <p>
                    Pelayanan responsif
                  </p>
                </div>

                <div>
                  <span>
                    ✓
                  </span>

                  <p>
                    Data dan informasi terpercaya
                  </p>
                </div>

              </div>

            </div>

            <div className="kontak-social-card">

              <div>

                <span className="public-section-kicker">
                  MEDIA SOSIAL
                </span>

                <h3>
                  Ikuti Informasi
                  <br />
                  Sekolah
                </h3>

              </div>

              <div className="kontak-social-buttons">

                <a
                  href="#facebook"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <FacebookIcon size={19} />
                </a>

                <a
                  href="#instagram"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <InstagramIcon size={19} />
                </a>

                <a
                  href="#youtube"
                  aria-label="YouTube"
                  title="YouTube"
                >
                  <YoutubeIcon size={20} />
                </a>

                <a
                  href="#tiktok"
                  aria-label="TikTok"
                  title="TikTok"
                >
                  <TiktokIcon size={19} />
                </a>

              </div>

            </div>

          </aside>

        </div>

      </section>

      {/* ======================================================
          LOKASI
      ======================================================= */}

      <section
        id="lokasi"
        className="public-section kontak-location-section"
      >

        <div className="public-container">

          <div className="kontak-location-card">

            <div className="kontak-location-content">

              <span className="kontak-location-icon">
                <Navigation size={25} />
              </span>

              <span className="public-section-kicker">
                LOKASI SEKOLAH
              </span>

              <h2>
                Temukan Kami
              </h2>

              <p>
                UPT SPF SD Negeri 104215 Sudirejo
              </p>

              <strong>
                Jl. Pahlawan Desa Sudirejo,
                <br />
                Kec. Namorambe, Kab. Deli Serdang,
                <br />
                Sumatera Utara - 20356
              </strong>

              <a
                href="https://www.google.com/maps/search/?api=1&query=UPT+SPF+SD+Negeri+104215+Sudirejo"
                target="_blank"
                rel="noopener noreferrer"
                className="kontak-map-button"
              >
                Buka Google Maps
                <ArrowRight size={16} />
              </a>

            </div>

            <div className="kontak-map-placeholder">

              <div className="kontak-map-pin">
                <MapPin size={27} />
              </div>

              <span>
                UPT SPF SD Negeri
                <br />
                104215 Sudirejo
              </span>

              <small>
                Lokasi sekolah
              </small>

            </div>

          </div>

        </div>

      </section>

      {/* ======================================================
          TRUST STRIP
      ======================================================= */}

      <section className="public-trust-strip">

        <div className="public-container public-trust-grid">

          <div className="public-trust-item">

            <span>
              <Users size={19} />
            </span>

            <div>
              <b>
                Berorientasi Masyarakat
              </b>

              <small>
                Kepuasan Anda prioritas kami
              </small>
            </div>

          </div>

          <div className="public-trust-item">

            <span>
              <ShieldCheck size={19} />
            </span>

            <div>
              <b>
                Keamanan Terjamin
              </b>

              <small>
                Data Anda aman bersama kami
              </small>
            </div>

          </div>

          <div className="public-trust-item">

            <span>
              <Clock3 size={19} />
            </span>

            <div>
              <b>
                Pelayanan Responsif
              </b>

              <small>
                Cepat dan mudah diakses
              </small>
            </div>

          </div>

          <div className="public-trust-item">

            <span>
              <Sparkles size={19} />
            </span>

            <div>
              <b>
                Inovasi Berkelanjutan
              </b>

              <small>
                Terus meningkatkan layanan
              </small>
            </div>

          </div>

        </div>

      </section>

      {/* ======================================================
          FOOTER
      ======================================================= */}

      <footer className="public-footer">

        <div className="public-container public-footer-grid">

          {/* SEKOLAH */}

          <div className="public-footer-school">

            <div className="public-footer-brand">

              <img
                src="/logo.png"
                alt="Logo UPT SPF SD Negeri 104215 Sudirejo"
              />

              <b>
                UPT SPF SD NEGERI 104215
                SUDIREJO
              </b>

            </div>

            <p>
              Jl. Pahlawan Desa Sudirejo
              <br />
              Kec. Namorambe, Kab. Deli
              Serdang
              <br />
              Sumatera Utara - Kode Pos
              20356
            </p>

          </div>

          {/* HUBUNGI */}

          <div>

            <h3>
              HUBUNGI KAMI
            </h3>

            <p>
              <Phone size={14} />
              Coming Soon
            </p>

            <p>
              <Mail size={14} />
              sdnsudirejo@gmail.com
            </p>

            <p>
              <MapPin size={14} />
              Desa Sudirejo
            </p>

            <div className="public-footer-social">

              <a
                href="#facebook"
                aria-label="Facebook"
              >
                <FacebookIcon size={20} />
              </a>

              <a
                href="#instagram"
                aria-label="Instagram"
              >
                <InstagramIcon size={20} />
              </a>

              <a
                href="#youtube"
                aria-label="YouTube"
              >
                <YoutubeIcon size={21} />
              </a>

              <a
                href="#tiktok"
                aria-label="TikTok"
              >
                <TiktokIcon size={20} />
              </a>

            </div>

          </div>

          {/* JAM */}

          <div>

            <h3>
              JAM LAYANAN
            </h3>

            <p>
              Senin - Jumat :
              <br />
              07.30 - 15.30 WIB
            </p>

            <p>
              Istirahat :
              <br />
              12.00 - 13.00 WIB
            </p>

            <p>
              Layanan online dapat
              diakses 24 jam.
            </p>

          </div>

          {/* TAUTAN */}

          <div>

            <h3>
              TAUTAN PENTING
            </h3>

            <a href="/.">
              Beranda
            </a>

            <a href="/profil">
              Profil Sekolah
            </a>

            <a href="/layanan">
              Layanan
            </a>

            <a href="/informasi">
              Informasi
            </a>

            <a href="/galeri">
              Galeri
            </a>

          </div>

          {/* KONTAK */}

          <div>

            <h3>
              HUBUNGI SEKOLAH
            </h3>

            <p>
              Punya pertanyaan atau
              membutuhkan informasi?
            </p>

            <a
              href="#kontak-form"
              className="public-whatsapp"
            >

              <MessageCircle size={20} />

              <span>
                <b>
                  Kirim Pesan
                </b>

                <small>
                  Hubungi sekolah
                </small>
              </span>

            </a>

          </div>

        </div>

        {/* FOOTER BOTTOM */}

        <div className="public-container public-footer-bottom">

          <span>
            © 2026 UPT SPF SD NEGERI
            104215 SUDIREJO. All Rights
            Reserved.
          </span>

          <div>

            <a href="/.">
              Beranda
            </a>

            <i>|</i>

            <a href="#kontak-form">
              Hubungi Kami
            </a>

            <i>|</i>

            <a href="#lokasi">
              Lokasi
            </a>

          </div>

        </div>

      </footer>

    </main>
  );
}