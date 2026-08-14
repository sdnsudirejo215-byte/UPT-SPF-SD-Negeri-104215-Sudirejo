"use client";

import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  HeartHandshake,
  History,
  Lightbulb,
  MapPin,
  School,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

/* ============================================================
   DATA PROFIL
   ============================================================ */

const schoolStats = [
  {
    icon: Users,
    value: "383",
    label: "Peserta Didik",
    tone: "blue",
  },
  {
    icon: GraduationCap,
    value: "23",
    label: "Guru & Tendik",
    tone: "green",
  },
  {
    icon: BookOpen,
    value: "16",
    label: "Rombel Aktif",
    tone: "purple",
  },
  {
    icon: CalendarDays,
    value: "2026",
    label: "Tahun Ajaran",
    tone: "orange",
  },
];

const schoolValues = [
  {
    icon: HeartHandshake,
    title: "Berakhlak Mulia",
    text: "Membentuk peserta didik yang memiliki karakter baik, santun, bertanggung jawab, dan menghargai sesama.",
    tone: "green",
  },
  {
    icon: Award,
    title: "Berprestasi",
    text: "Mendorong setiap peserta didik untuk mengembangkan potensi dan meraih prestasi sesuai kemampuannya.",
    tone: "blue",
  },
  {
    icon: Lightbulb,
    title: "Inovatif",
    text: "Mengembangkan pembelajaran yang kreatif, adaptif, dan sesuai dengan perkembangan zaman.",
    tone: "orange",
  },
  {
    icon: ShieldCheck,
    title: "Berintegritas",
    text: "Menanamkan sikap jujur, disiplin, bertanggung jawab, dan dapat dipercaya dalam kehidupan sehari-hari.",
    tone: "purple",
  },
];

const missions = [
  "Meningkatkan kualitas pembelajaran yang aktif, kreatif, efektif dan menyenangkan.",
  "Membentuk peserta didik yang beriman, bertakwa dan berakhlak mulia.",
  "Mengembangkan potensi akademik dan nonakademik peserta didik.",
  "Meningkatkan budaya literasi dan numerasi di lingkungan sekolah.",
  "Menciptakan lingkungan sekolah yang aman, nyaman, bersih dan ramah anak.",
  "Mendorong pemanfaatan teknologi dalam proses pembelajaran dan pelayanan sekolah.",
];

const identity = [
  {
    label: "Nama Sekolah",
    value: "UPT SPF SD Negeri 104215 Sudirejo",
    icon: School,
  },
  {
    label: "Status Sekolah",
    value: "Sekolah Dasar Negeri",
    icon: Building2,
  },
  {
    label: "Alamat",
    value: "Jl. Pahlawan Desa Sudirejo, Kec. Namorambe, Kab. Deli Serdang",
    icon: MapPin,
  },
  {
    label: "Kode Pos",
    value: "20356",
    icon: MapPin,
  },
  {
    label: "Jenjang",
    value: "Sekolah Dasar (SD)",
    icon: GraduationCap,
  },
  {
    label: "Wilayah",
    value: "Kabupaten Deli Serdang, Sumatera Utara",
    icon: Building2,
  },
];

/* ============================================================
   HOME
   ============================================================ */

