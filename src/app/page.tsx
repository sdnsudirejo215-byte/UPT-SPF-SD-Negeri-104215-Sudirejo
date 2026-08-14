"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  FileCheck2,
  FileText,
  GraduationCap,
  Headphones,
  Info,
  Lightbulb,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Megaphone,
  MessageSquareWarning,
  Moon,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";

/* ============================================================
   TYPE
   ============================================================ */

type Service = {
  icon: typeof BookOpen;
  title: string;
  description: string;
  tone: string;
};

/* ============================================================
   LAYANAN
   ============================================================ */

const services: Service[] = [
  {
    icon: GraduationCap,
    title: "PPDB Online",
    description: "Pendaftaran peserta didik baru secara online",
    tone: "green",
  },
  {
    icon: BookOpen,
    title: "Informasi Akademik",
    description: "Informasi nilai, jadwal dan kegiatan sekolah",
    tone: "blue",
  },
  {
    icon: FileText,
    title: "Surat Keterangan",
    description: "Pengajuan surat keterangan secara online",
    tone: "orange",
  },
  {
    icon: Megaphone,
    title: "Pengaduan Masyarakat",
    description: "Sampaikan pengaduan dengan mudah",
    tone: "purple",
  },
  {
    icon: Search,
    title: "Permohonan Informasi",
    description: "Ajukan permohonan informasi publik sekolah",
    tone: "cyan",
  },
  {
    icon: FileCheck2,
    title: "Galeri Kegiatan",
    description: "Lihat dokumentasi kegiatan sekolah kami",
    tone: "pink",
  },
];

/* ============================================================
   INFORMASI CEPAT
   ============================================================ */

const quickLinks = [
  {
    icon: CalendarDays,
    label: "Jadwal",
    sub: "Pelajaran",
    tone: "blue",
  },
  {
    icon: CalendarDays,
    label: "Kalender",
    sub: "Akademik",
    tone: "purple",
  },
  {
    icon: Megaphone,
    label: "Pengumuman",
    sub: "",
    tone: "orange",
  },
  {
    icon: FileText,
    label: "Unduhan",
    sub: "Formulir",
    tone: "green",
  },
  {
    icon: ShieldCheck,
    label: "Standar",
    sub: "Pelayanan",
    tone: "teal",
  },
  {
    icon: CircleHelp,
    label: "FAQ",
    sub: "",
    tone: "amber",
  },
];

/* ============================================================
   PENGUMUMAN
   ============================================================ */

const announcements = [
  {
    day: "12",
    month: "AGU",
    title: "PPDB Tahun Ajaran 2026/2027 Telah Dibuka",
    text: "Pendaftaran Peserta Didik Baru Tahun Ajaran 2026/2027 telah dibuka.",
  },
  {
    day: "09",
    month: "AGU",
    title:
      "Jadwal Pembagian Rapor Semester Genap Tahun Ajaran 2025/2026",
    text: "Informasi jadwal pembagian rapor semester genap.",
  },
  {
    day: "05",
    month: "AGU",
    title: "Libur Nasional & Cuti Bersama Tahun 2026",
    text: "Informasi hari libur nasional dan cuti bersama.",
  },
];

/* ============================================================
   AGENDA
   ============================================================ */

const agenda = [
  {
    day: "14",
    month: "AGU",
    title: "Upacara Bendera",
    time: "07.30 - 08.30 WIB",
    place: "Lapangan Sekolah",
  },
  {
    day: "16",
    month: "AGU",
    title: "Kegiatan Literasi Sekolah",
    time: "08.00 - 09.30 WIB",
    place: "Perpustakaan",
  },
  {
    day: "20",
    month: "AGU",
    title: "Ekstrakurikuler Pramuka",
    time: "15.00 - 17.00 WIB",
    place: "Lapangan Sekolah",
  },
];

/* ============================================================
   GALERI
   ============================================================ */

const gallery = [
  {
    src: "/sekolah.png",
    alt: "Gedung UPT SPF SD Negeri 104215 Sudirejo",
  },
  {
    src: "/school-building.jpg",
    alt: "Kegiatan sekolah",
  },
  {
    src: "/school-building.jpg",
    alt: "Lingkungan sekolah",
  },
  {
    src: "/school-building.jpg",
    alt: "Kegiatan peserta didik",
  },
  {
    src: "/school-building.jpg",
    alt: "Aktivitas sekolah",
  },
  {
    src: "/school-building.jpg",
    alt: "Kegiatan ekstrakurikuler",
  },
];

