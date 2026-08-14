"use client";

import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  FileCheck2,
  FileText,
  GraduationCap,
  Headphones,
  Info,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  MessageSquareWarning,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Settings2,
  WalletCards,
  ClipboardCheck,
  MessageCircle,
} from "lucide-react";

import { useState } from "react";

/* ============================================================
   DATA LAYANAN
   ============================================================ */

const layanan = [
  {
    id: "persyaratan",
    number: "01",
    icon: ClipboardCheck,
    title: "Persyaratan Pelayanan",
    subtitle: "Dokumen dan persyaratan",
    description:
      "Informasi mengenai dokumen, data, dan persyaratan yang diperlukan untuk mendapatkan pelayanan di sekolah.",
    tone: "blue",
    items: [
      "Identitas pemohon",
      "Dokumen pendukung sesuai jenis layanan",
      "Mengisi formulir pelayanan",
      "Data yang diberikan harus benar dan lengkap",
      "Persyaratan tambahan sesuai kebutuhan layanan",
    ],
  },

  {
    id: "mekanisme",
    number: "02",
    icon: Settings2,
    title: "Sistem, Mekanisme & Prosedur",
    subtitle: "Alur pelayanan",
    description:
      "Pelayanan dilaksanakan melalui mekanisme yang jelas, mudah dipahami, dan dapat diakses oleh masyarakat.",
    tone: "purple",
    items: [
      "Pemohon mengajukan permohonan pelayanan",
      "Petugas menerima dan memeriksa kelengkapan",
      "Data atau dokumen diverifikasi",
      "Proses pelayanan dilakukan oleh petugas terkait",
      "Hasil pelayanan diberikan kepada pemohon",
    ],
  },

  {
    id: "waktu",
    number: "03",
    icon: Clock3,
    title: "Jangka Waktu Pelayanan",
    subtitle: "Waktu penyelesaian",
    description:
      "Informasi mengenai waktu yang diperlukan dalam proses penyelesaian setiap jenis pelayanan.",
    tone: "orange",
    items: [
      "Pelayanan dilakukan pada jam kerja sekolah",
      "Waktu penyelesaian menyesuaikan jenis pelayanan",
      "Permohonan yang lengkap diproses sesuai ketentuan",
      "Pemohon memperoleh informasi apabila terdapat kendala",
    ],
  },

  {
    id: "biaya",
    number: "04",
    icon: WalletCards,
    title: "Biaya dan Tarif",
    subtitle: "Gratis / tanpa biaya",
    description:
      "Pelayanan publik sekolah diberikan kepada masyarakat tanpa dikenakan biaya pelayanan.",
    tone: "green",
    free: true,
    items: [
      "Tidak dipungut biaya pelayanan",
      "Gratis / tanpa biaya",
      "Tidak ada pungutan di luar ketentuan",
      "Informasi biaya disampaikan secara transparan",
    ],
  },

  {
    id: "produk",
    number: "05",
    icon: FileCheck2,
    title: "Produk Layanan",
    subtitle: "Hasil pelayanan",
    description:
      "Berbagai produk atau hasil layanan yang dapat diperoleh masyarakat melalui pelayanan sekolah.",
    tone: "cyan",
    items: [
      "Surat keterangan",
      "Surat pengantar",
      "Dokumen administrasi sekolah",
      "Informasi akademik",
      "Dokumen lain sesuai kebutuhan pelayanan",
    ],
  },

  {
    id: "spmb",
    number: "06",
    icon: GraduationCap,
    title: "SPMB",
    subtitle: "Sistem Penerimaan Murid Baru",
    description:
      "Informasi penerimaan murid baru, persyaratan, alur pendaftaran, jadwal, dan informasi lainnya.",
    tone: "pink",
    items: [
      "Informasi penerimaan murid baru",
      "Persyaratan pendaftaran",
      "Jadwal pelaksanaan",
      "Alur pendaftaran",
      "Informasi hasil seleksi",
    ],
  },

  {
    id: "pengaduan",
    number: "07",
    icon: MessageCircle,
    title: "Pengaduan / Konseling",
    subtitle: "Sampaikan pertanyaan dan keluhan",
    description:
      "Masyarakat dapat menyampaikan pertanyaan, saran, pengaduan, maupun melakukan konsultasi kepada pihak sekolah.",
    tone: "red",
    items: [
      "Menyampaikan pengaduan pelayanan",
      "Menyampaikan saran dan masukan",
      "Konsultasi mengenai layanan sekolah",
      "Pertanyaan mengenai informasi publik",
      "Tindak lanjut pengaduan sesuai kebutuhan",
    ],
  },
];

