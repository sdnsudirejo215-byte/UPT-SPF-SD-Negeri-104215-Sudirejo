"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ElementType,
} from "react";

import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  HeartPulse,
  RefreshCw,
  ShieldCheck,
  UserRound,
  Users,
  Utensils,
} from "lucide-react";

import DashboardLayout from "../components/dashboard/DashboardLayout";

/* =========================================================
   TYPES
========================================================= */

type Role = "ADMIN" | "GURU" | "MBG";

interface Student {
  id?: string | number;
  name?: string;
  nama?: string;
  namaSiswa?: string;
  studentName?: string;
  class?: string;
  kelas?: string;
  rombel?: string;
  status?: string;
}

interface Examination {
  id?: string | number;

  studentId?: string | number;
  siswaId?: string | number;
  siswa_id?: string | number;

  studentName?: string;
  siswaName?: string;
  namaSiswa?: string;
  nama_siswa?: string;
  nama?: string;

  date?: string;
  tanggal?: string;
  tanggalPemeriksaan?: string;
  examinationDate?: string;

  status?: string;
  kondisi?: string;
  hasil?: string;
  statusKesehatan?: string;
  kesehatan?: string;
}

interface MenuMBG {
  id?: string | number;

  tanggal?: string;
  date?: string;

  namaMenu?: string;
  menu?: string;
  nama?: string;

  makananPokok?: string;
  lauk?: string;
  sayur?: string;
  buah?: string;

  status?: string;
}

interface RegisteredUser {
  id?: string | number;

  name?: string;
  nama?: string;
  fullName?: string;

  username?: string;
  password?: string;

  role?: Role | string;

  active?: boolean;
  aktif?: boolean;
}

interface DashboardData {
  students: Student[];
  examinations: Examination[];
  mbgMenus: MenuMBG[];
  users: RegisteredUser[];
}

/* =========================================================
   STORAGE KEYS
========================================================= */

const STORAGE_KEYS = {
  students: [
    "students",
    "dataSiswa",
    "siswa",
  ],

  examinations: [
    "studentExaminations",
    "examinations",
    "pemeriksaan",
    "dataPemeriksaan",
  ],

  mbg: [
    "mbgMenus",
    "mbgData",
    "menusMBG",
    "menuMBG",
  ],

  users: [
    "registeredUsers",
    "users",
    "pengguna",
  ],
} as const;

/* =========================================================
   EMPTY DATA
========================================================= */

const EMPTY_DASHBOARD_DATA: DashboardData = {
  students: [],
  examinations: [],
  mbgMenus: [],
  users: [],
};

/* =========================================================
   SAFE JSON PARSER
========================================================= */

function parseArray<T>(
  value: string | null
): T[] {
  if (!value) {
    return [];
  }

  try {
    const parsed: unknown =
      JSON.parse(value);

    if (Array.isArray(parsed)) {
      return parsed as T[];
    }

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
        const item of possibleArrays
      ) {
        if (Array.isArray(item)) {
          return item as T[];
        }
      }
    }
  } catch (error) {
    console.error(
      "Gagal membaca data localStorage:",
      error
    );
  }

  return [];
}

/* =========================================================
   READ STORAGE
========================================================= */

function readStorageArray<T>(
  keys: readonly string[]
): T[] {
  if (
    typeof window === "undefined"
  ) {
    return [];
  }

  for (const key of keys) {
    const value =
      window.localStorage.getItem(key);

    if (value === null) {
      continue;
    }

    const data =
      parseArray<T>(value);

    if (data.length > 0) {
      return data;
    }

    try {
      const parsed: unknown =
        JSON.parse(value);

      if (Array.isArray(parsed)) {
        return parsed as T[];
      }
    } catch {
      // Lanjut ke key berikutnya
    }
  }

  return [];
}

/* =========================================================
   LOAD ALL DASHBOARD DATA
========================================================= */

