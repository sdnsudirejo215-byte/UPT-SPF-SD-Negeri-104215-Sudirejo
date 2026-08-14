"use client";

import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Clock3,
  Download,
  FileText,
  Info,
  Megaphone,
  Newspaper,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

/* ============================================================
   DATA INFORMASI
   ============================================================ */

type InformationItem = {
  icon: typeof Bell;
  title: string;
  description: string;
  tone: string;
};

const informationItems: InformationItem[] = [
  {
    icon: CalendarDays,
    title: "Kalender Akademik",
    description:
      "Informasi kalender akademik, hari efektif, libur sekolah, dan kegiatan pendidikan.",
    tone: "blue",
  },
  {
    icon: BookOpen,
    title: "Jadwal Pelajaran",
    description:
      "Jadwal pembelajaran dan kegiatan belajar peserta didik.",
    tone: "green",
  },
  {
    icon: Megaphone,
    title: "Pengumuman",
    description:
      "Informasi dan pengumuman resmi dari sekolah.",
    tone: "orange",
  },
  {
    icon: Newspaper,
    title: "Berita Sekolah",
    description:
      "Berita terbaru mengenai kegiatan dan perkembangan sekolah.",
    tone: "purple",
  },
  {
    icon: FileText,
    title: "Unduhan",
    description:
      "Dokumen, formulir, dan berkas yang dapat digunakan oleh masyarakat.",
    tone: "cyan",
  },
  {
    icon: Info,
    title: "FAQ",
    description:
      "Pertanyaan yang sering ditanyakan seputar layanan sekolah.",
    tone: "pink",
  },
];

/* ============================================================
   DATA PENGUMUMAN
   ============================================================ */

const announcements = [
  {
    date: "12",
    month: "AGU",
    title: "Pengumuman Sekolah",
    description:
      "Informasi pengumuman sekolah akan tersedia pada bagian ini.",
  },
  {
    date: "09",
    month: "AGU",
    title: "Informasi Akademik",
    description:
      "Informasi akademik terbaru akan segera ditampilkan.",
  },
  {
    date: "05",
    month: "AGU",
    title: "Agenda Kegiatan",
    description:
      "Agenda dan kegiatan sekolah akan segera diperbarui.",
  },
];

/* ============================================================
   COMING SOON
   ============================================================ */

function ComingSoonBadge() {
  return (
    <span className="info-coming-badge">
      <span className="info-coming-dot" />
      Coming Soon
    </span>
  );
}

/* ============================================================
   PAGE
   ============================================================ */

