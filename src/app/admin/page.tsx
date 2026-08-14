"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Activity,
  AlertCircle,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileBarChart,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Menu,
  RefreshCw,
  ShieldCheck,
  Soup,
  Users,
  UserRound,
  X,
} from "lucide-react";

/* ============================================================
   TYPE
   ============================================================ */

type ClassNumber = 1 | 2 | 3 | 4 | 5 | 6;

type Student = {
  id?: string | number;
  name?: string;
  nipd?: string;
  nisn?: string;
  nik?: string;
  class?: string;
  gender?: string;
  birthPlace?: string;
  birthDate?: string;
  religion?: string;
  address?: string;
  status?: string;
  notes?: string;
  extraData?: Record<string, unknown>;
  [key: string]: unknown;
};

type DashboardStats = {
  students: number;
  examinations: number;
  reports: number;
  mbg: number;
  users: number;
};

type ClassCounts = Record<ClassNumber, number>;

/* ============================================================
   STORAGE KEYS
   ============================================================ */

const STORAGE_KEYS = {
  students: [
    "students",
    "data-siswa",
    "dataSiswa",
  ],

  examinations: [
    "examinations",
    "examination",
    "pemeriksaan",
    "data-pemeriksaan",
    "dataPemeriksaan",
  ],

  reports: [
    "reports",
    "report",
    "laporan",
    "data-laporan",
    "dataLaporan",
  ],

  mbg: [
    "mbg",
    "data-mbg",
    "dataMBG",
  ],

  users: [
    "users",
    "pengguna",
    "data-pengguna",
    "dataPengguna",
  ],
};

/* ============================================================
   FORMAT
   ============================================================ */

function formatNumber(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}

/* ============================================================
   READ LOCAL STORAGE
   ============================================================ */

function readArrayFromStorage(
  keys: string[],
): unknown[] {
  if (typeof window === "undefined") {
    return [];
  }

  for (const key of keys) {
    try {
      const saved =
        window.localStorage.getItem(key);

      if (!saved) {
        continue;
      }

      const parsed: unknown =
        JSON.parse(saved);

      if (Array.isArray(parsed)) {
        return parsed;
      }

      /*
       * Beberapa halaman mungkin menyimpan
       * data dalam bentuk object:
       *
       * {
       *   data: [...]
       * }
       */

      if (
        parsed &&
        typeof parsed === "object"
      ) {
        const object =
          parsed as Record<
            string,
            unknown
          >;

        const possibleArrays = [
          object.data,
          object.items,
          object.records,
          object.results,
          object.rows,
        ];

        for (
          const possibleArray of possibleArrays
        ) {
          if (
            Array.isArray(
              possibleArray,
            )
          ) {
            return possibleArray;
          }
        }
      }
    } catch {
      continue;
    }
  }

  return [];
}

/* ============================================================
   VALID STUDENTS
   ============================================================ */

function getStudents(): Student[] {
  const data =
    readArrayFromStorage(
      STORAGE_KEYS.students,
    );

  return data.filter(
    (item): item is Student =>
      Boolean(
        item &&
          typeof item === "object",
      ),
  );
}

/* ============================================================
   CLASS DETECTION
   ============================================================ */

function getClassNumber(
  value: unknown,
): ClassNumber | null {
  if (
    value === null ||
    value === undefined
  ) {
    return null;
  }

  const text =
    String(value)
      .trim()
      .toLowerCase();

  if (!text) {
    return null;
  }

  /*
   * Angka biasa:
   * Kelas 1
   * Kelas 2A
   * 3 B
   * VII tidak ditangani di sini
   */

  const digitMatch =
    text.match(
      /(?:^|[^0-9])([1-6])(?:[^0-9]|$)/,
    );

  if (digitMatch) {
    return Number(
      digitMatch[1],
    ) as ClassNumber;
  }

  /*
   * Format seperti:
   * 1A
   * 2B
   * 3C
   */

  const fallbackDigit =
    text.match(/[1-6]/);

  if (fallbackDigit) {
    return Number(
      fallbackDigit[0],
    ) as ClassNumber;
  }

  /*
   * Romawi
   */

  const romanMap: Record<
    string,
    ClassNumber
  > = {
    i: 1,
    ii: 2,
    iii: 3,
    iv: 4,
    v: 5,
    vi: 6,
  };

  const romanMatch =
    text.match(
      /(?:^|[\s_-])(vi|iv|iii|ii|i)(?:[\s_-]|$)/,
    );

  if (romanMatch) {
    return (
      romanMap[
        romanMatch[1]
      ] ?? null
    );
  }

  for (
    const roman of [
      "vi",
      "iv",
      "iii",
      "ii",
      "i",
    ]
  ) {
    if (
      new RegExp(
        `\\b${roman}\\b`,
      ).test(text)
    ) {
      return romanMap[roman];
    }
  }

  return null;
}