/* ============================================================
   HEADER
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
   PAGE
   ============================================================ */

export default function LayananPage() {
  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [activeId, setActiveId] =
    useState<string | null>(null);

  const closeMobile = () => {
    setMobileOpen(false);
  };

  const toggleDetail = (id: string) => {
    setActiveId((current) =>
      current === id ? null : id,
    );
  };

  return (
    <main className="public-site">

      {/* ======================================================
          TOP BAR
      ====================================================== */}

      <div className="public-topbar">
        <div className="public-container public-topbar-inner">

          <div className="public-motto">
            <Sparkles size={15} />

            <span>
              Berakhlak Mulia, Berprestasi,
              Berwawasan Lingkungan
            </span>
          </div>

          <div className="public-top-actions">

            <span>
              <Clock3 size={14} />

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
              >
                <FacebookIcon size={16} />
              </a>

              <a
                href="#instagram"
                aria-label="Instagram"
              >
                <InstagramIcon size={16} />
              </a>

              <a
                href="#youtube"
                aria-label="YouTube"
              >
                <YoutubeIcon size={17} />
              </a>

              <a
                href="#tiktok"
                aria-label="TikTok"
              >
                <TiktokIcon size={16} />
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* ======================================================
          HEADER
      ====================================================== */}

      <header className="public-header">
        <div className="public-container public-header-inner">

          <a
            className="public-brand"
            href="/."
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
          >
            {mobileOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>

          <nav
            className={
              mobileOpen
                ? "public-nav public-nav-open"
                : "public-nav"
            }
          >
            <a
              href="/."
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
              className="active"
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
              href="/ppid"
              onClick={closeMobile}
            >
              PPID
            </a>

            <a
              href="/kontak"
              onClick={closeMobile}
            >
              Kontak
            </a>
          </nav>

          <div className="public-header-tools">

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
          HERO LAYANAN
      ====================================================== */}

      <section className="layanan-hero">

        <div className="layanan-hero-glow layanan-glow-one" />
        <div className="layanan-hero-glow layanan-glow-two" />

        <div className="public-container layanan-hero-inner">

          <div className="layanan-hero-copy">

            <span className="layanan-breadcrumb">
              BERANDA
              <ChevronRight size={14} />
              LAYANAN PUBLIK
            </span>

            <span className="layanan-kicker">
              PELAYANAN PUBLIK SEKOLAH
            </span>

            <h1>
              Layanan Publik
              <br />
              <strong>
                UPT SPF SD NEGERI 104215 SUDIREJO
              </strong>
            </h1>

            <p>
              Kami menyediakan pelayanan publik yang
              mudah, cepat, transparan, dan berorientasi
              kepada kebutuhan masyarakat.
            </p>

            <div className="layanan-hero-actions">
              <a
                href="#daftar-layanan"
                className="layanan-primary-button"
              >
                Jelajahi Layanan
                <ArrowRight size={17} />
              </a>

              <a
                href="/kontak"
                className="layanan-secondary-button"
              >
                Hubungi Kami
                <MessageSquareWarning size={17} />
              </a>
            </div>
          </div>

          <div className="layanan-hero-card">

            <div className="layanan-hero-card-icon">
              <ShieldCheck size={34} />
            </div>

            <div>
              <span>
                KOMITMEN PELAYANAN
              </span>

              <strong>
                Mudah • Cepat • Transparan
              </strong>

              <p>
                Memberikan pelayanan terbaik
                untuk masyarakat sekolah.
              </p>
            </div>

            <div className="layanan-hero-checks">

              <span>
                <CheckCircle2 size={16} />
                Informasi Terbuka
              </span>

              <span>
                <CheckCircle2 size={16} />
                Prosedur Jelas
              </span>

              <span>
                <CheckCircle2 size={16} />
                Tanpa Biaya
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          INTRO
      ====================================================== */}

      <section className="public-section layanan-intro">

        <div className="public-container">

          <div className="layanan-intro-heading">

            <div>
              <span className="public-section-kicker">
                INFORMASI PELAYANAN
              </span>

              <h2>
                Pelayanan yang jelas,
                <br />
                <span>mudah dan transparan.</span>
              </h2>
            </div>

            <p>
              Berikut informasi standar pelayanan
              yang dapat menjadi panduan bagi masyarakat
              dalam memperoleh layanan di UPT SPF
              SD Negeri 104215 Sudirejo.
            </p>
          </div>

          <div className="layanan-highlight-grid">

            <div className="layanan-highlight">
              <span>
                <ShieldCheck size={22} />
              </span>

              <div>
                <strong>
                  Transparan
                </strong>

                <small>
                  Informasi pelayanan terbuka
                  dan mudah diakses.
                </small>
              </div>
            </div>

            <div className="layanan-highlight">
              <span>
                <Clock3 size={22} />
              </span>

              <div>
                <strong>
                  Efisien
                </strong>

                <small>
                  Proses pelayanan sederhana
                  dan mudah dipahami.
                </small>
              </div>
            </div>

            <div className="layanan-highlight">
              <span>
                <WalletCards size={22} />
              </span>

              <div>
                <strong>
                  Gratis
                </strong>

                <small>
                  Pelayanan diberikan tanpa
                  biaya pelayanan.
                </small>
              </div>
            </div>

            <div className="layanan-highlight">
              <span>
                <Headphones size={22} />
              </span>

              <div>
                <strong>
                  Responsif
                </strong>

                <small>
                  Siap menerima pertanyaan,
                  saran dan pengaduan.
                </small>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================
          DAFTAR LAYANAN
      ====================================================== */}

      <section
        id="daftar-layanan"
        className="public-section layanan-list-section"
      >

        <div className="public-container">

          <div className="layanan-section-title">

            <div>
              <span className="public-section-kicker">
                STANDAR PELAYANAN
              </span>

              <h2>
                Informasi Layanan
              </h2>

              <p>
                Pilih informasi pelayanan yang
                ingin Anda ketahui.
              </p>
            </div>

            <div className="layanan-total-badge">
              <strong>07</strong>
              <span>
                Jenis Informasi
              </span>
            </div>

          </div>

          <div className="layanan-cards">

            {layanan.map((item) => {

              const Icon = item.icon;

              const isActive =
                activeId === item.id;

              return (
                <article
                  key={item.id}
                  className={`layanan-card layanan-card-${item.tone} ${
                    isActive
                      ? "layanan-card-active"
                      : ""
                  }`}
                >

                  <div className="layanan-card-top">

                    <span className="layanan-number">
                      {item.number}
                    </span>

                    <span className="layanan-card-icon">
                      <Icon size={24} />
                    </span>

                    {item.free && (
                      <span className="layanan-free-badge">
                        GRATIS
                      </span>
                    )}
                  </div>

                  <div className="layanan-card-content">

                    <span className="layanan-card-subtitle">
                      {item.subtitle}
                    </span>

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      {item.description}
                    </p>

                    <button
                      type="button"
                      className="layanan-detail-button"
                      onClick={() =>
                        toggleDetail(item.id)
                      }
                      aria-expanded={isActive}
                    >
                      {isActive
                        ? "Tutup Detail"
                        : "Lihat Detail"}

                      <ChevronDown
                        size={16}
                        className={
                          isActive
                            ? "rotate"
                            : ""
                        }
                      />
                    </button>
                  </div>

                  {isActive && (
                    <div className="layanan-detail">

                      <div className="layanan-detail-line" />

                      <h4>
                        Informasi
                      </h4>

                      <ul>
                        {item.items.map(
                          (text) => (
                            <li key={text}>
                              <CheckCircle2
                                size={16}
                              />
                              <span>
                                {text}
                              </span>
                            </li>
                          ),
                        )}
                      </ul>

                      {item.id ===
                        "spmb" && (
                        <a
                          href="/informasi"
                          className="layanan-detail-link"
                        >
                          Lihat Informasi SPMB
                          <ArrowRight
                            size={15}
                          />
                        </a>
                      )}

                      {item.id ===
                        "pengaduan" && (
                        <a
                          href="/kontak"
                          className="layanan-detail-link"
                        >
                          Hubungi Sekolah
                          <ArrowRight
                            size={15}
                          />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================================
          GRATIS
      ====================================================== */}

      <section className="layanan-free-section">

        <div className="public-container">

          <div className="layanan-free-card">

            <div className="layanan-free-icon">
              <WalletCards size={30} />
            </div>

            <div>
              <span>
                INFORMASI BIAYA PELAYANAN
              </span>

              <h2>
                Semua Pelayanan
                <strong> GRATIS</strong>
              </h2>

              <p>
                Pelayanan publik sekolah tidak
                dipungut biaya pelayanan.
              </p>
            </div>

            <div className="layanan-free-stamp">
              <CheckCircle2 size={18} />
              TANPA BIAYA
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          PENGADUAN
      ====================================================== */}

      <section className="public-section layanan-complaint-section">

        <div className="public-container">

          <div className="layanan-complaint">

            <div className="layanan-complaint-icon">
              <MessageCircle size={30} />
            </div>

            <div className="layanan-complaint-content">

              <span className="public-section-kicker">
                PENGADUAN / KONSELING
              </span>

              <h2>
                Kami siap mendengarkan
                <br />
                <span>masukan Anda.</span>
              </h2>

              <p>
                Sampaikan pertanyaan, saran,
                keluhan, atau kebutuhan konseling
                kepada pihak sekolah.
              </p>

              <div className="layanan-complaint-actions">

                <a
                  href="/kontak"
                  className="layanan-primary-button"
                >
                  Hubungi Kami
                  <ArrowRight size={17} />
                </a>

                <a
                  href="/kontak"
                  className="layanan-outline-button"
                >
                  Informasi Kontak
                  <Phone size={16} />
                </a>

              </div>
            </div>

            <div className="layanan-complaint-decoration">
              <MessageSquareWarning
                size={100}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          TRUST STRIP
      ====================================================== */}

      <section className="public-trust-strip">

        <div className="public-container public-trust-grid">

          {[
            {
              icon: Headphones,
              title: "Akses Mudah",
              text: "Informasi dapat diakses masyarakat",
            },
            {
              icon: LockKeyhole,
              title: "Data Aman",
              text: "Data pengguna dijaga dengan baik",
            },
            {
              icon: FileCheck2,
              title: "Transparan",
              text: "Informasi pelayanan terbuka",
            },
            {
              icon: Sparkles,
              title: "Terus Berinovasi",
              text: "Meningkatkan kualitas pelayanan",
            },
            {
              icon: Users,
              title: "Untuk Masyarakat",
              text: "Pelayanan berorientasi pengguna",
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
                  <b>
                    {item.title}
                  </b>

                  <small>
                    {item.text}
                  </small>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ======================================================
          FOOTER
      ====================================================== */}

      <footer className="public-footer">

        <div className="public-container public-footer-grid">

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
                href="#youtube"
                aria-label="YouTube"
              >
                <YoutubeIcon size={21} />
              </a>

            </div>
          </div>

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
              Layanan Publik
            </a>

            <a href="/kontak">
              Kontak
            </a>

          </div>

          <div>

            <h3>
              LAYANAN PUBLIK
            </h3>

            <p>
              Informasi standar pelayanan
              publik sekolah.
            </p>

            <a
              href="#daftar-layanan"
              className="public-whatsapp"
            >
              <FileText size={20} />

              <span>
                <b>
                  Lihat Layanan
                </b>

                <small>
                  Informasi lengkap
                </small>
              </span>
            </a>

          </div>
        </div>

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

            <a href="/profil">
              Profil
            </a>

            <i>|</i>

            <a href="/layanan">
              Layanan
            </a>

          </div>
        </div>
      </footer>
    </main>
  );
}