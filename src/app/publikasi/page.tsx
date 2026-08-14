"use client";

import {
  ArrowRight,
  Bell,
  BookOpen,
  Camera,
  ChevronRight,
  FileText,
  Megaphone,
  Newspaper,
  PieChart,
  Sparkles,
  Trophy,
} from "lucide-react";

/* ============================================================
   DATA PUBLIKASI
   ============================================================ */

const publications = [
  {
    icon: Megaphone,
    title: "Pengumuman",
    description:
      "Informasi dan pengumuman resmi terbaru dari sekolah untuk peserta didik, orang tua, dan masyarakat.",
    tone: "green",
  },
  {
    icon: Newspaper,
    title: "Berita Sekolah",
    description:
      "Berita, kabar terbaru, serta berbagai informasi mengenai kegiatan dan perkembangan sekolah.",
    tone: "blue",
  },
  {
    icon: FileText,
    title: "Dokumen Publik",
    description:
      "Dokumen dan informasi publik sekolah yang dapat diakses oleh masyarakat.",
    tone: "orange",
  },
  {
    icon: Camera,
    title: "Dokumentasi Kegiatan",
    description:
      "Kumpulan dokumentasi kegiatan sekolah, pembelajaran, dan kegiatan peserta didik.",
    tone: "purple",
  },
  {
    icon: PieChart,
    title: "Laporan & Transparansi",
    description:
      "Informasi laporan dan transparansi penyelenggaraan pelayanan sekolah.",
    tone: "cyan",
  },
  {
    icon: Trophy,
    title: "Prestasi Sekolah",
    description:
      "Publikasi berbagai prestasi peserta didik, guru, dan sekolah.",
    tone: "pink",
  },
];

/* ============================================================
   COMING SOON
   ============================================================ */

function ComingSoonBadge() {
  return (
    <span className="publikasi-coming-badge">
      <span className="publikasi-coming-dot" />
      Coming Soon
    </span>
  );
}

/* ============================================================
   PAGE
   ============================================================ */