function createDashboardData(): DashboardData {
  if (
    typeof window === "undefined"
  ) {
    return EMPTY_DASHBOARD_DATA;
  }

  return {
    students:
      readStorageArray<Student>(
        STORAGE_KEYS.students
      ),

    examinations:
      readStorageArray<Examination>(
        STORAGE_KEYS.examinations
      ),

    mbgMenus:
      readStorageArray<MenuMBG>(
        STORAGE_KEYS.mbg
      ),

    users:
      readStorageArray<RegisteredUser>(
        STORAGE_KEYS.users
      ),
  };
}

/* =========================================================
   FORMAT NUMBER
========================================================= */

function formatNumber(
  value: number
): string {
  return new Intl.NumberFormat(
    "id-ID"
  ).format(value);
}

/* =========================================================
   FORMAT DATE
========================================================= */

function formatDate(
  value: string
): string {
  if (!value) {
    return "-";
  }

  const date =
    new Date(value);

  if (
    Number.isNaN(
      date.getTime()
    )
  ) {
    return value;
  }

  return date.toLocaleDateString(
    "id-ID",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }
  );
}

/* =========================================================
   STUDENT ID
========================================================= */

function getStudentId(
  student: Student
): string {
  return String(
    student.id ?? ""
  );
}

/* =========================================================
   STUDENT NAME
========================================================= */

function getStudentName(
  student: Student
): string {
  return (
    student.name ??
    student.nama ??
    student.namaSiswa ??
    student.studentName ??
    "Siswa"
  );
}

/* =========================================================
   EXAMINATION STUDENT ID
========================================================= */

function getExaminationStudentId(
  examination: Examination
): string {
  return String(
    examination.studentId ??
      examination.siswaId ??
      examination.siswa_id ??
      ""
  );
}

/* =========================================================
   EXAMINATION STUDENT NAME
========================================================= */

function getExaminationStudentName(
  examination: Examination
): string {
  return (
    examination.studentName ??
    examination.siswaName ??
    examination.namaSiswa ??
    examination.nama_siswa ??
    examination.nama ??
    ""
  );
}

/* =========================================================
   EXAMINATION DATE
========================================================= */

function getExaminationDate(
  examination: Examination
): string {
  return (
    examination.date ??
    examination.tanggal ??
    examination.tanggalPemeriksaan ??
    examination.examinationDate ??
    ""
  );
}

/* =========================================================
   EXAMINATION STATUS
========================================================= */

function getExaminationStatus(
  examination: Examination
): string {
  const rawStatus =
    examination.status ??
    examination.kondisi ??
    examination.hasil ??
    examination.statusKesehatan ??
    examination.kesehatan ??
    "";

  const status =
    String(rawStatus)
      .trim()
      .toLowerCase();

  if (
    status.includes("tidak sehat") ||
    status.includes("sakit") ||
    status.includes("tindakan")
  ) {
    return "Perlu Tindakan";
  }

  if (
    status.includes("pantau") ||
    status.includes("monitor")
  ) {
    return "Perlu Pantauan";
  }

  if (
    status.includes("sehat") ||
    status.includes("normal") ||
    status.includes("baik")
  ) {
    return "Sehat";
  }

  if (status) {
    return String(rawStatus);
  }

  return "Selesai";
}

/* =========================================================
   MENU MBG
========================================================= */

function getMenuName(
  menu: MenuMBG
): string {
  return (
    menu.namaMenu ??
    menu.menu ??
    menu.nama ??
    menu.makananPokok ??
    "Menu MBG"
  );
}

function getMenuDate(
  menu: MenuMBG
): string {
  return (
    menu.tanggal ??
    menu.date ??
    ""
  );
}

/* =========================================================
   TODAY
========================================================= */

function getToday(): string {
  return new Intl.DateTimeFormat(
    "id-ID",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  ).format(new Date());
}

/* =========================================================
   ADMIN PAGE
========================================================= */

export default function AdminPage() {
  return (
    <DashboardLayout role="ADMIN">
      <AdminDashboard />
    </DashboardLayout>
  );
}

/* =========================================================
   ADMIN DASHBOARD
========================================================= */