/* ============================================================
   EXTRA DATA CLASS
   ============================================================ */

function getClassFromExtraData(
  student: Student,
): ClassNumber | null {
  if (
    !student.extraData ||
    typeof student.extraData !==
      "object"
  ) {
    return null;
  }

  const entries =
    Object.entries(
      student.extraData,
    );

  /*
   * Prioritaskan field yang berkaitan
   * dengan kelas / rombel.
   */

  const priority =
    entries.sort(
      ([keyA], [keyB]) => {
        const a =
          keyA
            .toLowerCase()
            .replace(
              /[\s_-]/g,
              "",
            );

        const b =
          keyB
            .toLowerCase()
            .replace(
              /[\s_-]/g,
              "",
            );

        const score = (
          key: string,
        ) => {
          if (
            key.includes(
              "rombonganbelajar",
            )
          ) {
            return 100;
          }

          if (
            key.includes("rombel")
          ) {
            return 90;
          }

          if (
            key.includes("kelas")
          ) {
            return 80;
          }

          return 0;
        };

        return (
          score(b) -
          score(a)
        );
      },
    );

  for (
    const [, value] of priority
  ) {
    const result =
      getClassNumber(value);

    if (result) {
      return result;
    }
  }

  return null;
}

/* ============================================================
   DETECT STUDENT CLASS
   ============================================================ */

function detectStudentClass(
  student: Student,
): ClassNumber | null {
  const direct =
    getClassNumber(
      student.class,
    );

  if (direct) {
    return direct;
  }

  return getClassFromExtraData(
    student,
  );
}

/* ============================================================
   STATUS NORMALIZER
   ============================================================ */

function normalizeStatus(
  value: unknown,
) {
  return String(
    value ?? "",
  )
    .trim()
    .toLowerCase()
    .replace(
      /\s+/g,
      " ",
    );
}

/* ============================================================
   STUDENT VALIDATION
   ============================================================ */

function isValidStudent(
  student: Student,
) {
  return (
    typeof student.name ===
      "string" &&
    student.name.trim()
      .length > 0
  );
}

/* ============================================================
   STORAGE EVENT
   ============================================================ */

function subscribeStorage(
  callback: () => void,
) {
  if (
    typeof window ===
    "undefined"
  ) {
    return () => {};
  }

  const handleUpdate = () => {
    callback();
  };

  window.addEventListener(
    "storage",
    handleUpdate,
  );

  window.addEventListener(
    "focus",
    handleUpdate,
  );

  window.addEventListener(
    "pageshow",
    handleUpdate,
  );

  document.addEventListener(
    "visibilitychange",
    handleUpdate,
  );

  return () => {
    window.removeEventListener(
      "storage",
      handleUpdate,
    );

    window.removeEventListener(
      "focus",
      handleUpdate,
    );

    window.removeEventListener(
      "pageshow",
      handleUpdate,
    );

    document.removeEventListener(
      "visibilitychange",
      handleUpdate,
    );
  };
}

/* ============================================================
   HOME
   ============================================================ */