export default function ProfilPage() {
  return (
    <main className="profil-page">

      {/* ======================================================
          HERO
      ====================================================== */}

      <section className="profil-hero">
        <div className="profil-hero-image" />
        <div className="profil-hero-overlay" />

        <div className="profil-container profil-hero-content">

          <div className="profil-breadcrumb">
            <a href="/.">Beranda</a>
            <ChevronRight size={14} />
            <span>Profil Sekolah</span>
          </div>

          <div className="profil-hero-copy">

            <span className="profil-eyebrow">
              <Sparkles size={15} />
              PROFIL SEKOLAH
            </span>

            <h1>
              Mengenal Lebih Dekat
              <br />
              <strong>
                UPT SPF SD NEGERI
                <br />
                104215 SUDIREJO
              </strong>
            </h1>

            <p>
              Sekolah sebagai tempat tumbuh dan berkembangnya
              generasi yang berakhlak mulia, berprestasi,
              berwawasan lingkungan, serta siap menghadapi
              masa depan.
            </p>

            <div className="profil-hero-actions">
              <a
                href="#tentang"
                className="profil-primary-button"
              >
                Tentang Sekolah
                <ArrowRight size={17} />
              </a>

              <a
                href="#identitas"
                className="profil-secondary-button"
              >
                Identitas Sekolah
                <ChevronRight size={17} />
              </a>
            </div>

          </div>

        </div>

        <div className="profil-hero-bottom">
          <div className="profil-container">
            <span>
              <MapPin size={15} />
              Desa Sudirejo, Kecamatan Namorambe
            </span>

            <span>
              <ShieldCheck size={15} />
              Pelayanan Pendidikan Berkualitas
            </span>

            <span>
              <Sparkles size={15} />
              Berakhlak Mulia • Berprestasi • Berwawasan Lingkungan
            </span>
          </div>
        </div>
      </section>

      {/* ======================================================
          STATISTIK
      ====================================================== */}

      <section className="profil-stats-section">
        <div className="profil-container">

          <div className="profil-stats-grid">

            {schoolStats.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="profil-stat-card"
                  key={item.label}
                >
                  <span
                    className={`profil-stat-icon ${item.tone}`}
                  >
                    <Icon size={22} />
                  </span>

                  <div>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>

                  <div className="profil-stat-arrow">
                    <ArrowRight size={16} />
                  </div>
                </article>
              );
            })}

          </div>

        </div>
      </section>

      {/* ======================================================
          TENTANG SEKOLAH
      ====================================================== */}

      <section
        id="tentang"
        className="profil-section profil-about-section"
      >
        <div className="profil-container profil-about-grid">

          <div className="profil-about-image-wrap">

            <div className="profil-image-decoration" />

            <div className="profil-about-image">
              <img
                src="/sekolah.png"
                alt="Gedung UPT SPF SD Negeri 104215 Sudirejo"
              />

              <div className="profil-image-badge">
                <span>
                  <School size={19} />
                </span>

                <div>
                  <strong>SD NEGERI</strong>
                  <small>104215 SUDIREJO</small>
                </div>
              </div>
            </div>

            <div className="profil-floating-card">
              <span>
                <CheckCircle2 size={20} />
              </span>

              <div>
                <strong>Sekolah Kami</strong>
                <small>Tempat belajar & berkembang</small>
              </div>
            </div>

          </div>

          <div className="profil-about-content">

            <span className="profil-section-kicker">
              TENTANG SEKOLAH
            </span>

            <h2>
              Membangun Generasi
              <span> Masa Depan</span>
            </h2>

            <p className="profil-lead">
              UPT SPF SD Negeri 104215 Sudirejo merupakan
              satuan pendidikan dasar yang berkomitmen
              memberikan pelayanan pendidikan terbaik
              bagi peserta didik.
            </p>

            <p>
              Sekolah menjadi ruang bagi peserta didik untuk
              belajar, berkarya, berinteraksi, dan
              mengembangkan potensi dirinya. Dengan dukungan
              guru dan tenaga kependidikan, sekolah terus
              berupaya menciptakan lingkungan belajar yang
              aman, nyaman, positif, dan menyenangkan.
            </p>

            <p>
              Kami percaya bahwa pendidikan tidak hanya
              tentang pencapaian akademik, tetapi juga
              tentang pembentukan karakter, kemandirian,
              kreativitas, kepedulian, dan tanggung jawab.
            </p>

            <div className="profil-about-points">

              <div>
                <CheckCircle2 size={18} />
                <span>Pembelajaran berpusat pada peserta didik</span>
              </div>

              <div>
                <CheckCircle2 size={18} />
                <span>Lingkungan sekolah aman dan nyaman</span>
              </div>

              <div>
                <CheckCircle2 size={18} />
                <span>Pengembangan potensi akademik dan nonakademik</span>
              </div>

              <div>
                <CheckCircle2 size={18} />
                <span>Kolaborasi sekolah, orang tua dan masyarakat</span>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ======================================================
          VISI
      ====================================================== */}

      <section className="profil-vision-section">

        <div className="profil-vision-decoration one" />
        <div className="profil-vision-decoration two" />

        <div className="profil-container">

          <div className="profil-vision-card">

            <div className="profil-vision-icon">
              <Target size={30} />
            </div>

            <div>
              <span className="profil-section-kicker light">
                VISI SEKOLAH
              </span>

              <h2>
                Berakhlak Mulia, Berprestasi,Berwawasan Lingkungan
              </h2>

              <p>
                Menjadi sekolah yang mampu memberikan
                pendidikan berkualitas serta membentuk
                peserta didik yang berkarakter, berprestasi,
                peduli terhadap lingkungan dan siap
                menghadapi perkembangan zaman.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ======================================================
          MISI
      ====================================================== */}

      <section className="profil-section profil-mission-section">
        <div className="profil-container">

          <div className="profil-heading-center">

            <span className="profil-section-kicker">
              MISI SEKOLAH
            </span>

            <h2>
              Langkah Kami Menuju
              <span> Pendidikan Berkualitas</span>
            </h2>

            <p>
              Komitmen sekolah diwujudkan melalui berbagai
              langkah nyata dalam kegiatan pendidikan.
            </p>

          </div>

          <div className="profil-mission-grid">

            {missions.map((mission, index) => (
              <article
                className="profil-mission-card"
                key={mission}
              >
                <span className="profil-mission-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="profil-mission-check">
                  <CheckCircle2 size={19} />
                </span>

                <p>{mission}</p>
              </article>
            ))}

          </div>

        </div>
      </section>

      {/* ======================================================
          NILAI SEKOLAH
      ====================================================== */}

      <section className="profil-values-section">

        <div className="profil-container">

          <div className="profil-heading-center">

            <span className="profil-section-kicker">
              NILAI SEKOLAH
            </span>

            <h2>
              Karakter yang Kami
              <span> Tumbuhkan</span>
            </h2>

            <p>
              Pendidikan karakter menjadi bagian penting
              dalam perjalanan setiap peserta didik.
            </p>

          </div>

          <div className="profil-values-grid">

            {schoolValues.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="profil-value-card"
                  key={item.title}
                >

                  <span
                    className={`profil-value-icon ${item.tone}`}
                  >
                    <Icon size={24} />
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.text}</p>

                  <span className="profil-value-line" />

                </article>
              );
            })}

          </div>

        </div>
      </section>

      {/* ======================================================
          IDENTITAS SEKOLAH
      ====================================================== */}

      <section
        id="identitas"
        className="profil-section profil-identity-section"
      >

        <div className="profil-container">

          <div className="profil-identity-header">

            <div>
              <span className="profil-section-kicker">
                IDENTITAS SEKOLAH
              </span>

              <h2>
                Informasi
                <span> Sekolah</span>
              </h2>
            </div>

            <div className="profil-identity-logo">
              <img
                src="/logo.png"
                alt="Logo sekolah"
              />
            </div>

          </div>

          <div className="profil-identity-grid">

            {identity.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="profil-identity-card"
                  key={item.label}
                >
                  <span>
                    <Icon size={20} />
                  </span>

                  <div>
                    <small>{item.label}</small>
                    <strong>{item.value}</strong>
                  </div>
                </article>
              );
            })}

          </div>

        </div>
      </section>

      {/* ======================================================
          PERJALANAN SEKOLAH
      ====================================================== */}

      <section className="profil-history-section">

        <div className="profil-container">

          <div className="profil-heading-center">

            <span className="profil-section-kicker">
              PERJALANAN SEKOLAH
            </span>

            <h2>
              Terus Tumbuh,
              <span> Terus Berkembang</span>
            </h2>

            <p>
              Perjalanan pendidikan adalah proses yang terus
              berkembang bersama seluruh warga sekolah.
            </p>

          </div>

          <div className="profil-history">

            <div className="profil-history-line" />

            <div className="profil-history-item">

              <span className="profil-history-dot">
                <History size={17} />
              </span>

              <div className="profil-history-card">
                <small>PERJALANAN</small>
                <h3>Awal Perjalanan Pendidikan</h3>
                <p>
                  Sekolah hadir sebagai bagian dari upaya
                  memberikan akses pendidikan dasar bagi
                  masyarakat di lingkungan Sudirejo dan
                  sekitarnya.
                </p>
              </div>

            </div>

            <div className="profil-history-item reverse">

              <span className="profil-history-dot">
                <School size={17} />
              </span>

              <div className="profil-history-card">
                <small>PERKEMBANGAN</small>
                <h3>Menjadi Bagian dari Masyarakat</h3>
                <p>
                  Sekolah terus berkembang bersama dukungan
                  guru, peserta didik, orang tua dan
                  masyarakat dalam menciptakan pendidikan
                  yang berkualitas.
                </p>
              </div>

            </div>

            <div className="profil-history-item">

              <span className="profil-history-dot">
                <Sparkles size={17} />
              </span>

              <div className="profil-history-card">
                <small>MASA KINI</small>
                <h3>Menuju Sekolah yang Adaptif</h3>
                <p>
                  Pemanfaatan teknologi, penguatan karakter,
                  literasi dan inovasi menjadi bagian dari
                  pengembangan layanan pendidikan sekolah.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ======================================================
          CTA
      ====================================================== */}

      <section className="profil-cta-section">

        <div className="profil-container">

          <div className="profil-cta">

            <div className="profil-cta-icon">
              <GraduationCap size={30} />
            </div>

            <div className="profil-cta-content">

              <span>
                UPT SPF SD NEGERI 104215 SUDIREJO
              </span>

              <h2>
                Bersama Membangun
                <br />
                Generasi Masa Depan
              </h2>

              <p>
                Mari bersama-sama menciptakan lingkungan
                pendidikan yang positif, aman, dan
                menyenangkan bagi setiap peserta didik.
              </p>

            </div>

            <div className="profil-cta-actions">

              <a
                href="/."
                className="profil-cta-primary"
              >
                Kembali ke Beranda
                <ArrowRight size={17} />
              </a>

              <a
                href="/kontak"
                className="profil-cta-secondary"
              >
                Hubungi Sekolah
                <ChevronRight size={17} />
              </a>

            </div>

          </div>

        </div>
      </section>

      {/* ======================================================
          FOOTER MINI
      ====================================================== */}

      <footer className="profil-footer">

        <div className="profil-container profil-footer-inner">

          <div className="profil-footer-brand">

            <img
              src="/logo.png"
              alt="Logo UPT SPF SD Negeri 104215 Sudirejo"
            />

            <div>
              <strong>
                UPT SPF SD NEGERI 104215 SUDIREJO
              </strong>

              <span>
                Desa Sudirejo, Kec. Namorambe,
                Kab. Deli Serdang
              </span>
            </div>

          </div>

          <div className="profil-footer-links">

            <a href="/.">
              Beranda
            </a>

            <a href="#tentang">
              Tentang
            </a>

            <a href="#identitas">
              Identitas
            </a>

            <a href="/layanan">
              Layanan
            </a>

            <a href="/kontak">
              Kontak
            </a>

          </div>

          <span className="profil-footer-copy">
            © 2026 UPT SPF SD NEGERI 104215 SUDIREJO
          </span>

        </div>

      </footer>

    </main>
  );
}