function AdminDashboard() {
  /* =======================================================
     DASHBOARD STATE
  ======================================================= */

  const [
    dashboardData,
    setDashboardData,
  ] = useState<DashboardData>(
    EMPTY_DASHBOARD_DATA
  );

  /* =======================================================
     LOAD DASHBOARD DATA

     Tidak ada variable cache di luar component.
     Tidak ada reassignment variable global.
  ======================================================= */

  const loadDashboardData =
    useCallback(() => {
      const data =
        createDashboardData();

      setDashboardData(data);
    }, []);

  /* =======================================================
     INITIAL LOAD

     setTimeout digunakan agar tidak
     melakukan setState secara sinkron
     langsung ketika effect berjalan.
  ======================================================= */

  useEffect(() => {
    const timer =
      window.setTimeout(() => {
        loadDashboardData();
      }, 0);

    return () => {
      window.clearTimeout(
        timer
      );
    };
  }, [loadDashboardData]);

  /* =======================================================
     AUTO REFRESH

     Dashboard membaca localStorage
     setiap 3 detik.
  ======================================================= */

  useEffect(() => {
    const interval =
      window.setInterval(() => {
        loadDashboardData();
      }, 3000);

    return () => {
      window.clearInterval(
        interval
      );
    };
  }, [loadDashboardData]);

  /* =======================================================
     CUSTOM DASHBOARD EVENT

     Halaman Data Siswa,
     Pemeriksaan,
     MBG,
     Pengguna
     dapat memanggil:

     window.dispatchEvent(
       new Event("dashboard-data-updated")
     );
  ======================================================= */

  useEffect(() => {
    const handleDashboardUpdate =
      () => {
        loadDashboardData();
      };

    window.addEventListener(
      "dashboard-data-updated",
      handleDashboardUpdate
    );

    return () => {
      window.removeEventListener(
        "dashboard-data-updated",
        handleDashboardUpdate
      );
    };
  }, [loadDashboardData]);

  /* =======================================================
     DATA
  ======================================================= */

  const {
    students,
    examinations,
    mbgMenus,
    users,
  } = dashboardData;

  /* =======================================================
     LATEST EXAMINATION PER STUDENT
  ======================================================= */

  const latestExaminationMap =
    useMemo(() => {
      const map =
        new Map<
          string,
          Examination
        >();

      for (
        const examination of examinations
      ) {
        const studentId =
          getExaminationStudentId(
            examination
          );

        if (!studentId) {
          continue;
        }

        const existing =
          map.get(studentId);

        if (!existing) {
          map.set(
            studentId,
            examination
          );
          continue;
        }

        const existingDate =
          new Date(
            getExaminationDate(
              existing
            )
          ).getTime();

        const currentDate =
          new Date(
            getExaminationDate(
              examination
            )
          ).getTime();

        if (
          currentDate >=
          existingDate
        ) {
          map.set(
            studentId,
            examination
          );
        }
      }

      return map;
    }, [
      examinations,
    ]);

  /* =======================================================
     STATISTIK SISWA
  ======================================================= */

  const totalStudents =
    students.length;

  const checkedStudents =
    students.filter(
      (student) =>
        latestExaminationMap.has(
          getStudentId(student)
        )
    ).length;

  const uncheckedStudents =
    Math.max(
      totalStudents -
        checkedStudents,
      0
    );

  /* =======================================================
     STATUS KESEHATAN
  ======================================================= */

  const healthyStudents =
    students.filter(
      (student) => {
        const examination =
          latestExaminationMap.get(
            getStudentId(student)
          );

        return (
          examination !==
            undefined &&
          getExaminationStatus(
            examination
          ) === "Sehat"
        );
      }
    ).length;

  const monitoringStudents =
    students.filter(
      (student) => {
        const examination =
          latestExaminationMap.get(
            getStudentId(student)
          );

        return (
          examination !==
            undefined &&
          getExaminationStatus(
            examination
          ) ===
            "Perlu Pantauan"
        );
      }
    ).length;

  const actionStudents =
    students.filter(
      (student) => {
        const examination =
          latestExaminationMap.get(
            getStudentId(student)
          );

        return (
          examination !==
            undefined &&
          getExaminationStatus(
            examination
          ) ===
            "Perlu Tindakan"
        );
      }
    ).length;

  /* =======================================================
     PERCENTAGE
  ======================================================= */

  const examinationPercentage =
    totalStudents > 0
      ? Math.round(
          (checkedStudents /
            totalStudents) *
            100
        )
      : 0;

  const healthyPercentage =
    totalStudents > 0
      ? Math.round(
          (healthyStudents /
            totalStudents) *
            100
        )
      : 0;

  const monitoringPercentage =
    totalStudents > 0
      ? Math.round(
          (monitoringStudents /
            totalStudents) *
            100
        )
      : 0;

  const actionPercentage =
    totalStudents > 0
      ? Math.round(
          (actionStudents /
            totalStudents) *
            100
        )
      : 0;

  /* =======================================================
     USERS
  ======================================================= */

  const totalUsers =
    users.length;

  const adminUsers =
    users.filter(
      (user) =>
        String(
          user.role ?? ""
        ).toUpperCase() ===
        "ADMIN"
    ).length;

  const guruUsers =
    users.filter(
      (user) =>
        String(
          user.role ?? ""
        ).toUpperCase() ===
        "GURU"
    ).length;

  const mbgUsers =
    users.filter(
      (user) =>
        String(
          user.role ?? ""
        ).toUpperCase() ===
        "MBG"
    ).length;

  const activeUsers =
    users.filter(
      (user) =>
        user.active !== false &&
        user.aktif !== false
    ).length;

  /* =======================================================
     MBG
  ======================================================= */

  const totalMBG =
    mbgMenus.length;

  const latestMBGMenus =
    useMemo(() => {
      return [...mbgMenus]
        .sort((a, b) => {
          const dateA =
            new Date(
              getMenuDate(a)
            ).getTime();

          const dateB =
            new Date(
              getMenuDate(b)
            ).getTime();

          return dateB - dateA;
        })
        .slice(0, 5);
    }, [
      mbgMenus,
    ]);

  /* =======================================================
     RECENT EXAMINATIONS
  ======================================================= */

  const recentExaminations =
    useMemo(() => {
      return [...examinations]
        .sort((a, b) => {
          const dateA =
            new Date(
              getExaminationDate(a)
            ).getTime();

          const dateB =
            new Date(
              getExaminationDate(b)
            ).getTime();

          return dateB - dateA;
        })
        .slice(0, 5);
    }, [
      examinations,
    ]);

  /* =======================================================
     MANUAL REFRESH
  ======================================================= */

  const handleRefresh =
    useCallback(() => {
      loadDashboardData();
    }, [
      loadDashboardData,
    ]);

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="w-full space-y-6">

      {/* =================================================
          HEADER
      ================================================= */}

      <section>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <p className="text-sm font-semibold text-[#0f766e]">
              Dashboard Administrator
            </p>

            <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Selamat Datang,
              Administrator 👋
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
              Pantau seluruh data
              kesehatan sekolah
              dalam satu dashboard.
            </p>
          </div>

          <div className="flex items-center gap-3">

            <div className="hidden items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600 shadow-sm sm:flex">

              <CalendarDays
                size={17}
                className="text-[#0f766e]"
              />

              <span>
                {getToday()}
              </span>

            </div>

            <button
              type="button"
              onClick={
                handleRefresh
              }
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                border
                border-gray-200
                bg-white
                text-gray-500
                shadow-sm
                transition
                hover:border-[#0f766e]
                hover:text-[#0f766e]
              "
              title="Refresh data"
              aria-label="Refresh data"
            >
              <RefreshCw
                size={18}
              />
            </button>

          </div>
        </div>
      </section>

      {/* =================================================
          STATISTIK UTAMA
      ================================================= */}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Siswa"
          value={formatNumber(
            totalStudents
          )}
          description="Data dari Data Siswa"
          icon={
            GraduationCap
          }
          iconClass="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          title="Sudah Diperiksa"
          value={formatNumber(
            checkedStudents
          )}
          description={`${examinationPercentage}% dari total siswa`}
          icon={
            ClipboardCheck
          }
          iconClass="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Perlu Pantauan"
          value={formatNumber(
            monitoringStudents
          )}
          description="Berdasarkan pemeriksaan terbaru"
          icon={
            AlertTriangle
          }
          iconClass="bg-amber-50 text-amber-600"
        />

        <StatCard
          title="Pengguna Aktif"
          value={formatNumber(
            activeUsers
          )}
          description={`${guruUsers} Guru · ${mbgUsers} MBG`}
          icon={
            Users
          }
          iconClass="bg-purple-50 text-purple-600"
        />

      </section>

      {/* =================================================
          STATISTIK PEMERIKSAAN
      ================================================= */}

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm xl:col-span-2">

          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5 sm:px-6">

            <div>
              <h2 className="font-bold text-gray-900">
                Statistik Pemeriksaan
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Data langsung dari
                menu Pemeriksaan
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#0f766e]">

              <Activity
                size={19}
              />

            </div>

          </div>

          <div className="p-5 sm:p-6">

            <div className="mb-6">

              <div className="mb-2 flex items-center justify-between">

                <span className="text-sm font-semibold text-gray-700">
                  Progress Pemeriksaan
                </span>

                <span className="text-sm font-bold text-[#0f766e]">
                  {examinationPercentage}%
                </span>

              </div>

              <div className="h-3 overflow-hidden rounded-full bg-gray-100">

                <div
                  className="h-full rounded-full bg-[#0f766e] transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      examinationPercentage,
                      100
                    )}%`,
                  }}
                />

              </div>

              <div className="mt-2 flex justify-between text-xs text-gray-400">

                <span>
                  {formatNumber(
                    checkedStudents
                  )}{" "}
                  diperiksa
                </span>

                <span>
                  {formatNumber(
                    uncheckedStudents
                  )}{" "}
                  belum diperiksa
                </span>

              </div>

            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

              <HealthMiniCard
                title="Sehat"
                value={
                  healthyStudents
                }
                percentage={
                  healthyPercentage
                }
                icon={
                  CheckCircle2
                }
                className="text-emerald-600"
                bgClass="bg-emerald-50"
              />

              <HealthMiniCard
                title="Perlu Pantauan"
                value={
                  monitoringStudents
                }
                percentage={
                  monitoringPercentage
                }
                icon={
                  AlertTriangle
                }
                className="text-amber-600"
                bgClass="bg-amber-50"
              />

              <HealthMiniCard
                title="Perlu Tindakan"
                value={
                  actionStudents
                }
                percentage={
                  actionPercentage
                }
                icon={
                  HeartPulse
                }
                className="text-red-600"
                bgClass="bg-red-50"
              />

            </div>
          </div>
        </div>

        {/* =================================================
            STATUS KESEHATAN
        ================================================= */}

        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

          <div className="border-b border-gray-100 px-5 py-5">

            <div className="flex items-center justify-between">

              <div>
                <h2 className="font-bold text-gray-900">
                  Status Kesehatan
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Pemeriksaan terbaru
                </p>
              </div>

              <HeartPulse
                size={20}
                className="text-[#0f766e]"
              />

            </div>

          </div>

          <div className="space-y-5 p-5">

            <HealthStatus
              label="Sehat"
              value={
                healthyStudents
              }
              percentage={
                healthyPercentage
              }
              icon={
                CheckCircle2
              }
              className="text-emerald-600"
              barClass="bg-emerald-500"
            />

            <HealthStatus
              label="Perlu Pantauan"
              value={
                monitoringStudents
              }
              percentage={
                monitoringPercentage
              }
              icon={
                AlertTriangle
              }
              className="text-amber-600"
              barClass="bg-amber-500"
            />

            <HealthStatus
              label="Perlu Tindakan"
              value={
                actionStudents
              }
              percentage={
                actionPercentage
              }
              icon={
                HeartPulse
              }
              className="text-red-600"
              barClass="bg-red-500"
            />

          </div>

          <div className="border-t border-gray-100 p-5">

            <a
              href="/admin/laporan"
              className="
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-gray-200
                bg-white
                px-4
                py-3
                text-sm
                font-semibold
                text-gray-700
                transition
                hover:border-[#0f766e]
                hover:bg-emerald-50
                hover:text-[#0f766e]
              "
            >
              Buka Laporan

              <ArrowRight
                size={16}
              />

            </a>

          </div>

        </div>

      </section>

      {/* =================================================
          RINGKASAN MODUL
      ================================================= */}

      <section>

        <div className="mb-4">

          <h2 className="text-lg font-bold text-gray-900">
            Ringkasan Modul
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Semua data diambil dari
            modul aplikasi.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

          <ModuleCard
            title="Data Siswa"
            value={
              totalStudents
            }
            label="siswa"
            href="/admin/data-siswa"
            icon={
              GraduationCap
            }
            iconClass="bg-blue-50 text-blue-600"
          />

          <ModuleCard
            title="Pemeriksaan"
            value={
              examinations.length
            }
            label="pemeriksaan"
            href="/admin/pemeriksaan"
            icon={
              ClipboardCheck
            }
            iconClass="bg-emerald-50 text-emerald-600"
          />

          <ModuleCard
            title="Laporan"
            value={
              checkedStudents
            }
            label="rekap pemeriksaan"
            href="/admin/laporan"
            icon={
              FileText
            }
            iconClass="bg-purple-50 text-purple-600"
          />

          <ModuleCard
            title="MBG"
            value={
              totalMBG
            }
            label="menu MBG"
            href="/admin/mbg"
            icon={
              Utensils
            }
            iconClass="bg-orange-50 text-orange-600"
          />

          <ModuleCard
            title="Pengguna"
            value={
              totalUsers
            }
            label="akun"
            href="/admin/pengguna"
            icon={
              Users
            }
            iconClass="bg-cyan-50 text-cyan-600"
          />

        </div>

      </section>

      {/* =================================================
          DATA TERBARU
      ================================================= */}

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* PEMERIKSAAN TERBARU */}

        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5">

            <div>

              <h2 className="font-bold text-gray-900">
                Pemeriksaan Terbaru
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Data terbaru pemeriksaan siswa
              </p>

            </div>

            <a
              href="/admin/pemeriksaan"
              className="text-xs font-semibold text-[#0f766e] hover:underline"
            >
              Lihat semua
            </a>

          </div>

          {recentExaminations.length >
          0 ? (
            <div className="divide-y divide-gray-100">

              {recentExaminations.map(
                (
                  examination,
                  index
                ) => {
                  const status =
                    getExaminationStatus(
                      examination
                    );

                  return (
                    <div
                      key={
                        String(
                          examination.id ??
                            `${getExaminationStudentName(
                              examination
                            )}-${index}`
                        )
                      }
                      className="flex items-center justify-between gap-4 px-5 py-4"
                    >

                      <div className="flex min-w-0 items-center gap-3">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#0f766e]">

                          <HeartPulse
                            size={18}
                          />

                        </div>

                        <div className="min-w-0">

                          <p className="truncate text-sm font-semibold text-gray-900">
                            {getExaminationStudentName(
                              examination
                            ) ||
                              getStudentName(
                                {}
                              )}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            {formatDate(
                              getExaminationDate(
                                examination
                              )
                            )}
                          </p>

                        </div>

                      </div>

                      <span
                        className={`
                          shrink-0
                          rounded-full
                          px-3
                          py-1.5
                          text-xs
                          font-semibold
                          ${
                            status ===
                            "Sehat"
                              ? "bg-emerald-50 text-emerald-700"
                              : status ===
                                "Perlu Pantauan"
                              ? "bg-amber-50 text-amber-700"
                              : "bg-red-50 text-red-700"
                          }
                        `}
                      >
                        {status}
                      </span>

                    </div>
                  );
                }
              )}

            </div>
          ) : (
            <EmptyState
              icon={
                ClipboardCheck
              }
              title="Belum ada pemeriksaan"
              description="Data pemeriksaan akan tampil di sini."
            />
          )}

        </div>

        {/* MBG TERBARU */}

        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5">

            <div>

              <h2 className="font-bold text-gray-900">
                Menu MBG Terbaru
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Data langsung dari modul MBG
              </p>

            </div>

            <a
              href="/admin/mbg"
              className="text-xs font-semibold text-[#0f766e] hover:underline"
            >
              Lihat semua
            </a>

          </div>

          {latestMBGMenus.length >
          0 ? (
            <div className="divide-y divide-gray-100">

              {latestMBGMenus.map(
                (
                  menu,
                  index
                ) => (
                  <div
                    key={
                      String(
                        menu.id ??
                          `${getMenuName(
                            menu
                          )}-${index}`
                      )
                    }
                    className="flex items-center justify-between gap-4 px-5 py-4"
                  >

                    <div className="flex min-w-0 items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">

                        <Utensils
                          size={18}
                        />

                      </div>

                      <div className="min-w-0">

                        <p className="truncate text-sm font-semibold text-gray-900">
                          {getMenuName(
                            menu
                          )}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {formatDate(
                            getMenuDate(
                              menu
                            )
                          )}
                        </p>

                      </div>

                    </div>

                    <span className="shrink-0 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700">
                      MBG
                    </span>

                  </div>
                )
              )}

            </div>
          ) : (
            <EmptyState
              icon={
                Utensils
              }
              title="Belum ada menu MBG"
              description="Data menu MBG akan tampil di sini."
            />
          )}

        </div>

      </section>

      {/* =================================================
          PENGGUNA & STATUS SISTEM
      ================================================= */}

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* PENGGUNA */}

        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5">

            <div>

              <h2 className="font-bold text-gray-900">
                Pengguna Sistem
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Data dari halaman Pengguna
              </p>

            </div>

            <Users
              size={20}
              className="text-[#0f766e]"
            />

          </div>

          <div className="grid grid-cols-3 divide-x divide-gray-100">

            <UserSummary
              icon={
                UserRound
              }
              label="Admin"
              value={
                adminUsers
              }
            />

            <UserSummary
              icon={
                GraduationCap
              }
              label="Guru"
              value={
                guruUsers
              }
            />

            <UserSummary
              icon={
                Utensils
              }
              label="MBG"
              value={
                mbgUsers
              }
            />

          </div>

          <div className="border-t border-gray-100 px-5 py-4">

            <div className="flex items-center justify-between">

              <span className="text-sm text-gray-500">
                Total akun
              </span>

              <span className="font-bold text-gray-900">
                {formatNumber(
                  totalUsers
                )}
              </span>

            </div>

          </div>

        </div>

        {/* STATUS SISTEM */}

        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5">

            <div>

              <h2 className="font-bold text-gray-900">
                Status Sistem
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Ringkasan sumber data dashboard
              </p>

            </div>

            <ShieldCheck
              size={20}
              className="text-[#0f766e]"
            />

          </div>

          <div className="space-y-4 p-5">

            <SystemStatus
              label="Data Siswa"
              value={
                totalStudents
              }
            />

            <SystemStatus
              label="Pemeriksaan"
              value={
                examinations.length
              }
            />

            <SystemStatus
              label="Menu MBG"
              value={
                mbgMenus.length
              }
            />

            <SystemStatus
              label="Pengguna"
              value={
                totalUsers
              }
            />

          </div>

          <div className="border-t border-gray-100 px-5 py-4">

            <div className="flex items-center gap-2 text-xs text-emerald-600">

              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              Data dashboard aktif

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: string;
  description: string;
  icon: ElementType;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">

      <div className="flex items-start justify-between gap-4">

        <div className="min-w-0">

          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <p className="mt-2 text-2xl font-bold tracking-tight text-gray-900">
            {value}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            {description}
          </p>

        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
        >
          <Icon size={21} />
        </div>

      </div>

    </div>
  );
}

/* =========================================================
   HEALTH MINI CARD
========================================================= */

function HealthMiniCard({
  title,
  value,
  percentage,
  icon: Icon,
  className,
  bgClass,
}: {
  title: string;
  value: number;
  percentage: number;
  icon: ElementType;
  className: string;
  bgClass: string;
}) {
  return (
    <div className="rounded-xl border border-gray-100 p-4">

      <div className="flex items-center justify-between">

        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${bgClass}`}
        >
          <Icon
            size={17}
            className={className}
          />
        </div>

        <span className="text-xs font-bold text-gray-500">
          {percentage}%
        </span>

      </div>

      <p className="mt-3 text-sm font-medium text-gray-600">
        {title}
      </p>

      <p className="mt-1 text-xl font-bold text-gray-900">
        {formatNumber(value)}
      </p>

    </div>
  );
}

