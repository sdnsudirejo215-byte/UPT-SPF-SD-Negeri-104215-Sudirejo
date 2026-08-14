"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Camera,
  ChevronRight,
  Image as ImageIcon,
  Maximize2,
  Search,
  Sparkles,
  X,
} from "lucide-react";

/* ============================================================
   DATA GALERI
   ============================================================ */

type GalleryItem = {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  featured?: boolean;
};

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Gedung Sekolah",
    category: "Sekolah",
    description:
      "Tampilan lingkungan dan gedung UPT SPF SD Negeri 104215 Sudirejo.",
    image: "/sekolah.png",
    featured: true,
  },
  {
    id: 2,
    title: "Kegiatan Peserta Didik",
    category: "Kegiatan",
    description:
      "Dokumentasi kegiatan peserta didik di lingkungan sekolah.",
    image: "/school-building.jpg",
  },
  {
    id: 3,
    title: "Lingkungan Sekolah",
    category: "Sekolah",
    description:
      "Suasana lingkungan sekolah yang nyaman dan mendukung kegiatan belajar.",
    image: "/school-building.jpg",
  },
  {
    id: 4,
    title: "Kegiatan Pembelajaran",
    category: "Pembelajaran",
    description:
      "Aktivitas pembelajaran peserta didik bersama guru.",
    image: "/school-building.jpg",
  },
  {
    id: 5,
    title: "Kegiatan Literasi",
    category: "Pembelajaran",
    description:
      "Kegiatan literasi sebagai bagian dari budaya belajar di sekolah.",
    image: "/school-building.jpg",
  },
  {
    id: 6,
    title: "Kegiatan Ekstrakurikuler",
    category: "Ekstrakurikuler",
    description:
      "Kegiatan pengembangan minat dan bakat peserta didik.",
    image: "/school-building.jpg",
  },
  {
    id: 7,
    title: "Upacara Bendera",
    category: "Kegiatan",
    description:
      "Pelaksanaan upacara bendera di lingkungan sekolah.",
    image: "/school-building.jpg",
  },
  {
    id: 8,
    title: "Kegiatan Sekolah",
    category: "Kegiatan",
    description:
      "Berbagai kegiatan sekolah bersama warga sekolah.",
    image: "/school-building.jpg",
  },
  {
    id: 9,
    title: "Aktivitas Peserta Didik",
    category: "Kegiatan",
    description:
      "Aktivitas peserta didik dalam berbagai kegiatan sekolah.",
    image: "/school-building.jpg",
  },
];

/* ============================================================
   KATEGORI
   ============================================================ */

const categories = [
  "Semua",
  "Sekolah",
  "Kegiatan",
  "Pembelajaran",
  "Ekstrakurikuler",
];

/* ============================================================
   PAGE
   ============================================================ */

