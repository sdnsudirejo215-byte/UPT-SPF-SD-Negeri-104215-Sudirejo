"use client";

import { useEffect, useMemo, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";

/* =========================================================
   TYPES
========================================================= */

type ReportType =
  | "ringkasan"
  | "pemeriksaan"
  | "mbg"
  | "siswa";

type Student = {
  id?: string | number;
  nama?: string;
  namaSiswa?: string;
  name?: string;

  nisn?: string;
  NISN?: string;

  nik?: string;
  NIK?: string;

  kelas?: string;
  class?: string;

  jenisKelamin?: string;
  jenis_kelamin?: string;
  jk?: string;

  tempatLahir?: string;
  tanggalLahir?: string;

  namaAyah?: string;
  namaIbu?: string;
};

type Examination = {
  id?: string | number;

  studentId?: string | number;
  student_id?: string | number;
  siswaId?: string | number;
  siswa_id?: string | number;

  namaSiswa?: string;
  nama?: string;
  studentName?: string;

  tanggal?: string;
  date?: string;
  examinationDate?: string;

  beratBadan?: string | number;
  berat_badan?: string | number;
  weight?: string | number;

  tinggiBadan?: string | number;
  tinggi_badan?: string | number;
  height?: string | number;

  imt?: string | number;
  bmi?: string | number;

  tekananDarah?: string;
  tekanan_darah?: string;

  suhu?: string | number;

  status?: string;
  kondisi?: string;
  hasil?: string;
  catatan?: string;

  keluhan?: string;
  rekomendasi?: string;

  pemeriksa?: string;
  guru?: string;
};

type MenuMBG = {
  id?: string;

  tanggal?: string;
  date?: string;

  namaMenu?: string;
  menu?: string;

  makananPokok?: string;
  protein?: string;
  sayur?: string;
  buah?: string;
  minuman?: string;

  nasi?: string;
  lauk?: string;

  catatan?: string;

  status?: "Tersedia" | "Selesai" | string;

  createdAt?: string;
  updatedAt?: string;
};

/* =========================================================
   HELPERS
========================================================= */

const getStudentName = (student: Student) => {
  return (
    student.namaSiswa ||
    student.nama ||
    student.name ||
    "Tanpa Nama"
  );
};

const getStudentNISN = (student: Student) => {
  return student.nisn || student.NISN || "-";
};

const getStudentNIK = (student: Student) => {
  return student.nik || student.NIK || "-";
};

const getStudentClass = (student: Student) => {
  return student.kelas || student.class || "-";
};

const getStudentGender = (student: Student) => {
  return (
    student.jenisKelamin ||
    student.jenis_kelamin ||
    student.jk ||
    "-"
  );
};

const getExaminationStudentId = (
  examination: Examination
) => {
  return (
    examination.studentId ??
    examination.student_id ??
    examination.siswaId ??
    examination.siswa_id ??
    ""
  );
};

const getExaminationStudentName = (
  examination: Examination
) => {
  return (
    examination.namaSiswa ||
    examination.nama ||
    examination.studentName ||
    ""
  );
};

const getExaminationDate = (
  examination: Examination
) => {
  return (
    examination.tanggal ||
    examination.date ||
    examination.examinationDate ||
    ""
  );
};

const getExaminationStatus = (
  examination: Examination
) => {
  const status = String(
    examination.status ||
      examination.kondisi ||
      examination.hasil ||
      ""
  ).toLowerCase();

  if (
    status.includes("sehat") ||
    status.includes("normal") ||
    status.includes("baik")
  ) {
    return "Sehat";
  }

  if (
    status.includes("pantau") ||
    status.includes("perlu")
  ) {
    return "Perlu Pantauan";
  }

  if (
    status.includes("sakit") ||
    status.includes("tidak")
  ) {
    return "Perlu Tindakan";
  }

  return status
    ? examination.status ||
        examination.kondisi ||
        examination.hasil ||
        "Selesai"
    : "Selesai";
};

const getMenuDate = (menu: MenuMBG) => {
  return menu.tanggal || menu.date || "";
};

const getMenuName = (menu: MenuMBG) => {
  return (
    menu.namaMenu ||
    menu.menu ||
    menu.makananPokok ||
    "Menu MBG"
  );
};

const formatDate = (dateString?: string) => {
  if (!dateString) return "-";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const formatNumber = (value: number) => {
  return new Intl.NumberFormat("id-ID").format(value);
};

/* =========================================================
   PAGE
========================================================= */

export default function LaporanPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [examinations, setExaminations] = useState<
    Examination[]
  >([]);
  const [mbgMenus, setMbgMenus] = useState<MenuMBG[]>([]);

  const [reportType, setReportType] =
    useState<ReportType>("ringkasan");

  const [search, setSearch] = useState("");

  const [selectedClass, setSelectedClass] =
    useState("Semua Kelas");

  const [selectedStatus, setSelectedStatus] =
    useState("Semua Status");

  const [loading, setLoading] = useState(true);

  /* =======================================================
     LOAD LOCAL STORAGE
  ======================================================= */

  useEffect(() => {
    let cancelled = false;

    const loadData = () => {
      try {
        const savedStudents =
          localStorage.getItem("students");

        const savedExaminations =
          localStorage.getItem(
            "studentExaminations"
          );

        const savedMbgMenus =
          localStorage.getItem("mbgMenus");

        const parsedStudents: Student[] =
          savedStudents
            ? JSON.parse(savedStudents)
            : [];

        const parsedExaminations: Examination[] =
          savedExaminations
            ? JSON.parse(savedExaminations)
            : [];

        const parsedMbgMenus: MenuMBG[] =
          savedMbgMenus
            ? JSON.parse(savedMbgMenus)
            : [];

        if (cancelled) return;

        setStudents(
          Array.isArray(parsedStudents)
            ? parsedStudents
            : []
        );

        setExaminations(
          Array.isArray(parsedExaminations)
            ? parsedExaminations
            : []
        );

        setMbgMenus(
          Array.isArray(parsedMbgMenus)
            ? parsedMbgMenus
            : []
        );

        setLoading(false);
      } catch (error) {
        console.error(
          "Gagal memuat data laporan:",
          error
        );

        if (!cancelled) {
          setStudents([]);
          setExaminations([]);
          setMbgMenus([]);
          setLoading(false);
        }
      }
    };

    const timer = window.setTimeout(loadData, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  /* =======================================================
     UPDATE WHEN LOCAL STORAGE CHANGES
  ======================================================= */

  useEffect(() => {
    const handleStorage = () => {
      try {
        const savedStudents =
          localStorage.getItem("students");

        const savedExaminations =
          localStorage.getItem(
            "studentExaminations"
          );

        const savedMbgMenus =
          localStorage.getItem("mbgMenus");

        setStudents(
          savedStudents
            ? JSON.parse(savedStudents)
            : []
        );

        setExaminations(
          savedExaminations
            ? JSON.parse(savedExaminations)
            : []
        );

        setMbgMenus(
          savedMbgMenus
            ? JSON.parse(savedMbgMenus)
            : []
        );
      } catch (error) {
        console.error(
          "Gagal memperbarui data laporan:",
          error
        );
      }
    };

    window.addEventListener(
      "storage",
      handleStorage
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorage
      );
    };
  }, []);

  /* =======================================================
     CLASS LIST
  ======================================================= */

  const classList = useMemo(() => {
    const classes = students
      .map((student) => getStudentClass(student))
      .filter(
        (value) =>
          value &&
          value !== "-" &&
          value !== "Tidak ada kelas"
      );

    return Array.from(new Set(classes)).sort(
      (a, b) =>
        a.localeCompare(b, "id", {
          numeric: true,
        })
    );
  }, [students]);

  /* =======================================================
     STATUS LIST
  ======================================================= */

  const statusList = [
    "Semua Status",
    "Belum Diperiksa",
    "Sehat",
    "Perlu Pantauan",
    "Perlu Tindakan",
  ];

  /* =======================================================
     FILTER STUDENTS
  ======================================================= */

  const filteredStudents = useMemo(() => {
    const keyword = search
      .trim()
      .toLowerCase();

    return students.filter((student) => {
      const name = getStudentName(student)
        .toLowerCase();

      const nisn = getStudentNISN(student)
        .toLowerCase();

      const nik = getStudentNIK(student)
        .toLowerCase();

      const studentClass =
        getStudentClass(student);

      const examination = examinations.find(
        (item) => {
          const examinationId =
            getExaminationStudentId(item);

          return (
            String(examinationId) ===
            String(student.id)
          );
        }
      );

      const status = examination
        ? getExaminationStatus(examination)
        : "Belum Diperiksa";

      const matchesSearch =
        !keyword ||
        name.includes(keyword) ||
        nisn.includes(keyword) ||
        nik.includes(keyword);

      const matchesClass =
        selectedClass === "Semua Kelas" ||
        studentClass === selectedClass;

      const matchesStatus =
        selectedStatus === "Semua Status" ||
        status === selectedStatus;

      return (
        matchesSearch &&
        matchesClass &&
        matchesStatus
      );
    });
  }, [
    students,
    examinations,
    search,
    selectedClass,
    selectedStatus,
  ]);

  /* =======================================================
     FIND EXAMINATION
  ======================================================= */

  const getStudentExamination = (
    student: Student
  ) => {
    return examinations.find((item) => {
      const examinationId =
        getExaminationStudentId(item);

      const sameId =
        examinationId !== "" &&
        String(examinationId) ===
          String(student.id);

      const sameName =
        getExaminationStudentName(item)
          .trim()
          .toLowerCase() ===
        getStudentName(student)
          .trim()
          .toLowerCase();

      return sameId || sameName;
    });
  };

  /* =======================================================
     STATISTICS
  ======================================================= */

  const totalStudents = students.length;

  const totalExamined = students.filter(
    (student) =>
      !!getStudentExamination(student)
  ).length;

  const totalNotExamined =
    totalStudents - totalExamined;

  const totalHealthy = students.filter(
    (student) => {
      const examination =
        getStudentExamination(student);

      if (!examination) return false;

      return (
        getExaminationStatus(examination) ===
        "Sehat"
      );
    }
  ).length;

  const totalMonitoring = students.filter(
    (student) => {
      const examination =
        getStudentExamination(student);

      if (!examination) return false;

      return (
        getExaminationStatus(examination) ===
        "Perlu Pantauan"
      );
    }
  ).length;

  const totalAction = students.filter(
    (student) => {
      const examination =
        getStudentExamination(student);

      if (!examination) return false;

      return (
        getExaminationStatus(examination) ===
        "Perlu Tindakan"
      );
    }
  ).length;

  const examinationPercentage =
    totalStudents > 0
      ? Math.round(
          (totalExamined / totalStudents) *
            100
        )
      : 0;

  /* =======================================================
     PRINT REPORT
  ======================================================= */

  const handlePrint = () => {
    window.print();
  };

  /* =======================================================
     CLEAR FILTER
  ======================================================= */

  const clearFilter = () => {
    setSearch("");
    setSelectedClass("Semua Kelas");
    setSelectedStatus("Semua Status");
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <DashboardLayout role="ADMIN">
      <div className="min-h-screen bg-slate-50 p-4 md:p-6">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Laporan
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Rekap data siswa, pemeriksaan kesehatan,
              dan menu MBG sekolah.
            </p>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
          >
            🖨 Cetak Laporan
          </button>
        </div>

        {/* =================================================
            REPORT TABS
        ================================================= */}

        <div className="mb-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
          <div className="flex min-w-max gap-2">

            <button
              type="button"
              onClick={() =>
                setReportType("ringkasan")
              }
              className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
                reportType === "ringkasan"
                  ? "bg-teal-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              📊 Ringkasan
            </button>

            <button
              type="button"
              onClick={() =>
                setReportType("pemeriksaan")
              }
              className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
                reportType === "pemeriksaan"
                  ? "bg-teal-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              ❤️ Pemeriksaan
            </button>

            <button
              type="button"
              onClick={() =>
                setReportType("mbg")
              }
              className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
                reportType === "mbg"
                  ? "bg-teal-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              🍱 MBG
            </button>

            <button
              type="button"
              onClick={() =>
                setReportType("siswa")
              }
              className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
                reportType === "siswa"
                  ? "bg-teal-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              👨‍🎓 Data Siswa
            </button>

          </div>
        </div>

        {/* =================================================
            LOADING
        ================================================= */}

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-teal-600" />

            <p className="text-sm text-slate-500">
              Memuat data laporan...
            </p>
          </div>
        ) : (
          <>
            {/* =================================================
                RINGKASAN
            ================================================= */}

            {reportType === "ringkasan" && (
              <div className="space-y-6">

                {/* STAT CARDS */}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm text-slate-500">
                        Total Siswa
                      </span>

                      <span className="rounded-xl bg-blue-50 px-3 py-2">
                        👨‍🎓
                      </span>
                    </div>

                    <p className="text-3xl font-bold text-slate-900">
                      {formatNumber(totalStudents)}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Data siswa terdaftar
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm text-slate-500">
                        Sudah Diperiksa
                      </span>

                      <span className="rounded-xl bg-emerald-50 px-3 py-2">
                        ❤️
                      </span>
                    </div>

                    <p className="text-3xl font-bold text-emerald-600">
                      {formatNumber(totalExamined)}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {examinationPercentage}% dari
                      total siswa
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm text-slate-500">
                        Belum Diperiksa
                      </span>

                      <span className="rounded-xl bg-amber-50 px-3 py-2">
                        ⚠️
                      </span>
                    </div>

                    <p className="text-3xl font-bold text-amber-600">
                      {formatNumber(totalNotExamined)}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Siswa yang belum diperiksa
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm text-slate-500">
                        Menu MBG
                      </span>

                      <span className="rounded-xl bg-orange-50 px-3 py-2">
                        🍱
                      </span>
                    </div>

                    <p className="text-3xl font-bold text-orange-600">
                      {formatNumber(mbgMenus.length)}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Menu yang dibuat petugas MBG
                    </p>
                  </div>

                </div>

                {/* STATUS KESEHATAN */}

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <h2 className="text-lg font-bold text-slate-900">
                      Status Kesehatan
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Hasil pemeriksaan siswa
                    </p>

                    <div className="mt-6 space-y-5">

                      <div>
                        <div className="mb-2 flex justify-between text-sm">
                          <span className="font-medium text-slate-700">
                            Sehat
                          </span>

                          <span className="font-semibold text-emerald-600">
                            {totalHealthy}
                          </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-emerald-500"
                            style={{
                              width: `${
                                totalStudents
                                  ? (totalHealthy /
                                      totalStudents) *
                                    100
                                  : 0
                              }%`,
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="mb-2 flex justify-between text-sm">
                          <span className="font-medium text-slate-700">
                            Perlu Pantauan
                          </span>

                          <span className="font-semibold text-amber-600">
                            {totalMonitoring}
                          </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-amber-500"
                            style={{
                              width: `${
                                totalStudents
                                  ? (totalMonitoring /
                                      totalStudents) *
                                    100
                                  : 0
                              }%`,
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="mb-2 flex justify-between text-sm">
                          <span className="font-medium text-slate-700">
                            Perlu Tindakan
                          </span>

                          <span className="font-semibold text-red-600">
                            {totalAction}
                          </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-red-500"
                            style={{
                              width: `${
                                totalStudents
                                  ? (totalAction /
                                      totalStudents) *
                                    100
                                  : 0
                              }%`,
                            }}
                          />
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* PROGRESS PEMERIKSAAN */}

                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <h2 className="text-lg font-bold text-slate-900">
                      Progress Pemeriksaan
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Persentase siswa yang sudah
                      diperiksa
                    </p>

                    <div className="mt-8 flex items-center justify-center">

                      <div
                        className="relative flex h-48 w-48 items-center justify-center rounded-full"
                        style={{
                          background: `conic-gradient(#0d9488 ${examinationPercentage}%, #e2e8f0 0)`,
                        }}
                      >
                        <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white">
                          <span className="text-4xl font-bold text-slate-900">
                            {examinationPercentage}%
                          </span>

                          <span className="text-xs text-slate-500">
                            selesai
                          </span>
                        </div>
                      </div>

                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-4">

                      <div className="rounded-xl bg-emerald-50 p-4 text-center">
                        <p className="text-2xl font-bold text-emerald-600">
                          {totalExamined}
                        </p>

                        <p className="text-xs text-emerald-700">
                          Sudah diperiksa
                        </p>
                      </div>

                      <div className="rounded-xl bg-amber-50 p-4 text-center">
                        <p className="text-2xl font-bold text-amber-600">
                          {totalNotExamined}
                        </p>

                        <p className="text-xs text-amber-700">
                          Belum diperiksa
                        </p>
                      </div>

                    </div>

                  </div>

                </div>

              </div>
            )}

            {/* =================================================
                LAPORAN PEMERIKSAAN
            ================================================= */}

            {reportType === "pemeriksaan" && (
              <div className="space-y-6">

                {/* FILTER */}

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">

                    <div className="lg:col-span-2">
                      <label className="mb-2 block text-sm font-medium text-slate-700">
                        Cari Siswa
                      </label>

                      <input
                        type="text"
                        value={search}
                        onChange={(event) =>
                          setSearch(event.target.value)
                        }
                        placeholder="Cari nama, NISN, atau NIK..."
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">
                        Kelas
                      </label>

                      <select
                        value={selectedClass}
                        onChange={(event) =>
                          setSelectedClass(
                            event.target.value
                          )
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-500"
                      >
                        <option>
                          Semua Kelas
                        </option>

                        {classList.map((className) => (
                          <option
                            key={className}
                            value={className}
                          >
                            {className}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">
                        Status
                      </label>

                      <select
                        value={selectedStatus}
                        onChange={(event) =>
                          setSelectedStatus(
                            event.target.value
                          )
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-500"
                      >
                        {statusList.map((status) => (
                          <option
                            key={status}
                            value={status}
                          >
                            {status}
                          </option>
                        ))}
                      </select>
                    </div>

                  </div>

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={clearFilter}
                      className="rounded-xl px-4 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100"
                    >
                      Reset Filter
                    </button>
                  </div>

                </div>

                {/* TABLE */}

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                  <div className="border-b border-slate-200 p-5">
                    <h2 className="text-lg font-bold text-slate-900">
                      Laporan Pemeriksaan Siswa
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Menampilkan{" "}
                      <strong>
                        {filteredStudents.length}
                      </strong>{" "}
                      dari{" "}
                      <strong>
                        {students.length}
                      </strong>{" "}
                      siswa
                    </p>
                  </div>

                  <div className="overflow-x-auto">

                    <table className="w-full min-w-[1000px] text-left">

                      <thead className="bg-slate-50 text-xs uppercase text-slate-500">

                        <tr>
                          <th className="px-5 py-4">
                            No
                          </th>

                          <th className="px-5 py-4">
                            Siswa
                          </th>

                          <th className="px-5 py-4">
                            Kelas
                          </th>

                          <th className="px-5 py-4">
                            Pemeriksaan
                          </th>

                          <th className="px-5 py-4">
                            Berat
                          </th>

                          <th className="px-5 py-4">
                            Tinggi
                          </th>

                          <th className="px-5 py-4">
                            Status
                          </th>

                          <th className="px-5 py-4">
                            Tanggal
                          </th>
                        </tr>

                      </thead>

                      <tbody className="divide-y divide-slate-100">

                        {filteredStudents.map(
                          (student, index) => {
                            const examination =
                              getStudentExamination(
                                student
                              );

                            const status =
                              examination
                                ? getExaminationStatus(
                                    examination
                                  )
                                : "Belum Diperiksa";

                            const berat =
                              examination?.beratBadan ??
                              examination?.berat_badan ??
                              examination?.weight ??
                              "-";

                            const tinggi =
                              examination?.tinggiBadan ??
                              examination?.tinggi_badan ??
                              examination?.height ??
                              "-";

                            return (
                              <tr
                                key={
                                  String(
                                    student.id ??
                                      index
                                  )
                                }
                                className="hover:bg-slate-50"
                              >

                                <td className="px-5 py-4 text-sm text-slate-500">
                                  {index + 1}
                                </td>

                                <td className="px-5 py-4">

                                  <div className="font-semibold text-slate-900">
                                    {getStudentName(
                                      student
                                    )}
                                  </div>

                                  <div className="mt-1 text-xs text-slate-400">
                                    NISN:{" "}
                                    {getStudentNISN(
                                      student
                                    )}
                                  </div>

                                </td>

                                <td className="px-5 py-4">
                                  <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
                                    {getStudentClass(
                                      student
                                    )}
                                  </span>
                                </td>

                                <td className="px-5 py-4 text-sm text-slate-600">
                                  {examination
                                    ? "Sudah diperiksa"
                                    : "Belum diperiksa"}
                                </td>

                                <td className="px-5 py-4 text-sm text-slate-600">
                                  {berat !== "-"
                                    ? `${berat} kg`
                                    : "-"}
                                </td>

                                <td className="px-5 py-4 text-sm text-slate-600">
                                  {tinggi !== "-"
                                    ? `${tinggi} cm`
                                    : "-"}
                                </td>

                                <td className="px-5 py-4">

                                  <span
                                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                                      status ===
                                      "Sehat"
                                        ? "bg-emerald-50 text-emerald-600"
                                        : status ===
                                            "Perlu Pantauan"
                                          ? "bg-amber-50 text-amber-600"
                                          : status ===
                                              "Perlu Tindakan"
                                            ? "bg-red-50 text-red-600"
                                            : "bg-slate-100 text-slate-500"
                                    }`}
                                  >
                                    {status}
                                  </span>

                                </td>

                                <td className="px-5 py-4 text-sm text-slate-500">
                                  {examination
                                    ? formatDate(
                                        getExaminationDate(
                                          examination
                                        )
                                      )
                                    : "-"}
                                </td>

                              </tr>
                            );
                          }
                        )}

                        {filteredStudents.length ===
                          0 && (
                          <tr>
                            <td
                              colSpan={8}
                              className="px-5 py-12 text-center"
                            >
                              <div className="text-4xl">
                                🔍
                              </div>

                              <p className="mt-3 font-semibold text-slate-700">
                                Data tidak ditemukan
                              </p>

                              <p className="mt-1 text-sm text-slate-400">
                                Coba ubah pencarian atau
                                filter.
                              </p>
                            </td>
                          </tr>
                        )}

                      </tbody>

                    </table>

                  </div>
                </div>

              </div>
            )}

            {/* =================================================
                LAPORAN MBG
            ================================================= */}

            {reportType === "mbg" && (
              <div className="space-y-6">

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">

                    <div>
                      <h2 className="text-xl font-bold text-slate-900">
                        Laporan Menu MBG
                      </h2>

                      <p className="mt-1 text-sm text-slate-500">
                        Data menu yang diperbarui oleh
                        Petugas MBG.
                      </p>
                    </div>

                    <div className="rounded-xl bg-orange-50 px-4 py-3">
                      <span className="text-sm font-semibold text-orange-700">
                        🍱 {mbgMenus.length} Menu
                      </span>
                    </div>

                  </div>

                </div>

                {mbgMenus.length === 0 ? (
                  <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">

                    <div className="text-5xl">
                      🍱
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-slate-800">
                      Belum ada data MBG
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      Menu MBG yang dibuat oleh petugas
                      akan tampil di sini.
                    </p>

                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

                    {mbgMenus
                      .slice()
                      .sort((a, b) =>
                        getMenuDate(b).localeCompare(
                          getMenuDate(a)
                        )
                      )
                      .map((menu, index) => (

                        <div
                          key={
                            menu.id ??
                            `${getMenuDate(
                              menu
                            )}-${index}`
                          }
                          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                        >

                          {/* HEADER */}

                          <div className="bg-orange-700 p-5 text-white">

                            <div className="flex items-start justify-between gap-4">

                              <div>
                                <p className="text-xs uppercase tracking-wider text-orange-100">
                                  Menu MBG
                                </p>

                                <h3 className="mt-1 text-xl font-bold">
                                  {getMenuName(menu)}
                                </h3>
                              </div>

                              <span className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold">
                                {menu.status ||
                                  "Tersedia"}
                              </span>

                            </div>

                            <p className="mt-3 text-sm text-orange-100">
                              📅{" "}
                              {formatDate(
                                getMenuDate(menu)
                              )}
                            </p>

                          </div>

                          {/* MENU */}

                          <div className="p-5">

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                              <div className="rounded-xl bg-slate-50 p-4">
                                <p className="text-xs font-medium text-slate-400">
                                  Makanan Pokok
                                </p>

                                <p className="mt-1 font-semibold text-slate-800">
                                  {menu.makananPokok ||
                                    menu.nasi ||
                                    "-"}
                                </p>
                              </div>

                              <div className="rounded-xl bg-slate-50 p-4">
                                <p className="text-xs font-medium text-slate-400">
                                  Protein
                                </p>

                                <p className="mt-1 font-semibold text-slate-800">
                                  {menu.protein ||
                                    menu.lauk ||
                                    "-"}
                                </p>
                              </div>

                              <div className="rounded-xl bg-slate-50 p-4">
                                <p className="text-xs font-medium text-slate-400">
                                  Sayur
                                </p>

                                <p className="mt-1 font-semibold text-slate-800">
                                  {menu.sayur || "-"}
                                </p>
                              </div>

                              <div className="rounded-xl bg-slate-50 p-4">
                                <p className="text-xs font-medium text-slate-400">
                                  Buah
                                </p>

                                <p className="mt-1 font-semibold text-slate-800">
                                  {menu.buah || "-"}
                                </p>
                              </div>

                              <div className="rounded-xl bg-slate-50 p-4 sm:col-span-2">
                                <p className="text-xs font-medium text-slate-400">
                                  Minuman
                                </p>

                                <p className="mt-1 font-semibold text-slate-800">
                                  {menu.minuman ||
                                    "-"}
                                </p>
                              </div>

                            </div>

                            {menu.catatan && (
                              <div className="mt-4 rounded-xl border border-orange-100 bg-orange-50 p-4">

                                <p className="text-xs font-semibold text-orange-700">
                                  Catatan
                                </p>

                                <p className="mt-1 text-sm text-orange-900">
                                  {menu.catatan}
                                </p>

                              </div>
                            )}

                          </div>

                        </div>

                      ))}

                  </div>
                )}

              </div>
            )}

            {/* =================================================
                LAPORAN SISWA
            ================================================= */}

            {reportType === "siswa" && (
              <div className="space-y-6">

                {/* FILTER */}

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                    <div className="md:col-span-2">
                      <label className="mb-2 block text-sm font-medium text-slate-700">
                        Cari Siswa
                      </label>

                      <input
                        type="text"
                        value={search}
                        onChange={(event) =>
                          setSearch(event.target.value)
                        }
                        placeholder="Cari nama, NISN, atau NIK..."
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">
                        Kelas
                      </label>

                      <select
                        value={selectedClass}
                        onChange={(event) =>
                          setSelectedClass(
                            event.target.value
                          )
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-500"
                      >
                        <option>
                          Semua Kelas
                        </option>

                        {classList.map((className) => (
                          <option
                            key={className}
                            value={className}
                          >
                            {className}
                          </option>
                        ))}
                      </select>
                    </div>

                  </div>

                </div>

                {/* STUDENT TABLE */}

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                  <div className="border-b border-slate-200 p-5">

                    <h2 className="text-lg font-bold text-slate-900">
                      Data Siswa
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Menampilkan{" "}
                      <strong>
                        {filteredStudents.length}
                      </strong>{" "}
                      siswa
                    </p>

                  </div>

                  <div className="overflow-x-auto">

                    <table className="w-full min-w-[900px] text-left">

                      <thead className="bg-slate-50 text-xs uppercase text-slate-500">

                        <tr>
                          <th className="px-5 py-4">
                            No
                          </th>

                          <th className="px-5 py-4">
                            Nama Siswa
                          </th>

                          <th className="px-5 py-4">
                            NISN
                          </th>

                          <th className="px-5 py-4">
                            NIK
                          </th>

                          <th className="px-5 py-4">
                            Kelas
                          </th>

                          <th className="px-5 py-4">
                            Jenis Kelamin
                          </th>

                          <th className="px-5 py-4">
                            Status Pemeriksaan
                          </th>
                        </tr>

                      </thead>

                      <tbody className="divide-y divide-slate-100">

                        {filteredStudents.map(
                          (student, index) => {

                            const examination =
                              getStudentExamination(
                                student
                              );

                            const status =
                              examination
                                ? getExaminationStatus(
                                    examination
                                  )
                                : "Belum Diperiksa";

                            return (
                              <tr
                                key={
                                  String(
                                    student.id ??
                                      index
                                  )
                                }
                                className="hover:bg-slate-50"
                              >

                                <td className="px-5 py-4 text-sm text-slate-500">
                                  {index + 1}
                                </td>

                                <td className="px-5 py-4">

                                  <p className="font-semibold text-slate-900">
                                    {getStudentName(
                                      student
                                    )}
                                  </p>

                                </td>

                                <td className="px-5 py-4 text-sm text-slate-600">
                                  {getStudentNISN(
                                    student
                                  )}
                                </td>

                                <td className="px-5 py-4 text-sm text-slate-600">
                                  {getStudentNIK(
                                    student
                                  )}
                                </td>

                                <td className="px-5 py-4">

                                  <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
                                    {getStudentClass(
                                      student
                                    )}
                                  </span>

                                </td>

                                <td className="px-5 py-4 text-sm text-slate-600">
                                  {getStudentGender(
                                    student
                                  )}
                                </td>

                                <td className="px-5 py-4">

                                  <span
                                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                                      status ===
                                      "Sehat"
                                        ? "bg-emerald-50 text-emerald-600"
                                        : status ===
                                            "Perlu Pantauan"
                                          ? "bg-amber-50 text-amber-600"
                                          : status ===
                                              "Perlu Tindakan"
                                            ? "bg-red-50 text-red-600"
                                            : "bg-slate-100 text-slate-500"
                                    }`}
                                  >
                                    {status}
                                  </span>

                                </td>

                              </tr>
                            );
                          }
                        )}

                        {filteredStudents.length ===
                          0 && (
                          <tr>
                            <td
                              colSpan={7}
                              className="px-5 py-12 text-center text-sm text-slate-400"
                            >
                              Tidak ada data siswa.
                            </td>
                          </tr>
                        )}

                      </tbody>

                    </table>

                  </div>
                </div>

              </div>
            )}
          </>
        )}

      </div>

      {/* =====================================================
          PRINT STYLE
      ===================================================== */}

      <style jsx global>{`
        @media print {
          body {
            background: white !important;
          }

          aside,
          nav,
          header,
          button {
            display: none !important;
          }

          @page {
            size: A4;
            margin: 15mm;
          }

          .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </DashboardLayout>
  );
}