export default function PublikasiPage() {
  return (
    <main className="publikasi-page">

      {/* ======================================================
          HERO
      ====================================================== */}

      <section className="publikasi-hero">
        <div className="publikasi-hero-glow publikasi-glow-one" />
        <div className="publikasi-hero-glow publikasi-glow-two" />

        <div className="public-container publikasi-hero-inner">

          <div className="publikasi-hero-copy">

            <div className="publikasi-breadcrumb">
              <a href="/.">Beranda</a>
              <ChevronRight size={14} />
              <span>Publikasi</span>
            </div>

            <span className="publikasi-kicker">
              <Sparkles size={15} />
              PUBLIKASI SEKOLAH
            </span>

            <h1>
              Informasi & Publikasi
              <br />
              <span>UPT SPF SD Negeri 104215 Sudirejo</span>
            </h1>

            <p>
              Temukan berbagai informasi, berita, dokumentasi,
              laporan, dan publikasi resmi sekolah dalam satu
              tempat.
            </p>

            <div className="publikasi-hero-actions">
              <a
                href="#publikasi-list"
                className="publikasi-primary-button"
              >
                Jelajahi Publikasi
                <ArrowRight size={18} />
              </a>

              <a
                href="/."
                className="publikasi-secondary-button"
              >
                Kembali ke Beranda
                <ChevronRight size={17} />
              </a>
            </div>

          </div>

          {/* HERO CARD */}

          <div className="publikasi-hero-card">

            <div className="publikasi-hero-card-icon">
              <Bell size={32} />
            </div>

            <span className="publikasi-hero-card-label">
              INFORMASI TERBARU
            </span>

            <h2>
              Pusat Publikasi
              Sekolah
            </h2>

            <p>
              Seluruh informasi publik sekolah akan
              tersedia secara bertahap melalui halaman
              ini.
            </p>

            <ComingSoonBadge />

            <div className="publikasi-hero-card-line">
              <span />
              <span />
              <span />
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================
          INTRO
      ====================================================== */}

      <section className="publikasi-intro">
        <div className="public-container">

          <div className="publikasi-section-heading">

            <div>
              <span className="publikasi-section-kicker">
                PUSAT PUBLIKASI
              </span>

              <h2>
                Semua Publikasi
                <span> Sekolah</span>
              </h2>

              <p>
                Kami terus mengembangkan sistem publikasi
                digital agar informasi sekolah dapat
                disampaikan secara mudah, cepat, dan
                transparan.
              </p>
            </div>

            <div className="publikasi-heading-icon">
              <BookOpen size={28} />
            </div>

          </div>

        </div>
      </section>

      {/* ======================================================
          PUBLICATION LIST
      ====================================================== */}

      <section
        id="publikasi-list"
        className="publikasi-list-section"
      >
        <div className="public-container">

          <div className="publikasi-grid">

            {publications.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="publikasi-card"
                >

                  <div className="publikasi-card-top">

                    <span
                      className={`publikasi-icon ${item.tone}`}
                    >
                      <Icon size={25} />
                    </span>

                    <ComingSoonBadge />

                  </div>

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.description}
                  </p>

                  <div className="publikasi-card-bottom">
                    <span>
                      Segera tersedia
                    </span>

                    <span className="publikasi-card-arrow">
                      <ArrowRight size={16} />
                    </span>
                  </div>

                </article>
              );
            })}

          </div>

        </div>
      </section>

      {/* ======================================================
          FEATURE
      ====================================================== */}

      <section className="publikasi-feature">
        <div className="public-container">

          <div className="publikasi-feature-box">

            <div className="publikasi-feature-icon">
              <Sparkles size={28} />
            </div>

            <div className="publikasi-feature-content">

              <span>
                SISTEM PUBLIKASI DIGITAL
              </span>

              <h2>
                Publikasi Sekolah
                <br />
                Akan Segera Hadir
              </h2>

              <p>
                Fitur publikasi sedang dalam tahap
                pengembangan. Nantinya masyarakat dapat
                memperoleh berbagai informasi sekolah
                dengan lebih mudah melalui halaman ini.
              </p>

            </div>

            <div className="publikasi-feature-status">
              <div>
                <span className="publikasi-status-dot" />
                <b>Coming Soon</b>
              </div>

              <small>
                Sistem sedang dipersiapkan
              </small>
            </div>

          </div>

        </div>
      </section>

      {/* ======================================================
          INFO STRIP
      ====================================================== */}

      <section className="publikasi-info-strip">

        <div className="public-container publikasi-info-grid">

          <div className="publikasi-info-item">
            <span>
              <Megaphone size={21} />
            </span>

            <div>
              <b>Informasi Resmi</b>
              <small>
                Bersumber dari sekolah
              </small>
            </div>
          </div>

          <div className="publikasi-info-item">
            <span>
              <FileText size={21} />
            </span>

            <div>
              <b>Dokumen Publik</b>
              <small>
                Informasi terbuka
              </small>
            </div>
          </div>

          <div className="publikasi-info-item">
            <span>
              <Camera size={21} />
            </span>

            <div>
              <b>Dokumentasi</b>
              <small>
                Kegiatan sekolah
              </small>
            </div>
          </div>

          <div className="publikasi-info-item">
            <span>
              <Trophy size={21} />
            </span>

            <div>
              <b>Prestasi</b>
              <small>
                Pencapaian sekolah
              </small>
            </div>
          </div>

        </div>

      </section>

      {/* ======================================================
          FOOTER MINI
      ====================================================== */}

      <section className="publikasi-bottom">

        <div className="public-container">

          <div className="publikasi-bottom-content">

            <div>
              <span className="publikasi-section-kicker">
                UPT SPF SD NEGERI 104215 SUDIREJO
              </span>

              <h2>
                Terus ikuti perkembangan
                <br />
                publikasi sekolah kami.
              </h2>
            </div>

            <a
              href="/."
              className="publikasi-primary-button"
            >
              Kembali ke Beranda
              <ArrowRight size={18} />
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}