export default function InformasiPage() {
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const filteredInformation = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) {
      return informationItems;
    }

    return informationItems.filter(
      (item) =>
        item.title.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword),
    );
  }, [search]);

  return (
    <main className="public-site informasi-page">

      {/* ======================================================
          HEADER
      ====================================================== */}

      <header className="public-header">
        <div className="public-container public-header-inner">

          {/* BRAND */}

          <a
            href="/."
            className="public-brand"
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
            className="public-nav"
            aria-label="Navigasi utama"
          >
            <a href="/.">
              <span>⌂</span>
              Beranda
            </a>

            <a href="/profil">
              Profil
              <ChevronRight size={13} />
            </a>

            <a href="/layanan">
              Layanan
              <ChevronRight size={13} />
            </a>

            <a
              href="/informasi"
              className="active"
            >
              Informasi
              <ChevronRight size={13} />
            </a>

            <a href="/publikasi">
              Publikasi
              <ChevronRight size={13} />
            </a>

            <a href="/galeri">
              Galeri
            </a>

            <a href="/ppid">
              PPID
            </a>

            <a href="/kontak">
              Kontak
            </a>
          </nav>

          {/* HEADER TOOLS */}

          <div className="public-header-tools">

            <button
              type="button"
              className="public-icon-button informasi-search-button"
              aria-label="Cari informasi"
              title="Cari informasi"
              onClick={() =>
                setShowSearch((value) => !value)
              }
            >
              {showSearch ? (
                <X size={17} />
              ) : (
                <Search size={17} />
              )}
            </button>

            <a
              className="public-pill-button"
              href="/admin"
            >
              <BookOpen size={16} />
              Portal Siswa / Orang Tua
            </a>

            <a
              className="public-login"
              href="/admin"
            >
              Login
            </a>
          </div>
        </div>

        {/* SEARCH MOBILE / EXPANDED */}

        {showSearch && (
          <div className="informasi-search-panel">
            <div className="public-container">
              <div className="informasi-search-box">
                <Search size={18} />

                <input
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Cari informasi..."
                  autoFocus
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Hapus pencarian"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ======================================================
          HERO
      ====================================================== */}

      <section className="informasi-hero">
        <div className="informasi-hero-glow informasi-glow-one" />
        <div className="informasi-hero-glow informasi-glow-two" />

        <div className="public-container informasi-hero-inner">

          <div className="informasi-hero-content">

            <div className="informasi-breadcrumb">
              <a href="/.">
                Beranda
              </a>

              <ChevronRight size={14} />

              <span>
                Informasi
              </span>
            </div>

            <span className="informasi-eyebrow">
              <Sparkles size={15} />
              PUSAT INFORMASI SEKOLAH
            </span>

            <h1>
              Informasi Sekolah
              <br />
              <span>Untuk Masyarakat</span>
            </h1>

            <p>
              Temukan berbagai informasi resmi mengenai
              kegiatan, akademik, pengumuman, jadwal,
              dan dokumen UPT SPF SD Negeri 104215 Sudirejo.
            </p>

            <div className="informasi-hero-actions">
              <a
                href="#informasi-menu"
                className="informasi-primary-button"
              >
                Jelajahi Informasi
                <ArrowRight size={18} />
              </a>

              <a
                href="/."
                className="informasi-secondary-button"
              >
                <ArrowLeft size={17} />
                Kembali ke Beranda
              </a>
            </div>
          </div>

          {/* HERO CARD */}

          <div className="informasi-hero-card">

            <div className="informasi-hero-card-icon">
              <Bell size={31} />
            </div>

            <div>
              <span>
                STATUS INFORMASI
              </span>

              <strong>
                Coming Soon
              </strong>

              <p>
                Pusat informasi sedang dipersiapkan
                untuk memberikan pelayanan informasi
                yang lebih lengkap.
              </p>
            </div>

            <ComingSoonBadge />
          </div>
        </div>
      </section>

      {/* ======================================================
          COMING SOON NOTICE
      ====================================================== */}

      <section className="informasi-notice-section">
        <div className="public-container">

          <div className="informasi-notice">

            <div className="informasi-notice-icon">
              <Clock3 size={25} />
            </div>

            <div className="informasi-notice-content">
              <span>
                INFORMASI DIGITAL SEKOLAH
              </span>

              <h2>
                Semua fitur informasi akan segera hadir
              </h2>

              <p>
                Kami sedang menyiapkan pusat informasi
                sekolah agar masyarakat dapat memperoleh
                informasi secara cepat, mudah, transparan,
                dan terintegrasi.
              </p>
            </div>

            <ComingSoonBadge />
          </div>
        </div>
      </section>

      {/* ======================================================
          MENU INFORMASI
      ====================================================== */}

      <section
        id="informasi-menu"
        className="informasi-content-section"
      >
        <div className="public-container">

          <div className="informasi-section-heading">

            <div>
              <span>
                INFORMASI PUBLIK
              </span>

              <h2>
                Pilihan Informasi
              </h2>

              <p>
                Pilih kategori informasi yang ingin Anda
                lihat. Seluruh layanan informasi sedang
                dalam tahap pengembangan.
              </p>
            </div>

            <div className="informasi-heading-status">
              <span className="info-status-dot" />
              Semua Coming Soon
            </div>
          </div>

          {/* SEARCH */}

          <div className="informasi-inline-search">

            <Search size={18} />

            <input
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Cari kategori informasi..."
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Bersihkan pencarian"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* CARDS */}

          <div className="informasi-grid">

            {filteredInformation.map(
              (item) => {
                const Icon = item.icon;

                return (
                  <article
                    className="informasi-card"
                    key={item.title}
                  >

                    <div
                      className={`informasi-card-icon ${item.tone}`}
                    >
                      <Icon size={24} />
                    </div>

                    <div className="informasi-card-top">
                      <ComingSoonBadge />
                    </div>

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      {item.description}
                    </p>

                    <button
                      type="button"
                      className="informasi-card-button"
                      onClick={() => {
                        alert(
                          `${item.title} — Coming Soon`,
                        );
                      }}
                    >
                      Segera Hadir
                      <ArrowRight size={15} />
                    </button>

                  </article>
                );
              },
            )}

            {filteredInformation.length === 0 && (
              <div className="informasi-empty">
                <Search size={30} />

                <strong>
                  Informasi tidak ditemukan
                </strong>

                <span>
                  Silakan coba kata kunci lainnya.
                </span>

                <button
                  type="button"
                  onClick={() => setSearch("")}
                >
                  Tampilkan Semua
                </button>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* ======================================================
          PENGUMUMAN
      ====================================================== */}

      <section className="informasi-announcement-section">
        <div className="public-container">

          <div className="informasi-section-heading">

            <div>
              <span>
                PENGUMUMAN
              </span>

              <h2>
                Pengumuman Terbaru
              </h2>

              <p>
                Informasi pengumuman resmi sekolah akan
                tersedia di halaman ini.
              </p>
            </div>

            <ComingSoonBadge />
          </div>

          <div className="informasi-announcement-grid">

            {announcements.map(
              (item) => (
                <article
                  className="informasi-announcement-card"
                  key={`${item.date}-${item.title}`}
                >

                  <div className="informasi-date">
                    <strong>
                      {item.date}
                    </strong>

                    <span>
                      {item.month}
                    </span>
                  </div>

                  <div className="informasi-announcement-body">

                    <div className="informasi-announcement-label">
                      <span className="info-status-dot" />
                      Coming Soon
                    </div>

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      {item.description}
                    </p>

                    <button
                      type="button"
                      className="informasi-text-button"
                      onClick={() =>
                        alert(
                          "Fitur pengumuman akan segera tersedia.",
                        )
                      }
                    >
                      Lihat Informasi
                      <ChevronRight size={15} />
                    </button>

                  </div>
                </article>
              ),
            )}

          </div>
        </div>
      </section>

      {/* ======================================================
          DOWNLOAD
      ====================================================== */}

      <section className="informasi-download-section">
        <div className="public-container">

          <div className="informasi-download-card">

            <div className="informasi-download-icon">
              <Download size={28} />
            </div>

            <div className="informasi-download-content">

              <span>
                PUSAT DOKUMEN
              </span>

              <h2>
                Unduhan & Dokumen Sekolah
              </h2>

              <p>
                Formulir, dokumen, dan berbagai berkas
                resmi sekolah akan dapat diunduh melalui
                halaman ini.
              </p>

            </div>

            <button
              type="button"
              className="informasi-download-button"
              onClick={() =>
                alert(
                  "Pusat unduhan — Coming Soon",
                )
              }
            >
              <Download size={17} />
              Coming Soon
            </button>

          </div>
        </div>
      </section>

      {/* ======================================================
          FOOTER CTA
      ====================================================== */}

      <section className="informasi-final-section">
        <div className="public-container">

          <div className="informasi-final-card">

            <div className="informasi-final-icon">
              <Sparkles size={26} />
            </div>

            <span>
              PUSAT INFORMASI DIGITAL
            </span>

            <h2>
              Informasi sekolah yang lebih
              <br />
              <strong>mudah, cepat & transparan.</strong>
            </h2>

            <p>
              Kami sedang mempersiapkan sistem informasi
              digital untuk memberikan pelayanan terbaik
              kepada peserta didik, orang tua, dan masyarakat.
            </p>

            <ComingSoonBadge />

            <div className="informasi-final-actions">
              <a
                href="/."
                className="informasi-primary-button"
              >
                Kembali ke Beranda
                <ArrowRight size={17} />
              </a>

              <a
                href="/layanan"
                className="informasi-secondary-button"
              >
                Lihat Layanan
                <ChevronRight size={17} />
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* ======================================================
          FOOTER
      ====================================================== */}

      <footer className="public-footer">

        <div className="public-container public-footer-bottom">

          <span>
            © 2026 UPT SPF SD NEGERI
            104215 SUDIREJO. All Rights Reserved.
          </span>

          <div>
            <a href="/.">
              Beranda
            </a>

            <i>|</i>

            <a href="/profil">
              Profil
            </a>

            <i>|</i>

            <a href="/layanan">
              Layanan
            </a>

            <i>|</i>

            <a href="/informasi">
              Informasi
            </a>
          </div>

        </div>
      </footer>

    </main>
  );
}