export default function GaleriPage() {
  const [activeCategory, setActiveCategory] =
    useState("Semua");

  const [search, setSearch] = useState("");

  const [selectedImage, setSelectedImage] =
    useState<GalleryItem | null>(null);

  /* ==========================================================
     FILTER
     ========================================================== */

  const filteredGallery = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return galleryItems.filter((item) => {
      const matchCategory =
        activeCategory === "Semua" ||
        item.category === activeCategory;

      const matchSearch =
        !keyword ||
        item.title.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword);

      return matchCategory && matchSearch;
    });
  }, [activeCategory, search]);

  /* ==========================================================
     FEATURED IMAGE
     ========================================================== */

  const featuredImage =
    galleryItems.find((item) => item.featured) ||
    galleryItems[0];

  const otherImages = filteredGallery.filter(
    (item) => item.id !== featuredImage.id,
  );

  return (
    <main className="gallery-page">

      {/* ======================================================
          HERO
      ====================================================== */}

      <section className="gallery-hero">
        <div className="gallery-hero-background" />

        <div className="gallery-hero-overlay" />

        <div className="public-container gallery-hero-content">

          <div className="gallery-hero-copy">

            <span className="gallery-eyebrow">
              <Camera size={16} />
              DOKUMENTASI SEKOLAH
            </span>

            <h1>
              Galeri
              <br />
              <span>Kegiatan Sekolah</span>
            </h1>

            <p>
              Jelajahi berbagai dokumentasi kegiatan,
              pembelajaran, lingkungan, dan aktivitas
              peserta didik UPT SPF SD Negeri 104215
              Sudirejo.
            </p>

            <div className="gallery-hero-actions">

              <a
                href="#koleksi-galeri"
                className="gallery-primary-button"
              >
                Lihat Galeri
                <ArrowRight size={17} />
              </a>

              <a
                href="/."
                className="gallery-secondary-button"
              >
                Kembali ke Beranda
                <ChevronRight size={16} />
              </a>

            </div>

          </div>

          <div className="gallery-hero-card">

            <div className="gallery-hero-card-image">
              <img
                src={featuredImage.image}
                alt={featuredImage.title}
              />

              <div className="gallery-image-overlay" />

              <button
                type="button"
                className="gallery-expand-button"
                onClick={() =>
                  setSelectedImage(featuredImage)
                }
                aria-label="Perbesar gambar"
              >
                <Maximize2 size={18} />
              </button>
            </div>

            <div className="gallery-hero-card-info">

              <div>
                <span>
                  FOTO UTAMA
                </span>

                <h3>
                  {featuredImage.title}
                </h3>
              </div>

              <div className="gallery-camera-circle">
                <Camera size={19} />
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ======================================================
          INTRO
      ====================================================== */}

      <section className="gallery-intro-section">

        <div className="public-container">

          <div className="gallery-intro">

            <div className="gallery-intro-icon">
              <Sparkles size={23} />
            </div>

            <div>
              <span>
                MOMEN & CERITA SEKOLAH
              </span>

              <h2>
                Setiap kegiatan adalah
                <strong> cerita yang berharga</strong>
              </h2>

              <p>
                Dokumentasi kegiatan sekolah menjadi
                bagian penting dalam mengabadikan
                perjalanan pendidikan dan berbagai
                aktivitas warga sekolah.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* ======================================================
          GALLERY CONTENT
      ====================================================== */}

      <section
        id="koleksi-galeri"
        className="gallery-content-section"
      >

        <div className="public-container">

          {/* HEADING */}

          <div className="gallery-section-heading">

            <div>

              <span className="gallery-section-kicker">
                KOLEKSI GALERI
              </span>

              <h2>
                Dokumentasi
                <span> Terbaru</span>
              </h2>

              <p>
                Lihat berbagai dokumentasi kegiatan
                UPT SPF SD Negeri 104215 Sudirejo.
              </p>

            </div>

            <div className="gallery-total">

              <ImageIcon size={17} />

              <span>
                {filteredGallery.length}
              </span>

              <small>
                Foto
              </small>

            </div>

          </div>

          {/* TOOLBAR */}

          <div className="gallery-toolbar">

            <div className="gallery-categories">

              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={
                    activeCategory === category
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setActiveCategory(category)
                  }
                >
                  {category}
                </button>
              ))}

            </div>

            <label className="gallery-search">

              <Search size={17} />

              <input
                type="text"
                placeholder="Cari foto..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />

            </label>

          </div>

          {/* FEATURED */}

          {activeCategory === "Semua" &&
            !search && (
              <div className="gallery-featured-layout">

                <button
                  type="button"
                  className="gallery-featured-card"
                  onClick={() =>
                    setSelectedImage(featuredImage)
                  }
                >

                  <img
                    src={featuredImage.image}
                    alt={featuredImage.title}
                  />

                  <div className="gallery-card-gradient" />

                  <div className="gallery-featured-label">
                    <Camera size={14} />
                    Pilihan Utama
                  </div>

                  <div className="gallery-featured-info">

                    <span>
                      {featuredImage.category}
                    </span>

                    <h3>
                      {featuredImage.title}
                    </h3>

                    <p>
                      {featuredImage.description}
                    </p>

                    <strong>
                      Lihat Foto
                      <ArrowRight size={15} />
                    </strong>

                  </div>

                  <span className="gallery-card-expand">
                    <Maximize2 size={17} />
                  </span>

                </button>

                <div className="gallery-featured-side">

                  {galleryItems
                    .filter(
                      (item) =>
                        item.id !== featuredImage.id,
                    )
                    .slice(0, 4)
                    .map((item) => (
                      <button
                        type="button"
                        className="gallery-small-card"
                        key={item.id}
                        onClick={() =>
                          setSelectedImage(item)
                        }
                      >

                        <img
                          src={item.image}
                          alt={item.title}
                        />

                        <div className="gallery-card-gradient" />

                        <div className="gallery-small-info">

                          <span>
                            {item.category}
                          </span>

                          <strong>
                            {item.title}
                          </strong>

                        </div>

                        <span className="gallery-card-expand">
                          <Maximize2 size={15} />
                        </span>

                      </button>
                    ))}

                </div>

              </div>
            )}

          {/* GRID */}

          <div className="gallery-grid">

            {otherImages.map((item, index) => (
              <button
                type="button"
                className={`gallery-grid-card gallery-grid-card-${(index % 5) + 1}`}
                key={item.id}
                onClick={() =>
                  setSelectedImage(item)
                }
              >

                <div className="gallery-grid-image">

                  <img
                    src={item.image}
                    alt={item.title}
                  />

                  <div className="gallery-card-gradient" />

                  <span className="gallery-card-expand">
                    <Maximize2 size={16} />
                  </span>

                </div>

                <div className="gallery-grid-info">

                  <span>
                    {item.category}
                  </span>

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.description}
                  </p>

                </div>

              </button>
            ))}

          </div>

          {/* EMPTY */}

          {filteredGallery.length === 0 && (
            <div className="gallery-empty">

              <div>
                <Search size={30} />
              </div>

              <h3>
                Foto tidak ditemukan
              </h3>

              <p>
                Coba gunakan kata kunci atau
                kategori lainnya.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("Semua");
                }}
              >
                Reset Pencarian
              </button>

            </div>
          )}

        </div>

      </section>

      {/* ======================================================
          BOTTOM CTA
      ====================================================== */}

      <section className="gallery-cta-section">

        <div className="public-container">

          <div className="gallery-cta">

            <div className="gallery-cta-icon">
              <Camera size={27} />
            </div>

            <div>

              <span>
                GALERI SEKOLAH
              </span>

              <h2>
                Bersama mengabadikan
                <br />
                <strong>momen terbaik sekolah</strong>
              </h2>

              <p>
                Dokumentasi menjadi bagian dari
                perjalanan dan kenangan pendidikan
                di sekolah kita.
              </p>

            </div>

            <a
              href="/."
              className="gallery-cta-button"
            >
              Beranda
              <ArrowRight size={16} />
            </a>

          </div>

        </div>

      </section>

      {/* ======================================================
          LIGHTBOX
      ====================================================== */}

      {selectedImage && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto"
          onClick={() =>
            setSelectedImage(null)
          }
        >

          <button
            type="button"
            className="gallery-lightbox-close"
            onClick={() =>
              setSelectedImage(null)
            }
            aria-label="Tutup"
          >
            <X size={25} />
          </button>

          <div
            className="gallery-lightbox-content"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="gallery-lightbox-image">

              <img
                src={selectedImage.image}
                alt={selectedImage.title}
              />

            </div>

            <div className="gallery-lightbox-info">

              <span>
                {selectedImage.category}
              </span>

              <h2>
                {selectedImage.title}
              </h2>

              <p>
                {selectedImage.description}
              </p>

            </div>

          </div>

        </div>
      )}

    </main>
  );
}