export default function AdminDashboard() {
  const [
    mobileOpen,
    setMobileOpen,
  ] = useState(false);

  const [
    refreshKey,
    setRefreshKey,
  ] = useState(0);

  const [
    lastUpdated,
    setLastUpdated,
  ] = useState("");

  /* ==========================================================
     LOAD ALL DATA
     ========================================================== */

  const loadData =
    useCallback(() => {
      setRefreshKey(
        (value) => value + 1,
      );

      setLastUpdated(
        new Date().toLocaleTimeString(
          "id-ID",
          {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          },
        ),
      );
    }, []);

  useEffect(() => {
    return subscribeStorage(
      loadData,
    );
  }, [loadData]);

  /* ==========================================================
     DATA SISWA
     ========================================================== */

  const students =
    useMemo(() => {
      void refreshKey;

      return getStudents().filter(
        isValidStudent,
      );
    }, [refreshKey]);

  /* ==========================================================
     DATA PEMERIKSAAN
     ========================================================== */

  const examinations =
    useMemo(() => {
      void refreshKey;

      return readArrayFromStorage(
        STORAGE_KEYS.examinations,
      );
    }, [refreshKey]);

  /* ==========================================================
     DATA LAPORAN
     ========================================================== */

  const reports =
    useMemo(() => {
      void refreshKey;

      return readArrayFromStorage(
        STORAGE_KEYS.reports,
      );
    }, [refreshKey]);

  /* ==========================================================
     DATA MBG
     ========================================================== */

  const mbg =
    useMemo(() => {
      void refreshKey;

      return readArrayFromStorage(
        STORAGE_KEYS.mbg,
      );
    }, [refreshKey]);

  /* ==========================================================
     DATA PENGGUNA
     ========================================================== */

  const users =
    useMemo(() => {
      void refreshKey;

      return readArrayFromStorage(
        STORAGE_KEYS.users,
      );
    }, [refreshKey]);

  /* ==========================================================
     DASHBOARD STATS
     ========================================================== */

  const stats: DashboardStats =
    useMemo(
      () => ({
        students:
          students.length,

        examinations:
          examinations.length,

        reports:
          reports.length,

        mbg:
          mbg.length,

        users:
          users.length,
      }),
      [
        students,
        examinations,
        reports,
        mbg,
        users,
      ],
    );

  /* ==========================================================
     STATUS PEMERIKSAAN SISWA
     ========================================================== */

  const examinationStats =
    useMemo(() => {
      let checked = 0;
      let unchecked = 0;
      let healthy = 0;
      let monitoring = 0;
      let action = 0;

      students.forEach(
        (student) => {
          const status =
            normalizeStatus(
              student.status,
            );

          if (
            !status ||
            status ===
              "belum diperiksa"
          ) {
            unchecked++;
            return;
          }

          checked++;

          if (
            status === "sehat"
          ) {
            healthy++;
          } else if (
            status.includes(
              "pantauan",
            )
          ) {
            monitoring++;
          } else if (
            status.includes(
              "tindakan",
            )
          ) {
            action++;
          }
        },
      );

      return {
        checked,
        unchecked,
        healthy,
        monitoring,
        action,
      };
    }, [students]);

  /* ==========================================================
     CLASS COUNTS
     ========================================================== */

  const classCounts =
    useMemo<ClassCounts>(() => {
      const counts: ClassCounts =
        {
          1: 0,
          2: 0,
          3: 0,
          4: 0,
          5: 0,
          6: 0,
        };

      students.forEach(
        (student) => {
          const classNumber =
            detectStudentClass(
              student,
            );

          if (classNumber) {
            counts[
              classNumber
            ]++;
          }
        },
      );

      return counts;
    }, [students]);

  /* ==========================================================
     GENDER
     ========================================================== */

  const genderStats =
    useMemo(() => {
      let male = 0;
      let female = 0;

      students.forEach(
        (student) => {
          const gender =
            normalizeStatus(
              student.gender,
            );

          if (
            [
              "l",
              "lk",
              "laki-laki",
              "laki laki",
              "male",
            ].includes(gender)
          ) {
            male++;
          }

          if (
            [
              "p",
              "pr",
              "perempuan",
              "female",
            ].includes(gender)
          ) {
            female++;
          }
        },
      );

      return {
        male,
        female,
      };
    }, [students]);

  /* ==========================================================
     ACTIVE CLASS
     ========================================================== */

  const activeClasses =
    Object.values(
      classCounts,
    ).filter(
      (value) => value > 0,
    ).length;

  /* ==========================================================
     PERCENTAGES
     ========================================================== */

  const checkedPercentage =
    stats.students > 0
      ? Math.round(
          (examinationStats.checked /
            stats.students) *
            100,
        )
      : 0;

  const uncheckedPercentage =
    stats.students > 0
      ? Math.round(
          (examinationStats.unchecked /
            stats.students) *
            100,
        )
      : 0;

  /* ==========================================================
     MENU
     ========================================================== */

  const menu = [
    {
      href: "/admin",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      href: "/admin/data-siswa",
      label: "Data Siswa",
      icon: GraduationCap,
      count: stats.students,
    },
    {
      href: "/admin/pemeriksaan",
      label: "Pemeriksaan",
      icon: ClipboardCheck,
      count: stats.examinations,
    },
    {
      href: "/admin/laporan",
      label: "Laporan",
      icon: FileBarChart,
      count: stats.reports,
    },
    {
      href: "/admin/mbg",
      label: "MBG",
      icon: Soup,
      count: stats.mbg,
    },
    {
      href: "/admin/pengguna",
      label: "Pengguna",
      icon: Users,
      count: stats.users,
    },
  ];

  /* ==========================================================
     RENDER
     ========================================================== */

  return (
    <div className="admin-dashboard">
      {/* ======================================================
          SIDEBAR
      ====================================================== */}

      <aside
        className={
          mobileOpen
            ? "admin-sidebar admin-sidebar-open"
            : "admin-sidebar"
        }
      >
        <div className="admin-brand">
          <img
            src="/logo.png"
            alt="Logo sekolah"
          />

          <div>
            <strong>
              SD NEGERI
            </strong>

            <span>
              104215 SUDIREJO
            </span>
          </div>

          <button
            type="button"
            className="admin-mobile-close"
            onClick={() =>
              setMobileOpen(false)
            }
          >
            <X size={20} />
          </button>
        </div>

        <div className="admin-sidebar-title">
          ADMINISTRATOR
        </div>

        <nav className="admin-sidebar-nav">
          {menu.map((item) => {
            const Icon =
              item.icon;

            return (
              <a
                key={item.href}
                href={item.href}
                className={
                  item.href ===
                  "/admin"
                    ? "admin-nav-item active"
                    : "admin-nav-item"
                }
                onClick={() =>
                  setMobileOpen(
                    false,
                  )
                }
              >
                <span className="admin-nav-icon">
                  <Icon size={19} />
                </span>

                <span className="admin-nav-label">
                  {item.label}
                </span>

                {typeof item.count ===
                  "number" && (
                  <span className="admin-nav-count">
                    {formatNumber(
                      item.count,
                    )}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        <div className="admin-sidebar-footer">
          <ShieldCheck
            size={18}
          />

          <span>
            Sistem Administrasi
            Sekolah
          </span>
        </div>
      </aside>

      {/* ======================================================
          MAIN
      ====================================================== */}

      <div className="admin-main">
        {/* HEADER */}

        <header className="admin-header">
          <div className="admin-header-left">
            <button
              type="button"
              className="admin-menu-button"
              onClick={() =>
                setMobileOpen(
                  (value) => !value,
                )
              }
              aria-label="Menu"
            >
              <Menu size={22} />
            </button>

            <div>
              <span>
                ADMINISTRATOR
              </span>

              <h1>
                Dashboard
              </h1>
            </div>
          </div>

          <div className="admin-header-right">
            <button
              type="button"
              className="admin-refresh-button"
              onClick={loadData}
              title="Muat ulang data"
            >
              <RefreshCw
                size={17}
              />

              <span>
                Refresh
              </span>
            </button>

            <div className="admin-user">
              <span className="admin-user-avatar">
                <UserRound
                  size={18}
                />
              </span>

              <div>
                <strong>
                  Administrator
                </strong>

                <small>
                  Pengelola Sekolah
                </small>
              </div>
            </div>
          </div>
        </header>

        {/* CONTENT */}

        <main className="admin-content">
          {/* WELCOME */}

          <section className="admin-welcome">
            <div>
              <span className="admin-kicker">
                SISTEM INFORMASI SEKOLAH
              </span>

              <h2>
                Selamat Datang di
                Dashboard Admin
              </h2>

              <p>
                Pantau seluruh data
                administrasi sekolah
                dari satu dashboard.
              </p>
            </div>

            <div className="admin-welcome-icon">
              <BarChart3
                size={46}
              />
            </div>
          </section>

          {/* ==================================================
              MAIN STATISTICS
          ================================================== */}

          <section className="admin-stat-grid">
            {/* SISWA */}

            <a
              href="/admin/data-siswa"
              className="admin-stat-card blue"
            >
              <div className="admin-stat-top">
                <span>
                  DATA SISWA
                </span>

                <GraduationCap
                  size={23}
                />
              </div>

              <strong>
                {formatNumber(
                  stats.students,
                )}
              </strong>

              <small>
                Total siswa terdaftar
              </small>
            </a>

            {/* PEMERIKSAAN */}

            <a
              href="/admin/pemeriksaan"
              className="admin-stat-card green"
            >
              <div className="admin-stat-top">
                <span>
                  PEMERIKSAAN
                </span>

                <ClipboardCheck
                  size={23}
                />
              </div>

              <strong>
                {formatNumber(
                  stats.examinations,
                )}
              </strong>

              <small>
                Data pemeriksaan
              </small>
            </a>

            {/* LAPORAN */}

            <a
              href="/admin/laporan"
              className="admin-stat-card purple"
            >
              <div className="admin-stat-top">
                <span>
                  LAPORAN
                </span>

                <FileBarChart
                  size={23}
                />
              </div>

              <strong>
                {formatNumber(
                  stats.reports,
                )}
              </strong>

              <small>
                Laporan tersimpan
              </small>
            </a>

            {/* MBG */}

            <a
              href="/admin/mbg"
              className="admin-stat-card orange"
            >
              <div className="admin-stat-top">
                <span>
                  MBG
                </span>

                <Soup
                  size={23}
                />
              </div>

              <strong>
                {formatNumber(
                  stats.mbg,
                )}
              </strong>

              <small>
                Data MBG
              </small>
            </a>

            {/* PENGGUNA */}

            <a
              href="/admin/pengguna"
              className="admin-stat-card cyan"
            >
              <div className="admin-stat-top">
                <span>
                  PENGGUNA
                </span>

                <Users
                  size={23}
                />
              </div>

              <strong>
                {formatNumber(
                  stats.users,
                )}
              </strong>

              <small>
                Pengguna sistem
              </small>
            </a>
          </section>

          {/* ==================================================
              TWO COLUMNS
          ================================================== */}

          <section className="admin-dashboard-grid">
            {/* PEMERIKSAAN */}

            <article className="admin-panel">
              <div className="admin-panel-heading">
                <div>
                  <span>
                    STATUS PEMERIKSAAN
                  </span>

                  <h3>
                    Pemeriksaan Siswa
                  </h3>
                </div>

                <ClipboardCheck
                  size={22}
                />
              </div>

              <div className="admin-progress-item">
                <div>
                  <span>
                    Sudah Diperiksa
                  </span>

                  <strong>
                    {formatNumber(
                      examinationStats.checked,
                    )}
                  </strong>
                </div>

                <div className="admin-progress">
                  <i
                    style={{
                      width: `${checkedPercentage}%`,
                    }}
                  />
                </div>

                <small>
                  {checkedPercentage}%
                  dari seluruh siswa
                </small>
              </div>

              <div className="admin-progress-item">
                <div>
                  <span>
                    Belum Diperiksa
                  </span>

                  <strong>
                    {formatNumber(
                      examinationStats.unchecked,
                    )}
                  </strong>
                </div>

                <div className="admin-progress warning">
                  <i
                    style={{
                      width: `${uncheckedPercentage}%`,
                    }}
                  />
                </div>

                <small>
                  {uncheckedPercentage}%
                  dari seluruh siswa
                </small>
              </div>

              <div className="admin-mini-stats">
                <div>
                  <CheckCircle2
                    size={17}
                  />

                  <span>
                    Sehat
                  </span>

                  <strong>
                    {
                      examinationStats.healthy
                    }
                  </strong>
                </div>

                <div>
                  <Activity
                    size={17}
                  />

                  <span>
                    Pantauan
                  </span>

                  <strong>
                    {
                      examinationStats.monitoring
                    }
                  </strong>
                </div>

                <div>
                  <AlertCircle
                    size={17}
                  />

                  <span>
                    Tindakan
                  </span>

                  <strong>
                    {
                      examinationStats.action
                    }
                  </strong>
                </div>
              </div>
            </article>

            {/* KOMPOSISI SISWA */}

            <article className="admin-panel">
              <div className="admin-panel-heading">
                <div>
                  <span>
                    KOMPOSISI SISWA
                  </span>

                  <h3>
                    Jenis Kelamin
                  </h3>
                </div>

                <Users
                  size={22}
                />
              </div>

              <div className="admin-gender-cards">
                <div className="admin-gender-card male">
                  <span>
                    Laki-laki
                  </span>

                  <strong>
                    {formatNumber(
                      genderStats.male,
                    )}
                  </strong>

                  <small>
                    siswa
                  </small>
                </div>

                <div className="admin-gender-card female">
                  <span>
                    Perempuan
                  </span>

                  <strong>
                    {formatNumber(
                      genderStats.female,
                    )}
                  </strong>

                  <small>
                    siswa
                  </small>
                </div>
              </div>

              <div className="admin-summary-line">
                <span>
                  Total siswa
                </span>

                <strong>
                  {formatNumber(
                    stats.students,
                  )}
                </strong>
              </div>

              <div className="admin-summary-line">
                <span>
                  Kelas aktif
                </span>

                <strong>
                  {activeClasses}
                </strong>
              </div>
            </article>
          </section>

          {/* ==================================================
              KELAS
          ================================================== */}

          <section className="admin-panel">
            <div className="admin-panel-heading">
              <div>
                <span>
                  DISTRIBUSI SISWA
                </span>

                <h3>
                  Jumlah Siswa per Kelas
                </h3>
              </div>

              <BookOpen size={22} />
            </div>

            <div className="admin-class-grid">
              {(
                [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6,
                ] as ClassNumber[]
              ).map(
                (classNumber) => (
                  <a
                    key={classNumber}
                    href="/admin/data-siswa"
                    className="admin-class-card"
                  >
                    <span>
                      KELAS
                    </span>

                    <strong>
                      {classNumber}
                    </strong>

                    <small>
                      {formatNumber(
                        classCounts[
                          classNumber
                        ],
                      )}{" "}
                      siswa
                    </small>
                  </a>
                ),
              )}
            </div>
          </section>

          {/* ==================================================
              MODUL SISTEM
          ================================================== */}

          <section>
            <div className="admin-section-title">
              <div>
                <span>
                  PUSAT DATA
                </span>

                <h3>
                  Modul Administrasi
                </h3>
              </div>

              <small>
                Semua data terhubung
                ke dashboard
              </small>
            </div>

            <div className="admin-module-grid">
              <a
                href="/admin/data-siswa"
                className="admin-module-card"
              >
                <span className="blue">
                  <GraduationCap
                    size={24}
                  />
                </span>

                <div>
                  <strong>
                    Data Siswa
                  </strong>

                  <small>
                    {formatNumber(
                      stats.students,
                    )}{" "}
                    data
                  </small>
                </div>

                <Activity
                  size={17}
                />
              </a>

              <a
                href="/admin/pemeriksaan"
                className="admin-module-card"
              >
                <span className="green">
                  <ClipboardCheck
                    size={24}
                  />
                </span>

                <div>
                  <strong>
                    Pemeriksaan
                  </strong>

                  <small>
                    {formatNumber(
                      stats.examinations,
                    )}{" "}
                    data
                  </small>
                </div>

                <Activity
                  size={17}
                />
              </a>

              <a
                href="/admin/laporan"
                className="admin-module-card"
              >
                <span className="purple">
                  <FileText
                    size={24}
                  />
                </span>

                <div>
                  <strong>
                    Laporan
                  </strong>

                  <small>
                    {formatNumber(
                      stats.reports,
                    )}{" "}
                    data
                  </small>
                </div>

                <Activity
                  size={17}
                />
              </a>

              <a
                href="/admin/mbg"
                className="admin-module-card"
              >
                <span className="orange">
                  <Soup size={24} />
                </span>

                <div>
                  <strong>
                    MBG
                  </strong>

                  <small>
                    {formatNumber(
                      stats.mbg,
                    )}{" "}
                    data
                  </small>
                </div>

                <Activity
                  size={17}
                />
              </a>

              <a
                href="/admin/pengguna"
                className="admin-module-card"
              >
                <span className="cyan">
                  <Users size={24} />
                </span>

                <div>
                  <strong>
                    Pengguna
                  </strong>

                  <small>
                    {formatNumber(
                      stats.users,
                    )}{" "}
                    pengguna
                  </small>
                </div>

                <Activity
                  size={17}
                />
              </a>
            </div>
          </section>

          {/* ==================================================
              SYSTEM INFO
          ================================================== */}

          <section className="admin-system-info">
            <div>
              <ShieldCheck
                size={21}
              />

              <div>
                <strong>
                  Sistem Dashboard
                  Aktif
                </strong>

                <span>
                  Data diperbarui
                  otomatis saat
                  penyimpanan berubah.
                </span>
              </div>
            </div>

            <div>
              <span>
                Pembaruan terakhir
              </span>

              <strong>
                {lastUpdated ||
                  "Menunggu data"}
              </strong>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}