/* =========================================================
   HEALTH STATUS
========================================================= */

function HealthStatus({
  label,
  value,
  percentage,
  icon: Icon,
  className,
  barClass,
}: {
  label: string;
  value: number;
  percentage: number;
  icon: ElementType;
  className: string;
  barClass: string;
}) {
  return (
    <div>

      <div className="mb-2 flex items-center justify-between">

        <div className="flex items-center gap-2">

          <Icon
            size={16}
            className={className}
          />

          <span className="text-sm font-medium text-gray-700">
            {label}
          </span>

        </div>

        <span className="text-sm font-bold text-gray-900">
          {formatNumber(value)}
        </span>

      </div>

      <div className="h-2 overflow-hidden rounded-full bg-gray-100">

        <div
          className={`h-full rounded-full transition-all duration-500 ${barClass}`}
          style={{
            width: `${Math.min(
              percentage,
              100
            )}%`,
          }}
        />

      </div>

      <p className="mt-1 text-right text-[11px] text-gray-400">
        {percentage}%
      </p>

    </div>
  );
}

/* =========================================================
   MODULE CARD
========================================================= */

function ModuleCard({
  title,
  value,
  label,
  href,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: number;
  label: string;
  href: string;
  icon: ElementType;
  iconClass: string;
}) {
  return (
    <a
      href={href}
      className="
        group
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-5
        shadow-sm
        transition
        hover:-translate-y-0.5
        hover:shadow-md
      "
    >

      <div className="flex items-center justify-between">

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconClass}`}
        >
          <Icon size={21} />
        </div>

        <ArrowRight
          size={17}
          className="
            text-gray-300
            transition
            group-hover:translate-x-1
            group-hover:text-[#0f766e]
          "
        />

      </div>

      <p className="mt-5 text-sm font-bold text-gray-900">
        {title}
      </p>

      <p className="mt-1 text-xl font-bold text-gray-900">
        {formatNumber(value)}
      </p>

      <p className="mt-1 text-xs text-gray-400">
        {label}
      </p>

    </a>
  );
}

/* =========================================================
   USER SUMMARY
========================================================= */

function UserSummary({
  icon: Icon,
  label,
  value,
}: {
  icon: ElementType;
  label: string;
  value: number;
}) {
  return (
    <div className="px-4 py-5 text-center">

      <Icon
        size={20}
        className="mx-auto text-gray-400"
      />

      <p className="mt-2 text-xl font-bold text-gray-900">
        {formatNumber(value)}
      </p>

      <p className="mt-1 text-xs text-gray-500">
        {label}
      </p>

    </div>
  );
}

/* =========================================================
   SYSTEM STATUS
========================================================= */

function SystemStatus({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="flex items-center justify-between">

      <div className="flex items-center gap-3">

        <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />

        <span className="text-sm font-medium text-gray-700">
          {label}
        </span>

      </div>

      <span className="text-xs font-semibold text-emerald-600">
        {formatNumber(value)} data
      </span>

    </div>
  );
}

/* =========================================================
   EMPTY STATE
========================================================= */

function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="px-6 py-12 text-center">

      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gray-50 text-gray-400">

        <Icon size={23} />

      </div>

      <h3 className="mt-4 font-bold text-gray-900">
        {title}
      </h3>

      <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-gray-400">
        {description}
      </p>

    </div>
  );
}