/* ============================================================
   FORMAT ANGKA
   ============================================================ */

function formatNumber(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}

/* ============================================================
   JUMLAH SISWA
   ============================================================ */

function getStudentCountFromStorage(): number {
  if (typeof window === "undefined") {
    return 383;
  }

  try {
    const saved = window.localStorage.getItem("students");

    if (!saved) {
      return 383;
    }

    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return 383;
    }

    const validStudents = parsed.filter(
      (item) =>
        item &&
        typeof item === "object" &&
        typeof (item as { name?: unknown }).name === "string" &&
        (item as { name: string }).name.trim().length > 0,
    );

    return validStudents.length > 0
      ? validStudents.length
      : 383;
  } catch {
    return 383;
  }
}

/* ============================================================
   STORAGE SUBSCRIBER
   ============================================================ */

function subscribeToStudentStorage(
  callback: () => void,
) {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener("storage", callback);
  window.addEventListener("focus", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("focus", callback);
  };
}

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
  size = 22,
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
   ICON GOOGLE PLAY
   ============================================================ */

function GooglePlayIcon({
  size = 25,
}: {
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M3.5 2.9c-.3.4-.5.9-.5 1.6v15c0 .7.2 1.2.5 1.6L13.7 12 3.5 2.9Z"
        fill="currentColor"
      />

      <path
        d="m14.5 12 3-2.7 3.7 2.1c1.1.6 1.1 1.5 0 2.1l-3.7 2.1-3-3.6Z"
        fill="currentColor"
        opacity=".75"
      />

      <path
        d="m3.8 2.7 12.4 7 1.3.7-3 2.7L3.5 2.9c.1-.1.2-.2.3-.2Z"
        fill="currentColor"
        opacity=".9"
      />

      <path
        d="m3.8 21.3 10.7-10.2 3 2.7-1.3.7-12.4 7c-.1 0-.2-.1-.3-.2Z"
        fill="currentColor"
        opacity=".55"
      />
    </svg>
  );
}

/* ============================================================
   ICON APP STORE
   ============================================================ */

function AppStoreIcon({
  size = 25,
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
      <path d="M17.1 12.7c0-2.4 2-3.5 2.1-3.6a4.6 4.6 0 0 0-3.6-2c-1.5-.2-2.9.9-3.6.9-.8 0-1.9-.9-3.1-.9-1.6 0-3.1.9-3.9 2.3-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.7 2.5 2.9 2.4 1.2-.1 1.6-.8 3.1-.8 1.4 0 1.9.8 3.1.8 1.3 0 2.1-1.2 2.9-2.4.9-1.3 1.3-2.7 1.3-2.8-.1 0-2.4-.9-2.4-3.7ZM14.8 5.6c.7-.8 1.2-1.9 1.1-3-.9 0-2 .6-2.7 1.4-.6.7-1.2 1.8-1 2.9 1 .1 2-.5 2.6-1.3Z" />
    </svg>
  );
}

/* ============================================================
   COMING SOON BADGE
   ============================================================ */

function ComingSoonBadge() {
  return (
    <span
      className="public-coming-soon"
      aria-label="Coming Soon"
    >
      <span className="public-coming-dot" />

      <span className="public-coming-text">
        Coming Soon
      </span>

      <ChevronRight size={14} />
    </span>
  );
}

/* ============================================================
   HOME PAGE
   ============================================================ */

