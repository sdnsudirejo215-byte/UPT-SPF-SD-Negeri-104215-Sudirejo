"use client";

import {
  ArrowLeft,
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  GraduationCap,
  Info,
  Mail,
  Megaphone,
  School,
  Sparkles,
  Users,
} from "lucide-react";

export default function SPMBPage() {
  return (
    <main className="public-site spmb-page">

      {/* ======================================================
          TOP BAR
      ====================================================== */}

      <div className="public-topbar">
        <div className="public-container public-topbar-inner">

          <div className="public-motto">
            <Sparkles size={15} aria-hidden="true" />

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
          </div>

        </div>
      </div>

      {/* ======================================================
          HEADER
      ====================================================== */}

      <header className="public-header">
        <div className="public-container public-header-inner">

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

          <nav className="public-nav">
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

            <a href="/informasi">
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

            <a
              href="/spmb"
              className="active"
            >
              SPMB
            </a>

            <a href="/kontak">
              Kontak
            </a>
          </nav>

        </div>
      </header>

      {/* ======================================================
          HERO
      ====================================================== */}

      <section className="spmb-hero">

        <div className="spmb-hero-glow glow-one" />
        <div className="spmb-hero-glow glow-two" />

        <div className="public-container spmb-hero-content">

          <a
            href="/."
            className="spmb-back-button"
          >
            <ArrowLeft size={16} />
            Kembali ke Beranda
          </a>

          <div className="spmb-hero-badge">
            <span className="spmb-pulse-dot" />
            INFORMASI SPMB
          </div>

          <h1>
            Sistem Penerimaan
            <br />
            <span>Peserta Didik Baru</span>
          </h1>

          <p>
            Informasi dan layanan Sistem Penerimaan
            Murid Baru (SPMB) UPT SPF SD Negeri
            104215 Sudirejo.
          </p>

        </div>
      </section>

      {/* ======================================================
          COMING SOON
      ====================================================== */}

      <section className="spmb-coming-section">

        <div className="public-container">

          <div className="spmb-coming-card">

            {/* DECORATION */}

            <div className="spmb-card-glow" />

            <div className="spmb-icon-wrap">
              <div className="spmb-icon-ring">
                <School size={48} />
              </div>
            </div>

            <div className="spmb-coming-label">
              <Bell size={15} />
              SEGERA HADIR
            </div>

            <h2>
              SPMB Online
              <span> Coming Soon</span>
            </h2>

            <p>
              Sistem Penerimaan Murid Baru secara
              online sedang kami persiapkan.
              Informasi pendaftaran akan tersedia
              dalam waktu dekat.
            </p>

            {/* PROGRESS */}

            <div className="spmb-progress-area">

              <div className="spmb-progress-info">
                <span>
                  Persiapan Sistem
                </span>

                <strong>
                  Segera Hadir
                </strong>
              </div>

              <div className="spmb-progress">
                <span />
              </div>

            </div>

            {/* NOTIFICATION */}

            <div className="spmb-notification">
              <div className="spmb-notification-icon">
                <Megaphone size={19} />
              </div>

              <div>
                <strong>
                  Nantikan informasi resmi
                </strong>

                <p>
                  Pantau terus website sekolah
                  untuk mendapatkan informasi
                  SPMB terbaru.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ======================================================
          INFO CARDS
      ====================================================== */}

      <section className="spmb-info-section">

        <div className="public-container">

          <div className="spmb-section-heading">

            <span>
              INFORMASI SPMB
            </span>

            <h2>
              Yang Perlu Anda Ketahui
            </h2>

            <p>
              Beberapa informasi penting mengenai
              penerimaan peserta didik baru.
            </p>

          </div>

          <div className="spmb-info-grid">

            {/* CARD 1 */}

            <article className="spmb-info-card">

              <div className="spmb-info-icon blue">
                <CalendarDays size={23} />
              </div>

              <div>
                <span>
                  JADWAL
                </span>

                <h3>
                  Jadwal Pendaftaran
                </h3>

                <p>
                  Jadwal dan tahapan pendaftaran
                  SPMB akan diinformasikan setelah
                  sistem resmi dibuka.
                </p>
              </div>

              <div className="spmb-soon-mini">
                Coming Soon
              </div>

            </article>

            {/* CARD 2 */}

            <article className="spmb-info-card">

              <div className="spmb-info-icon green">
                <CheckCircle2 size={23} />
              </div>

              <div>
                <span>
                  PERSYARATAN
                </span>

                <h3>
                  Persyaratan Pendaftaran
                </h3>

                <p>
                  Informasi mengenai persyaratan
                  calon peserta didik akan tersedia
                  pada halaman SPMB.
                </p>
              </div>

              <div className="spmb-soon-mini">
                Coming Soon
              </div>

            </article>

            {/* CARD 3 */}

            <article className="spmb-info-card">

              <div className="spmb-info-icon purple">
                <Users size={23} />
              </div>

              <div>
                <span>
                  PESERTA DIDIK
                </span>

                <h3>
                  Calon Murid Baru
                </h3>

                <p>
                  Informasi kuota dan ketentuan
                  penerimaan calon murid baru akan
                  diumumkan kemudian.
                </p>
              </div>

              <div className="spmb-soon-mini">
                Coming Soon
              </div>

            </article>

            {/* CARD 4 */}

            <article className="spmb-info-card">

              <div className="spmb-info-icon orange">
                <GraduationCap size={23} />
              </div>

              <div>
                <span>
                  PROSES
                </span>

                <h3>
                  Proses Pendaftaran
                </h3>

                <p>
                  Proses pendaftaran online akan
                  dilakukan melalui sistem SPMB
                  sekolah.
                </p>
              </div>

              <div className="spmb-soon-mini">
                Coming Soon
              </div>

            </article>

          </div>

        </div>
      </section>

      {/* ======================================================
          INFORMATION STRIP
      ====================================================== */}

      <section className="spmb-info-strip">

        <div className="public-container">

          <div className="spmb-info-strip-inner">

            <div className="spmb-strip-icon">
              <Info size={25} />
            </div>

            <div>
              <strong>
                Informasi Resmi SPMB
              </strong>

              <p>
                Pastikan memperoleh informasi
                SPMB hanya melalui kanal resmi
                UPT SPF SD Negeri 104215 Sudirejo.
              </p>
            </div>

            <a href="/informasi">
              Lihat Informasi
              <ChevronRight size={16} />
            </a>

          </div>

        </div>
      </section>

      {/* ======================================================
          CONTACT
      ====================================================== */}

      <section className="spmb-contact-section">

        <div className="public-container">

          <div className="spmb-contact-card">

            <div className="spmb-contact-icon">
              <Mail size={25} />
            </div>

            <div>
              <span>
                BUTUH INFORMASI?
              </span>

              <h3>
                Nantikan Pengumuman SPMB
              </h3>

              <p>
                Informasi lebih lanjut akan
                diumumkan melalui website dan
                kanal resmi sekolah.
              </p>
            </div>

            <a href="/informasi">
              Informasi Sekolah
              <ArrowLeft
                size={16}
                className="spmb-arrow-right"
              />
            </a>

          </div>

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
                alt="Logo sekolah"
              />

              <b>
                UPT SPF SD NEGERI 104215
                SUDIREJO
              </b>

            </div>

            <p>
              Jl. Pahlawan Desa Sudirejo
              <br />
              Kec. Namorambe, Kab. Deli Serdang
              <br />
              Sumatera Utara - Kode Pos 20356
            </p>

          </div>

          <div>
            <h3>
              INFORMASI SPMB
            </h3>

            <a href="/spmb">
              SPMB Online
            </a>

            <a href="/informasi">
              Pengumuman
            </a>

            <a href="/kontak">
              Kontak Sekolah
            </a>
          </div>

          <div>
            <h3>
              JAM LAYANAN
            </h3>

            <p>
              Senin - Jumat :
              07.30 - 15.30 WIB
            </p>

            <p>
              Istirahat :
              12.00 - 13.00 WIB
            </p>

          </div>

          <div>
            <h3>
              HUBUNGI KAMI
            </h3>

            <p>
              <Mail size={14} />
              sdnsudirejo@gmail.com
            </p>

            <p>
              Informasi SPMB
              <br />
              Coming Soon
            </p>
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

            <a href="/spmb">
              SPMB
            </a>
          </div>

        </div>

      </footer>

    </main>
  );
}