export default function HomePage() {
  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [darkPreview, setDarkPreview] =
    useState(false);

  /* ==========================================================
     JUMLAH SISWA
     ========================================================== */

  const studentCount = useSyncExternalStore(
    subscribeToStudentStorage,
    getStudentCountFromStorage,
    () => 383,
  );

  /* ==========================================================
     FILTER LAYANAN
     ========================================================== */

  const filteredServices = useMemo(() => {
    const keyword =
      search.trim().toLowerCase();

    if (!keyword) {
      return services;
    }

    return services.filter(
      (service) =>
        service.title
          .toLowerCase()
          .includes(keyword) ||
        service.description
          .toLowerCase()
          .includes(keyword),
    );
  }, [search]);

  /* ==========================================================
     MOBILE MENU
     ========================================================== */

  const closeMobile = () => {
    setMobileOpen(false);
  };

  return (
    <main
      className={
        darkPreview
          ? "public-site public-dark-preview"
          : "public-site"
      }
    >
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

            {/* SOCIAL MEDIA */}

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
            href="#beranda"
            onClick={closeMobile}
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

          {/* MOBILE BUTTON */}

          <button
            type="button"
            className="public-mobile-toggle"
            onClick={() =>
              setMobileOpen(
                (value) => !value,
              )
            }
            aria-label={
              mobileOpen
                ? "Tutup menu"
                : "Buka menu"
            }
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>

          {/* NAVIGATION */}

          <nav
            className={
              mobileOpen
                ? "public-nav public-nav-open"
                : "public-nav"
            }
            aria-label="Navigasi utama"
          >
            <a
              className="active"
              href="#beranda"
              onClick={closeMobile}
            >
              <span>⌂</span>
              Beranda
            </a>

            <a
              href="/profil"
              onClick={closeMobile}
            >
              Profil
              <ChevronDown size={13} />
            </a>

            <a
              href="/layanan"
              onClick={closeMobile}
            >
              Layanan
              <ChevronDown size={13} />
            </a>

            <a
              href="/informasi"
              onClick={closeMobile}
            >
              Informasi
              <ChevronDown size={13} />
            </a>

            <a
              href="/publikasi"
              onClick={closeMobile}
            >
              Publikasi
              <ChevronDown size={13} />
            </a>

            <a
              href="/galeri"
              onClick={closeMobile}
            >
              Galeri
            </a>

            <a
              href="/spmb"
              onClick={closeMobile}
            >
              SPMB
            </a>

            <a
              href="/kontak"
              onClick={closeMobile}
            >
              Kontak
            </a>
          </nav>

          {/* HEADER TOOLS */}

          <div className="public-header-tools">
            <label className="public-search">
              <span className="sr-only">
                Cari layanan
              </span>

              <input
                value={search}
                onChange={(event) =>
                  setSearch(
                    event.target.value,
                  )
                }
                placeholder="Cari layanan, informasi..."
              />

              <Search
                size={17}
                aria-hidden="true"
              />
            </label>

            <button
              type="button"
              className="public-icon-button"
              title="Tampilan"
              onClick={() =>
                setDarkPreview(
                  (value) => !value,
                )
              }
              aria-label="Ubah tampilan"
            >
              <Moon size={17} />
            </button>

            <a
              className="public-pill-button"
              href="/admin"
            >
              <Users size={16} />
              Portal Siswa / Orang Tua
            </a>

            <a
              className="public-login"
              href="/admin"
            >
              <LockKeyhole size={15} />
              Login
            </a>
          </div>
        </div>
      </header>

      {/* ======================================================
          HERO
      ======================================================= */}

      <section
        id="beranda"
        className="public-hero"
      >
        <div
          className="public-hero-image"
          aria-hidden="true"
        />

        <div
          className="public-hero-overlay"
        />

        <div className="public-container public-hero-content">

          {/* HERO COPY */}

          <div className="public-hero-copy">
            <span className="public-eyebrow">
              SELAMAT DATANG DI
            </span>

            <h1>
              UPT SPF SD NEGERI
              <br />
              104215 SUDIREJO
            </h1>

            <p>
              Pelayanan Publik yang Cepat,
              Mudah, Transparan
              <br className="desktop-only" />
              Inovatif untuk Masyarakat
            </p>

            {/* PRINCIPLES */}

            <div className="public-principles">
              {[
                {
                  icon: CheckCircle2,
                  title: "CEPAT",
                  text: "Proses layanan lebih efisien",
                },
                {
                  icon: Users,
                  title: "MUDAH",
                  text: "Akses layanan dimana saja",
                },
                {
                  icon: ShieldCheck,
                  title: "TRANSPARAN",
                  text: "Informasi jelas dan terbuka",
                },
                {
                  icon: Lightbulb,
                  title: "INOVATIF",
                  text: "Terus berinovasi untuk layanan terbaik",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    className="public-principle"
                    key={item.title}
                  >
                    <span className="public-principle-icon">
                      <Icon size={22} />
                    </span>

                    <div>
                      <b>{item.title}</b>
                      <span>{item.text}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* HERO BUTTON */}

            <div className="public-hero-buttons">
              <a
                href="#layanan"
                className="public-primary-button"
              >
                Lihat Semua Layanan
                <ArrowRight size={18} />
              </a>

              <a
                href="#profil"
                className="public-secondary-button"
              >
                Tentang Sekolah
                <ChevronRight size={17} />
              </a>
            </div>
          </div>

          {/* ==================================================
              PENGUMUMAN TERBARU
          =================================================== */}

          <aside
            className="public-announcement-card"
            aria-label="Pengumuman terbaru"
          >
            <div className="public-card-heading">
              <div>
                <span>
                  PENGUMUMAN TERBARU
                </span>
              </div>

              <a
                href="#informasi"
                aria-label="Pengumuman Coming Soon"
              >
                <ComingSoonBadge />
              </a>
            </div>

            <div className="public-announcement-list">
              {announcements.map(
                (item) => (
                  <article
                    className="public-announcement"
                    key={`${item.day}-${item.title}`}
                  >
                    <div className="public-date-box">
                      <strong>
                        {item.day}
                      </strong>

                      <span>
                        {item.month}
                      </span>
                    </div>

                    <div className="public-announcement-body">
                      <b>{item.title}</b>

                      <p>{item.text}</p>
                    </div>

                    <span className="public-new-badge public-soon-badge">
                      <span className="public-soon-dot" />
                      Soon
                    </span>
                  </article>
                ),
              )}
            </div>

            <a
              className="public-card-footer-link"
              href="#informasi"
            >
              Lihat Semua Pengumuman
              <ArrowRight size={16} />
            </a>
          </aside>
        </div>
      </section>

      {/* ======================================================
          LAYANAN PUBLIK
      ======================================================= */}

      <section
        id="layanan"
        className="public-section public-services-section"
      >
        <div className="public-container public-main-grid">

          <div className="public-main-column">
            <div className="public-section-heading">
              <div>
                <span className="public-section-kicker">
                  LAYANAN PUBLIK KAMI
                </span>

                <p>
                  Pilih layanan yang Anda
                  butuhkan dengan mudah
                  dan cepat
                </p>
              </div>

              <a href="#layanan">
                Lihat Semua Layanan
                <ChevronRight size={15} />
              </a>
            </div>

            <div className="public-services-grid">
              {filteredServices.map(
                (service) => {
                  const Icon =
                    service.icon;

                  return (
                    <article
                      className="public-service-card"
                      key={service.title}
                    >
                      <span
                        className={`public-service-icon ${service.tone}`}
                      >
                        <Icon size={22} />
                      </span>

                      <h3>
                        {service.title}
                      </h3>

                      <p>
                        {service.description}
                      </p>

                      <a href="#kontak">
                        Selengkapnya
                        <ArrowRight
                          size={15}
                        />
                      </a>
                    </article>
                  );
                },
              )}

              {filteredServices.length ===
                0 && (
                <div className="public-empty-search">
                  <Search size={28} />

                  <b>
                    Layanan tidak ditemukan
                  </b>

                  <span>
                    Coba kata kunci lain.
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* STATISTIK */}

          <aside className="public-stat-card">
            <div className="public-section-heading compact">
              <div>
                <span className="public-section-kicker">
                  STATISTIK SEKOLAH
                </span>
              </div>

              <small>
                Periode: Agustus 2026
              </small>
            </div>

            <div className="public-stat-grid">

              {/* TOTAL SISWA */}

              <div className="public-stat">
                <span className="public-stat-icon blue">
                  <Users size={20} />
                </span>

                <div>
                  <strong>
                    {formatNumber(
                      studentCount,
                    )}
                  </strong>

                  <span>
                    Total Siswa
                  </span>

                  <em>
                    ↗ 18 dari bulan lalu
                  </em>
                </div>
              </div>

              {/* GURU */}

              <div className="public-stat">
                <span className="public-stat-icon green">
                  <GraduationCap size={20} />
                </span>

                <div>
                  <strong>23</strong>

                  <span>
                    Guru & Tendik
                  </span>

                  <em>
                    ↗ 2 dari bulan lalu
                  </em>
                </div>
              </div>

              {/* ROMBEL */}

              <div className="public-stat">
                <span className="public-stat-icon purple">
                  <BookOpen size={20} />
                </span>

                <div>
                  <strong>16</strong>

                  <span>
                    Rombel Aktif
                  </span>

                  <em>
                    Kelas 1 - 6
                  </em>
                </div>
              </div>

              {/* KEPUASAN */}

              <div className="public-stat">
                <span className="public-stat-icon orange">
                  <Sparkles size={20} />
                </span>

                <div>
                  <strong>98%</strong>

                  <span>
                    Kepuasan Layanan
                  </span>

                  <em>
                    Sangat Baik
                  </em>
                </div>
              </div>
            </div>

            {/* PENGAJUAN */}

            <div className="public-stat-wide">
              <span className="public-stat-icon blue">
                <FileCheck2 size={20} />
              </span>

              <div>
                <strong>1.248</strong>

                <span>
                  Pengajuan Layanan
                  Bulan Ini
                </span>

                <em>
                  ↗ 23% dari bulan lalu
                </em>
              </div>

              <div
                className="public-mini-chart"
                aria-hidden="true"
              >
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ======================================================
          INFORMASI / AGENDA / GALERI
      ======================================================= */}

      <section
        id="informasi"
        className="public-section public-lower-section"
      >
        <div className="public-container public-lower-grid">

          {/* INFORMASI CEPAT */}

          <article className="public-panel quick-panel">
            <div className="public-section-heading compact">
              <span className="public-section-kicker">
                INFORMASI CEPAT
              </span>
            </div>

            <div className="public-quick-grid">
              {quickLinks.map(
                (item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      href="#informasi"
                      className="public-quick-item"
                      key={item.label}
                    >
                      <span
                        className={`public-quick-icon ${item.tone}`}
                      >
                        <Icon size={21} />
                      </span>

                      <b>
                        {item.label}
                        <br />
                        {item.sub}
                      </b>
                    </a>
                  );
                },
              )}
            </div>
          </article>

          {/* AGENDA */}

          <article className="public-panel agenda-panel">
            <div className="public-section-heading compact">
              <span className="public-section-kicker">
                AGENDA KEGIATAN
              </span>

              <a href="#informasi">
                Lihat Semua
                <ChevronRight size={14} />
              </a>
            </div>

            <div className="public-agenda-list">
              {agenda.map(
                (item) => (
                  <div
                    className="public-agenda"
                    key={`${item.day}-${item.title}`}
                  >
                    <div className="public-date-box small">
                      <strong>
                        {item.day}
                      </strong>

                      <span>
                        {item.month}
                      </span>
                    </div>

                    <div>
                      <b>
                        {item.title}
                      </b>

                      <span>
                        <Clock3 size={12} />
                        {item.time}
                      </span>

                      <span>
                        <MapPin size={12} />
                        {item.place}
                      </span>
                    </div>
                  </div>
                ),
              )}
            </div>
          </article>

          {/* GALERI */}

          <article
            id="galeri"
            className="public-panel gallery-panel"
          >
            <div className="public-section-heading compact">
              <span className="public-section-kicker">
                GALERI KEGIATAN TERBARU
              </span>

              <a href="#galeri">
                Lihat Galeri
                <ChevronRight size={14} />
              </a>
            </div>

            <div className="public-gallery">
              {gallery.map(
                (item, index) => (
                  <img
                    key={`${item.alt}-${index}`}
                    src={item.src}
                    alt={item.alt}
                  />
                ),
              )}
            </div>
          </article>

          {/* LAYANAN UNGGULAN */}

          <article
            id="ppid"
            className="public-feature-panel"
          >
            <div>
              <span className="public-section-kicker">
                LAYANAN UNGGULAN KAMI
              </span>

              <ul>
                <li>
                  Pelayanan Cepat &
                  Responsif
                </li>

                <li>
                  Prosedur Mudah & Jelas
                </li>

                <li>
                  Sistem Online
                  Terintegrasi
                </li>

                <li>
                  Keamanan Data
                  Terjamin
                </li>

                <li>
                  Gratis / Tanpa Biaya
                </li>
              </ul>
            </div>

            <div className="public-award">
              <span>★</span>
              <b>+</b>
            </div>
          </article>
        </div>
      </section>

      {/* ======================================================
          TRUST STRIP
      ======================================================= */}

      <section
        className="public-trust-strip"
        aria-label="Keunggulan layanan"
      >
        <div className="public-container public-trust-grid">
          {[
            {
              icon: Headphones,
              title: "Akses Dimana Saja",
              text: "Layanan online 24/7",
            },
            {
              icon: LockKeyhole,
              title: "Keamanan Terjamin",
              text: "Data Anda aman bersama kami",
            },
            {
              icon: FileCheck2,
              title: "Transparan & Akuntabel",
              text: "Informasi terbuka untuk publik",
            },
            {
              icon: Sparkles,
              title: "Inovasi Berkelanjutan",
              text: "Terus meningkatkan kualitas layanan",
            },
            {
              icon: Users,
              title: "Berorientasi pada Masyarakat",
              text: "Kepuasan Anda prioritas kami",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                className="public-trust-item"
                key={item.title}
              >
                <span>
                  <Icon size={19} />
                </span>

                <div>
                  <b>{item.title}</b>
                  <small>{item.text}</small>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ======================================================
          FOOTER
      ======================================================= */}

      <footer
        id="kontak"
        className="public-footer"
      >
        <div className="public-container public-footer-grid">

          {/* IDENTITAS SEKOLAH */}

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

          {/* HUBUNGI KAMI */}

          <div>
            <h3>HUBUNGI KAMI</h3>

            <p>
              <Phone size={14} />
              Coming Soon
            </p>

            <p>
              <Mail size={14} />
              sdnsudirejo@gmail.com
            </p>

            <p>
              <Info size={14} />
              Coming Soon
            </p>

            {/* SOCIAL MEDIA */}

            <div
              className="public-footer-social"
              aria-label="Media sosial sekolah"
            >
              <a
                href="#facebook"
                aria-label="Facebook"
                title="Facebook"
              >
                <FacebookIcon size={20} />
              </a>

              <a
                href="#youtube"
                aria-label="YouTube"
                title="YouTube"
              >
                <YoutubeIcon size={21} />
              </a>
            </div>
          </div>

          {/* JAM LAYANAN */}

          <div>
            <h3>JAM LAYANAN</h3>

            <p>
              Senin - Jumat :
              07.30 - 15.30 WIB
            </p>

            <p>
              Istirahat :
              12.00 - 13.00 WIB
            </p>

            <p>
              Layanan online dapat
              diakses
              <br />
              24 jam setiap hari
            </p>
          </div>

          {/* TAUTAN PENTING */}

          <div>
            <h3>TAUTAN PENTING</h3>

            <a href="#informasi">
              Kemendikbud.go.id
            </a>

            <a href="#informasi">
              Dinas Pendidikan Deli
              Serdang
            </a>

            <a href="#ppid">
              PPID Deli Serdang
            </a>

            <a href="#kontak">
              Portal SIPLah
            </a>
          </div>

          {/* DOWNLOAD APLIKASI */}

          <div>
            <h3>
              UNDUH APLIKASI KAMI
            </h3>

            <p>
              Dapatkan pengalaman
              layanan
              <br />
              lebih mudah di aplikasi
              mobile
            </p>

            {/* GOOGLE PLAY + APP STORE */}

            <div className="public-app-badges">

              <a
                href="#google-play"
                className="public-app-badge"
                aria-label="Google Play Coming Soon"
                title="Google Play - Coming Soon"
              >
                <GooglePlayIcon size={26} />

                <span>
                  <small>
                    Coming Soon
                  </small>
                </span>
              </a>

              <a
                href="#app-store"
                className="public-app-badge"
                aria-label="App Store Coming Soon"
                title="App Store - Coming Soon"
              >
                <AppStoreIcon size={26} />

                <span>
                  <small>
                    Coming Soon
                  </small>
                </span>
              </a>
            </div>

            {/* WHATSAPP */}

            <a
              className="public-whatsapp"
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageSquareWarning
                size={20}
              />

              <span>
                <b>Hubungi Kami</b>

                <small>
                  Chat via WhatsApp
                </small>
              </span>
            </a>
          </div>
        </div>

        {/* ====================================================
            FOOTER BOTTOM
        ===================================================== */}

        <div className="public-container public-footer-bottom">
          <span>
            © 2026 UPT SPF SD NEGERI
            104215 SUDIREJO. All Rights
            Reserved.
          </span>

          <div>
            <a href="#kontak">
              Kebijakan Privasi
            </a>

            <i>|</i>

            <a href="#kontak">
              Syarat & Ketentuan
            </a>

            <i>|</i>

            <a href="#beranda">
              Peta Situs
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}