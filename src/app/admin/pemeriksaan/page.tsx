"use client";

import {
  useMemo,
  useState,
} from "react";

import DashboardLayout from "@/app/components/dashboard/DashboardLayout";

import {
  Search,
  Users,
  HeartPulse,
  UserCheck,
  UserX,
  AlertTriangle,
  Eye,
  X,
  Save,
  Trash2,
  Activity,
  Thermometer,
  Weight,
  Ruler,
  Stethoscope,
  ClipboardCheck,
  RefreshCw,
} from "lucide-react";

// =========================================================
// TIPE DATA SISWA
// =========================================================

interface Student {
  id: string;

  name: string;
  nisn: string;
  nik: string;

  class: string;
  gender: string;

  birthPlace: string;
  birthDate: string;

  fatherName: string;
  motherName: string;

  parentName: string;

  address: string;
  religion: string;

  status: string;

  height: string;
  weight: string;

  notes: string;
}

// =========================================================
// TIPE DATA PEMERIKSAAN
// =========================================================

interface Examination {
  id: string;

  studentId: string;

  studentName: string;

  date: string;

  height: string;

  weight: string;

  temperature: string;

  bloodPressure: string;

  pulse: string;

  nutritionalStatus: string;

  complaint: string;

  notes: string;

  recommendation: string;

  status:
    | "Sehat"
    | "Perlu Pantauan"
    | "Perlu Tindakan";
}

// =========================================================
// DEFAULT PEMERIKSAAN
// =========================================================

function createExamination(
  data: Partial<Examination> = {}
): Examination {
  return {
    id:
      data.id ||
      `${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 9)}`,

    studentId:
      data.studentId || "",

    studentName:
      data.studentName || "",

    date:
      data.date ||
      new Date()
        .toISOString()
        .split("T")[0],

    height:
      data.height || "",

    weight:
      data.weight || "",

    temperature:
      data.temperature || "",

    bloodPressure:
      data.bloodPressure || "",

    pulse:
      data.pulse || "",

    nutritionalStatus:
      data.nutritionalStatus || "",

    complaint:
      data.complaint || "",

    notes:
      data.notes || "",

    recommendation:
      data.recommendation || "",

    status:
      data.status || "Sehat",
  };
}

// =========================================================
// LOAD DATA SISWA
// =========================================================

function loadStudents(): Student[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const saved =
      localStorage.getItem("students");

    if (!saved) {
      return [];
    }

    const parsed =
      JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map(
      (student) => ({
        id:
          student.id ||
          `${Date.now()}-${Math.random()
            .toString(36)
            .substring(2, 9)}`,

        name:
          student.name || "",

        nisn:
          student.nisn || "",

        nik:
          student.nik || "",

        class:
          student.class || "",

        gender:
          student.gender || "",

        birthPlace:
          student.birthPlace || "",

        birthDate:
          student.birthDate || "",

        fatherName:
          student.fatherName || "",

        motherName:
          student.motherName || "",

        parentName:
          student.parentName ||
          student.motherName ||
          student.fatherName ||
          "",

        address:
          student.address || "",

        religion:
          student.religion || "",

        status:
          student.status ||
          "Belum Diperiksa",

        height:
          student.height || "",

        weight:
          student.weight || "",

        notes:
          student.notes || "",
      })
    );
  } catch (error) {
    console.error(
      "Gagal membaca data siswa:",
      error
    );

    return [];
  }
}

// =========================================================
// LOAD DATA PEMERIKSAAN
// =========================================================

function loadExaminations(): Examination[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const saved =
      localStorage.getItem(
        "studentExaminations"
      );

    if (!saved) {
      return [];
    }

    const parsed =
      JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map(
      (item) =>
        createExamination(item)
    );
  } catch (error) {
    console.error(
      "Gagal membaca data pemeriksaan:",
      error
    );

    return [];
  }
}

// =========================================================
// KOMPONEN UTAMA
// =========================================================

export default function PemeriksaanPage() {
  // =======================================================
  // STATE
  // =======================================================

  const [students, setStudents] =
    useState<Student[]>(() =>
      loadStudents()
    );

  const [
    examinations,
    setExaminations,
  ] = useState<Examination[]>(() =>
    loadExaminations()
  );

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    classFilter,
    setClassFilter,
  ] = useState("SEMUA");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("SEMUA");

  const [
    selectedStudent,
    setSelectedStudent,
  ] = useState<Student | null>(
    null
  );

  const [
    selectedExamination,
    setSelectedExamination,
  ] =
    useState<Examination | null>(
      null
    );

  const [
    showModal,
    setShowModal,
  ] = useState(false);

  const [
    success,
    setSuccess,
  ] = useState("");

  const [
    error,
    setError,
  ] = useState("");

  // =======================================================
  // FORM PEMERIKSAAN
  // =======================================================

  const [
    form,
    setForm,
  ] = useState<Examination>(
    createExamination()
  );

  // =======================================================
  // DAFTAR KELAS
  // =======================================================

  const classes = useMemo(() => {
    return Array.from(
      new Set(
        students
          .map(
            (student) =>
              student.class
          )
          .filter(Boolean)
      )
    ).sort((a, b) =>
      a.localeCompare(b)
    );
  }, [students]);

  // =======================================================
  // MAP PEMERIKSAAN TERAKHIR
  // =======================================================

  const latestExaminationMap =
    useMemo(() => {
      const map =
        new Map<
          string,
          Examination
        >();

      examinations.forEach(
        (examination) => {
          const existing =
            map.get(
              examination.studentId
            );

          if (!existing) {
            map.set(
              examination.studentId,
              examination
            );

            return;
          }

          const existingDate =
            new Date(
              existing.date
            ).getTime();

          const currentDate =
            new Date(
              examination.date
            ).getTime();

          if (
            currentDate >=
            existingDate
          ) {
            map.set(
              examination.studentId,
              examination
            );
          }
        }
      );

      return map;
    }, [examinations]);

  // =======================================================
  // FILTER SISWA
  // =======================================================

  const filteredStudents =
    useMemo(() => {
      const keyword =
        search
          .toLowerCase()
          .trim();

      return students.filter(
        (student) => {
          const examination =
            latestExaminationMap.get(
              student.id
            );

          const currentStatus =
            examination?.status ||
            student.status ||
            "Belum Diperiksa";

          const matchSearch =
            !keyword ||
            student.name
              .toLowerCase()
              .includes(keyword) ||
            student.nisn
              .toLowerCase()
              .includes(keyword) ||
            student.nik
              .toLowerCase()
              .includes(keyword);

          const matchClass =
            classFilter ===
              "SEMUA" ||
            student.class ===
              classFilter;

          const matchStatus =
            statusFilter ===
              "SEMUA" ||
            currentStatus ===
              statusFilter;

          return (
            matchSearch &&
            matchClass &&
            matchStatus
          );
        }
      );
    }, [
      students,
      search,
      classFilter,
      statusFilter,
      latestExaminationMap,
    ]);

  // =======================================================
  // STATISTIK
  // =======================================================

  const totalStudents =
    students.length;

  const checkedStudents =
    students.filter((student) => {
      const examination =
        latestExaminationMap.get(
          student.id
        );

      return Boolean(
        examination
      );
    }).length;

  const uncheckedStudents =
    totalStudents -
    checkedStudents;

  const healthyStudents =
    students.filter((student) => {
      const examination =
        latestExaminationMap.get(
          student.id
        );

      return (
        examination?.status ===
        "Sehat"
      );
    }).length;

  const monitoringStudents =
    students.filter((student) => {
      const examination =
        latestExaminationMap.get(
          student.id
        );

      return (
        examination?.status ===
        "Perlu Pantauan"
      );
    }).length;

  const actionStudents =
    students.filter((student) => {
      const examination =
        latestExaminationMap.get(
          student.id
        );

      return (
        examination?.status ===
        "Perlu Tindakan"
      );
    }).length;

  // =======================================================
  // SIMPAN PEMERIKSAAN
  // =======================================================

  const saveExaminations = (
    data: Examination[]
  ) => {
    try {
      localStorage.setItem(
        "studentExaminations",
        JSON.stringify(data)
      );

      setExaminations(data);
    } catch (err) {
      console.error(
        "Gagal menyimpan pemeriksaan:",
        err
      );

      setError(
        "Data pemeriksaan gagal disimpan."
      );
    }
  };

  // =======================================================
  // SIMPAN DATA SISWA
  // =======================================================

  const saveStudents = (
    data: Student[]
  ) => {
    try {
      localStorage.setItem(
        "students",
        JSON.stringify(data)
      );

      setStudents(data);
    } catch (err) {
      console.error(
        "Gagal menyimpan data siswa:",
        err
      );

      setError(
        "Data siswa gagal diperbarui."
      );
    }
  };

  // =======================================================
  // BUKA PEMERIKSAAN
  // =======================================================

  const handleOpenExamination = (
    student: Student
  ) => {
    setError("");
    setSuccess("");

    setSelectedStudent(student);

    const existing =
      latestExaminationMap.get(
        student.id
      );

    if (existing) {
      setSelectedExamination(
        existing
      );

      setForm(
        createExamination(
          existing
        )
      );
    } else {
      setSelectedExamination(
        null
      );

      setForm(
        createExamination({
          studentId:
            student.id,

          studentName:
            student.name,

          date:
            new Date()
              .toISOString()
              .split("T")[0],

          height:
            student.height ||
            "",

          weight:
            student.weight ||
            "",

          status:
            "Sehat",
        })
      );
    }

    setShowModal(true);
  };

  // =======================================================
  // TUTUP MODAL
  // =======================================================

  const handleCloseModal = () => {
    setShowModal(false);

    setSelectedStudent(
      null
    );

    setSelectedExamination(
      null
    );

    setForm(
      createExamination()
    );
  };

  // =======================================================
  // UPDATE FORM
  // =======================================================

  const updateForm = (
    field: keyof Examination,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // =======================================================
  // SIMPAN PEMERIKSAAN
  // =======================================================

  const handleSaveExamination =
    () => {
      if (!selectedStudent) {
        return;
      }

      setError("");
      setSuccess("");

      if (!form.date) {
        setError(
          "Tanggal pemeriksaan wajib diisi."
        );

        return;
      }

      const examination =
        createExamination({
          ...form,

          studentId:
            selectedStudent.id,

          studentName:
            selectedStudent.name,
        });

      let updatedExaminations: Examination[];

      if (
        selectedExamination
      ) {
        updatedExaminations =
          examinations.map(
            (item) =>
              item.id ===
              selectedExamination.id
                ? examination
                : item
          );
      } else {
        updatedExaminations = [
          ...examinations,
          examination,
        ];
      }

      saveExaminations(
        updatedExaminations
      );

      // =================================================
      // UPDATE STATUS SISWA
      // =================================================

      const updatedStudents =
        students.map(
          (student) =>
            student.id ===
            selectedStudent.id
              ? {
                  ...student,

                  status:
                    examination.status,

                  height:
                    examination.height,

                  weight:
                    examination.weight,

                  notes:
                    examination.notes,
                }
              : student
        );

      saveStudents(
        updatedStudents
      );

      setSelectedStudent(
        updatedStudents.find(
          (student) =>
            student.id ===
            selectedStudent.id
        ) || null
      );

      setSelectedExamination(
        examination
      );

      setForm(
        examination
      );

      setSuccess(
        selectedExamination
          ? "Data pemeriksaan berhasil diperbarui."
          : "Data pemeriksaan berhasil disimpan."
      );
    };

  // =======================================================
  // HAPUS PEMERIKSAAN
  // =======================================================

  const handleDeleteExamination =
    () => {
      if (
        !selectedExamination
      ) {
        return;
      }

      const confirmed =
        window.confirm(
          "Apakah Anda yakin ingin menghapus hasil pemeriksaan ini?"
        );

      if (!confirmed) {
        return;
      }

      const updated =
        examinations.filter(
          (item) =>
            item.id !==
            selectedExamination.id
        );

      saveExaminations(
        updated
      );

      // =================================================
      // KEMBALIKAN STATUS SISWA
      // =================================================

      const updatedStudents =
        students.map(
          (student) =>
            student.id ===
            selectedExamination.studentId
              ? {
                  ...student,

                  status:
                    "Belum Diperiksa",
                }
              : student
        );

      saveStudents(
        updatedStudents
      );

      setSuccess(
        "Data pemeriksaan berhasil dihapus."
      );

      handleCloseModal();
    };

  // =======================================================
  // REFRESH DATA DARI LOCAL STORAGE
  // =======================================================

  const handleRefresh = () => {
    const newStudents =
      loadStudents();

    const newExaminations =
      loadExaminations();

    setStudents(
      newStudents
    );

    setExaminations(
      newExaminations
    );

    setSuccess(
      "Data berhasil diperbarui."
    );

    setTimeout(() => {
      setSuccess("");
    }, 3000);
  };

  // =======================================================
  // STATUS CLASS
  // =======================================================

  const getStatusClass = (
    status: string
  ) => {
    if (
      status === "Sehat"
    ) {
      return "bg-emerald-50 text-emerald-600";
    }

    if (
      status ===
      "Perlu Pantauan"
    ) {
      return "bg-amber-50 text-amber-600";
    }

    if (
      status ===
      "Perlu Tindakan"
    ) {
      return "bg-red-50 text-red-600";
    }

    return "bg-gray-100 text-gray-500";
  };

  // =======================================================
  // RENDER
  // =======================================================

  return (
    <DashboardLayout role="ADMIN">
      <div className="space-y-6">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div>
            <p className="text-sm font-semibold text-[#0f766e]">
              PEMERIKSAAN KESEHATAN
            </p>

            <h1 className="text-3xl font-bold text-gray-900 mt-1">
              Pemeriksaan Siswa
            </h1>

            <p className="text-gray-500 mt-2">
              Pantau dan kelola hasil pemeriksaan kesehatan seluruh siswa.
            </p>
          </div>

          <button
            type="button"
            onClick={
              handleRefresh
            }
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              px-4
              py-3
              rounded-xl
              border
              border-gray-200
              bg-white
              text-gray-700
              text-sm
              font-semibold
              hover:border-[#0f766e]
              hover:text-[#0f766e]
              transition
            "
          >
            <RefreshCw
              size={18}
            />

            Refresh Data
          </button>
        </div>

        {/* =================================================
            SUCCESS
        ================================================= */}

        {success && (
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3">
            <div className="flex items-center gap-3">
              <ClipboardCheck
                size={20}
                className="text-emerald-600"
              />

              <p className="text-sm font-semibold text-emerald-700">
                {success}
              </p>
            </div>
          </div>
        )}

        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3">
            <div className="flex items-center gap-3">
              <AlertTriangle
                size={20}
                className="text-red-500"
              />

              <p className="text-sm font-semibold text-red-700">
                {error}
              </p>

              <button
                type="button"
                onClick={() =>
                  setError("")
                }
                className="ml-auto text-red-400 hover:text-red-600"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        )}

        {/* =================================================
            STATISTIK
        ================================================= */}

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">

          <StatCard
            label="Total Siswa"
            value={
              totalStudents
            }
            icon={
              <Users size={22} />
            }
            iconClass="bg-blue-50 text-blue-600"
          />

          <StatCard
            label="Sudah Diperiksa"
            value={
              checkedStudents
            }
            icon={
              <UserCheck
                size={22}
              />
            }
            iconClass="bg-emerald-50 text-emerald-600"
          />

          <StatCard
            label="Belum Diperiksa"
            value={
              uncheckedStudents
            }
            icon={
              <UserX size={22} />
            }
            iconClass="bg-amber-50 text-amber-600"
          />

          <StatCard
            label="Perlu Perhatian"
            value={
              monitoringStudents +
              actionStudents
            }
            icon={
              <AlertTriangle
                size={22}
              />
            }
            iconClass="bg-red-50 text-red-500"
          />

        </div>

        {/* =================================================
            RINGKASAN STATUS
        ================================================= */}

        <div className="grid md:grid-cols-3 gap-5">

          <StatusSummary
            label="Sehat"
            value={
              healthyStudents
            }
            percentage={
              totalStudents
                ? Math.round(
                    (healthyStudents /
                      totalStudents) *
                      100
                  )
                : 0
            }
            className="text-emerald-600"
            bgClass="bg-emerald-50"
            barClass="bg-emerald-500"
          />

          <StatusSummary
            label="Perlu Pantauan"
            value={
              monitoringStudents
            }
            percentage={
              totalStudents
                ? Math.round(
                    (monitoringStudents /
                      totalStudents) *
                      100
                  )
                : 0
            }
            className="text-amber-600"
            bgClass="bg-amber-50"
            barClass="bg-amber-400"
          />

          <StatusSummary
            label="Perlu Tindakan"
            value={
              actionStudents
            }
            percentage={
              totalStudents
                ? Math.round(
                    (actionStudents /
                      totalStudents) *
                      100
                  )
                : 0
            }
            className="text-red-600"
            bgClass="bg-red-50"
            barClass="bg-red-500"
          />

        </div>

        {/* =================================================
            FILTER
        ================================================= */}

        <div className="bg-white rounded-2xl border border-gray-100 p-5">

          <div className="grid lg:grid-cols-3 gap-4">

            {/* SEARCH */}

            <div className="relative">

              <Search
                size={18}
                className="
                  absolute
                  left-4
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                "
              />

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                placeholder="Cari nama, NISN, atau NIK..."
                className="
                  w-full
                  pl-11
                  pr-4
                  py-3
                  rounded-xl
                  bg-gray-50
                  border
                  border-gray-200
                  outline-none
                  text-sm
                  focus:border-[#0f766e]
                  focus:ring-2
                  focus:ring-[#0f766e]/10
                "
              />

            </div>

            {/* KELAS */}

            <select
              value={
                classFilter
              }
              onChange={(e) =>
                setClassFilter(
                  e.target.value
                )
              }
              className="
                w-full
                px-4
                py-3
                rounded-xl
                bg-gray-50
                border
                border-gray-200
                outline-none
                text-sm
                focus:border-[#0f766e]
              "
            >
              <option value="SEMUA">
                Semua Kelas
              </option>

              {classes.map(
                (className) => (
                  <option
                    key={
                      className
                    }
                    value={
                      className
                    }
                  >
                    {className}
                  </option>
                )
              )}
            </select>

            {/* STATUS */}

            <select
              value={
                statusFilter
              }
              onChange={(e) =>
                setStatusFilter(
                  e.target.value
                )
              }
              className="
                w-full
                px-4
                py-3
                rounded-xl
                bg-gray-50
                border
                border-gray-200
                outline-none
                text-sm
                focus:border-[#0f766e]
              "
            >
              <option value="SEMUA">
                Semua Status
              </option>

              <option value="Belum Diperiksa">
                Belum Diperiksa
              </option>

              <option value="Sehat">
                Sehat
              </option>

              <option value="Perlu Pantauan">
                Perlu Pantauan
              </option>

              <option value="Perlu Tindakan">
                Perlu Tindakan
              </option>
            </select>

          </div>

        </div>

        {/* =================================================
            TABLE
        ================================================= */}

        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

          <div className="px-6 py-5 border-b border-gray-100">

            <h2 className="font-bold text-gray-900 text-lg">
              Daftar Pemeriksaan Siswa
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Menampilkan{" "}
              <span className="font-semibold text-gray-700">
                {
                  filteredStudents.length
                }
              </span>{" "}
              dari{" "}
              <span className="font-semibold text-gray-700">
                {
                  students.length
                }
              </span>{" "}
              siswa
            </p>

          </div>

          {filteredStudents.length >
          0 ? (
            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead className="bg-gray-50 border-b border-gray-100">

                  <tr>

                    <TableHead>
                      No
                    </TableHead>

                    <TableHead>
                      Siswa
                    </TableHead>

                    <TableHead>
                      Kelas
                    </TableHead>

                    <TableHead>
                      Pemeriksaan
                    </TableHead>

                    <TableHead>
                      Status
                    </TableHead>

                    <TableHead>
                      Tanggal
                    </TableHead>

                    <TableHead align="right">
                      Aksi
                    </TableHead>

                  </tr>

                </thead>

                <tbody className="divide-y divide-gray-100">

                  {filteredStudents.map(
                    (
                      student,
                      index
                    ) => {
                      const examination =
                        latestExaminationMap.get(
                          student.id
                        );

                      const status =
                        examination?.status ||
                        student.status ||
                        "Belum Diperiksa";

                      return (
                        <tr
                          key={
                            student.id
                          }
                          className="hover:bg-gray-50 transition"
                        >

                          {/* NO */}

                          <td className="px-6 py-4 text-sm text-gray-500">
                            {index +
                              1}
                          </td>

                          {/* SISWA */}

                          <td className="px-6 py-4">

                            <div className="flex items-center gap-3">

                              <div className="
                                w-10
                                h-10
                                rounded-xl
                                bg-[#f0fdfa]
                                text-[#0f766e]
                                flex
                                items-center
                                justify-center
                                font-bold
                                text-sm
                              ">
                                {student.name
                                  .charAt(
                                    0
                                  )
                                  .toUpperCase()}
                              </div>

                              <div>

                                <p className="text-sm font-semibold text-gray-800">
                                  {
                                    student.name
                                  }
                                </p>

                                <p className="text-xs text-gray-400 mt-0.5">
                                  NISN:{" "}
                                  {student.nisn ||
                                    "-"}
                                </p>

                              </div>

                            </div>

                          </td>

                          {/* KELAS */}

                          <td className="px-6 py-4">

                            <span className="
                              inline-flex
                              px-3
                              py-1.5
                              rounded-lg
                              bg-blue-50
                              text-blue-600
                              text-xs
                              font-semibold
                            ">
                              {student.class ||
                                "-"}
                            </span>

                          </td>

                          {/* PEMERIKSAAN */}

                          <td className="px-6 py-4">

                            {examination ? (
                              <div className="space-y-1">

                                <div className="flex items-center gap-2 text-xs text-gray-500">

                                  <Ruler
                                    size={14}
                                  />

                                  {
                                    examination.height ||
                                      "-"
                                  }{" "}
                                  cm

                                </div>

                                <div className="flex items-center gap-2 text-xs text-gray-500">

                                  <Weight
                                    size={14}
                                  />

                                  {
                                    examination.weight ||
                                      "-"
                                  }{" "}
                                  kg

                                </div>

                              </div>
                            ) : (
                              <span className="text-sm text-gray-400">
                                Belum diperiksa
                              </span>
                            )}

                          </td>

                          {/* STATUS */}

                          <td className="px-6 py-4">

                            <span
                              className={`
                                inline-flex
                                items-center
                                gap-1.5
                                px-3
                                py-1.5
                                rounded-lg
                                text-xs
                                font-semibold
                                ${getStatusClass(
                                  status
                                )}
                              `}
                            >

                              <span className="w-1.5 h-1.5 rounded-full bg-current" />

                              {status}

                            </span>

                          </td>

                          {/* TANGGAL */}

                          <td className="px-6 py-4 text-sm text-gray-500">

                            {examination?.date ||
                              "-"}

                          </td>

                          {/* AKSI */}

                          <td className="px-6 py-4">

                            <div className="flex items-center justify-end">

                              <button
                                type="button"
                                onClick={() =>
                                  handleOpenExamination(
                                    student
                                  )
                                }
                                className="
                                  inline-flex
                                  items-center
                                  gap-2
                                  px-3
                                  py-2
                                  rounded-lg
                                  bg-[#f0fdfa]
                                  text-[#0f766e]
                                  text-xs
                                  font-semibold
                                  hover:bg-[#ccfbf1]
                                  transition
                                "
                              >

                                <Eye
                                  size={
                                    16
                                  }
                                />

                                {examination
                                  ? "Lihat / Edit"
                                  : "Periksa"}

                              </button>

                            </div>

                          </td>

                        </tr>
                      );
                    }
                  )}

                </tbody>

              </table>

            </div>
          ) : (
            <div className="px-6 py-20 text-center">

              <div className="
                w-16
                h-16
                rounded-2xl
                bg-gray-50
                text-gray-400
                flex
                items-center
                justify-center
                mx-auto
              ">
                <Users
                  size={30}
                />
              </div>

              <h3 className="font-bold text-gray-900 mt-5">
                {students.length ===
                0
                  ? "Belum Ada Data Siswa"
                  : "Data Tidak Ditemukan"}
              </h3>

              <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
                {students.length ===
                0
                  ? "Silakan upload data siswa melalui menu Data Siswa terlebih dahulu."
                  : "Tidak ada siswa yang sesuai dengan pencarian atau filter yang dipilih."}
              </p>

            </div>
          )}

        </div>

        {/* =================================================
            MODAL PEMERIKSAAN
        ================================================= */}

        {showModal &&
          selectedStudent && (
            <div
              className="
                fixed
                inset-0
                z-[100]
                bg-black/40
                backdrop-blur-sm
                flex
                items-center
                justify-center
                p-4
              "
              onClick={
                handleCloseModal
              }
            >

              <div
                className="
                  bg-white
                  w-full
                  max-w-4xl
                  max-h-[92vh]
                  overflow-y-auto
                  rounded-3xl
                  shadow-2xl
                "
                onClick={(e) =>
                  e.stopPropagation()
                }
              >

                {/* MODAL HEADER */}

                <div className="
                  px-6
                  py-5
                  border-b
                  border-gray-100
                  flex
                  items-center
                  justify-between
                  sticky
                  top-0
                  bg-white
                  z-10
                ">

                  <div>

                    <p className="text-xs font-semibold text-[#0f766e] uppercase tracking-wide">
                      Pemeriksaan Kesehatan
                    </p>

                    <h2 className="text-xl font-bold text-gray-900 mt-1">
                      {
                        selectedStudent.name
                      }
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      Kelas{" "}
                      {selectedStudent.class ||
                        "-"}{" "}
                      • NISN{" "}
                      {selectedStudent.nisn ||
                        "-"}
                    </p>

                  </div>

                  <button
                    type="button"
                    onClick={
                      handleCloseModal
                    }
                    className="
                      w-10
                      h-10
                      rounded-xl
                      bg-gray-50
                      text-gray-500
                      flex
                      items-center
                      justify-center
                      hover:bg-gray-100
                    "
                  >
                    <X
                      size={20}
                    />
                  </button>

                </div>

                {/* MODAL CONTENT */}

                <div className="p-6">

                  {/* DATA DASAR */}

                  <div className="
                    rounded-2xl
                    bg-gray-50
                    p-5
                    mb-6
                  ">

                    <div className="flex items-center gap-3">

                      <div className="
                        w-12
                        h-12
                        rounded-xl
                        bg-[#f0fdfa]
                        text-[#0f766e]
                        flex
                        items-center
                        justify-center
                        font-bold
                      ">
                        {selectedStudent.name
                          .charAt(
                            0
                          )
                          .toUpperCase()}
                      </div>

                      <div>

                        <p className="font-bold text-gray-900">
                          {
                            selectedStudent.name
                          }
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          {
                            selectedStudent.gender ||
                              "-"
                          }{" "}
                          •{" "}
                          {selectedStudent.birthPlace ||
                            "-"}
                          ,{" "}
                          {selectedStudent.birthDate ||
                            "-"}
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* FORM */}

                  <div className="grid md:grid-cols-2 gap-5">

                    {/* TANGGAL */}

                    <FormField
                      label="Tanggal Pemeriksaan"
                      icon={
                        <ClipboardCheck
                          size={17}
                        />
                      }
                    >
                      <input
                        type="date"
                        value={
                          form.date
                        }
                        onChange={(e) =>
                          updateForm(
                            "date",
                            e.target
                              .value
                          )
                        }
                        className="input-field"
                      />
                    </FormField>

                    {/* TINGGI */}

                    <FormField
                      label="Tinggi Badan (cm)"
                      icon={
                        <Ruler
                          size={17}
                        />
                      }
                    >
                      <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={
                          form.height
                        }
                        onChange={(e) =>
                          updateForm(
                            "height",
                            e.target
                              .value
                          )
                        }
                        placeholder="Contoh: 125"
                        className="input-field"
                      />
                    </FormField>

                    {/* BERAT */}

                    <FormField
                      label="Berat Badan (kg)"
                      icon={
                        <Weight
                          size={17}
                        />
                      }
                    >
                      <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={
                          form.weight
                        }
                        onChange={(e) =>
                          updateForm(
                            "weight",
                            e.target
                              .value
                          )
                        }
                        placeholder="Contoh: 25.5"
                        className="input-field"
                      />
                    </FormField>

                    {/* SUHU */}

                    <FormField
                      label="Suhu Tubuh (°C)"
                      icon={
                        <Thermometer
                          size={17}
                        />
                      }
                    >
                      <input
                        type="number"
                        min="30"
                        max="45"
                        step="0.1"
                        value={
                          form.temperature
                        }
                        onChange={(e) =>
                          updateForm(
                            "temperature",
                            e.target
                              .value
                          )
                        }
                        placeholder="Contoh: 36.5"
                        className="input-field"
                      />
                    </FormField>

                    {/* TEKANAN DARAH */}

                    <FormField
                      label="Tekanan Darah"
                      icon={
                        <HeartPulse
                          size={17}
                        />
                      }
                    >
                      <input
                        type="text"
                        value={
                          form.bloodPressure
                        }
                        onChange={(e) =>
                          updateForm(
                            "bloodPressure",
                            e.target
                              .value
                          )
                        }
                        placeholder="Contoh: 110/70"
                        className="input-field"
                      />
                    </FormField>

                    {/* NADI */}

                    <FormField
                      label="Denyut Nadi (bpm)"
                      icon={
                        <Activity
                          size={17}
                        />
                      }
                    >
                      <input
                        type="number"
                        min="0"
                        value={
                          form.pulse
                        }
                        onChange={(e) =>
                          updateForm(
                            "pulse",
                            e.target
                              .value
                          )
                        }
                        placeholder="Contoh: 80"
                        className="input-field"
                      />
                    </FormField>

                    {/* STATUS GIZI */}

                    <FormField
                      label="Status Gizi"
                      icon={
                        <Stethoscope
                          size={17}
                        />
                      }
                    >
                      <select
                        value={
                          form.nutritionalStatus
                        }
                        onChange={(e) =>
                          updateForm(
                            "nutritionalStatus",
                            e.target
                              .value
                          )
                        }
                        className="input-field"
                      >
                        <option value="">
                          Pilih status gizi
                        </option>

                        <option value="Sangat Kurus">
                          Sangat Kurus
                        </option>

                        <option value="Kurus">
                          Kurus
                        </option>

                        <option value="Normal">
                          Normal
                        </option>

                        <option value="Gemuk">
                          Gemuk
                        </option>

                        <option value="Obesitas">
                          Obesitas
                        </option>
                      </select>
                    </FormField>

                    {/* STATUS KESEHATAN */}

                    <FormField
                      label="Status Kesehatan"
                      icon={
                        <HeartPulse
                          size={17}
                        />
                      }
                    >
                      <select
                        value={
                          form.status
                        }
                        onChange={(e) =>
                          updateForm(
                            "status",
                            e.target
                              .value as Examination["status"]
                          )
                        }
                        className="input-field"
                      >
                        <option value="Sehat">
                          Sehat
                        </option>

                        <option value="Perlu Pantauan">
                          Perlu Pantauan
                        </option>

                        <option value="Perlu Tindakan">
                          Perlu Tindakan
                        </option>
                      </select>
                    </FormField>

                    {/* KELUHAN */}

                    <div className="md:col-span-2">

                      <FormField
                        label="Keluhan"
                        icon={
                          <Stethoscope
                            size={17}
                          />
                        }
                      >
                        <textarea
                          value={
                            form.complaint
                          }
                          onChange={(e) =>
                            updateForm(
                              "complaint",
                              e.target
                                .value
                            )
                          }
                          placeholder="Tuliskan keluhan siswa jika ada..."
                          rows={3}
                          className="input-field resize-none"
                        />
                      </FormField>

                    </div>

                    {/* CATATAN */}

                    <div className="md:col-span-2">

                      <FormField
                        label="Catatan Pemeriksaan"
                        icon={
                          <ClipboardCheck
                            size={17}
                          />
                        }
                      >
                        <textarea
                          value={
                            form.notes
                          }
                          onChange={(e) =>
                            updateForm(
                              "notes",
                              e.target
                                .value
                            )
                          }
                          placeholder="Tuliskan hasil atau catatan pemeriksaan..."
                          rows={3}
                          className="input-field resize-none"
                        />
                      </FormField>

                    </div>

                    {/* REKOMENDASI */}

                    <div className="md:col-span-2">

                      <FormField
                        label="Rekomendasi / Tindak Lanjut"
                        icon={
                          <Activity
                            size={17}
                          />
                        }
                      >
                        <textarea
                          value={
                            form.recommendation
                          }
                          onChange={(e) =>
                            updateForm(
                              "recommendation",
                              e.target
                                .value
                            )
                          }
                          placeholder="Tuliskan rekomendasi atau tindak lanjut..."
                          rows={3}
                          className="input-field resize-none"
                        />
                      </FormField>

                    </div>

                  </div>

                </div>

                {/* MODAL FOOTER */}

                <div className="
                  px-6
                  py-5
                  border-t
                  border-gray-100
                  flex
                  flex-col-reverse
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                  gap-3
                  sticky
                  bottom-0
                  bg-white
                ">

                  <div>

                    {selectedExamination && (
                      <button
                        type="button"
                        onClick={
                          handleDeleteExamination
                        }
                        className="
                          inline-flex
                          items-center
                          gap-2
                          px-4
                          py-2.5
                          rounded-xl
                          bg-red-50
                          text-red-500
                          text-sm
                          font-semibold
                          hover:bg-red-100
                          transition
                        "
                      >
                        <Trash2
                          size={17}
                        />

                        Hapus Pemeriksaan
                      </button>
                    )}

                  </div>

                  <div className="flex items-center justify-end gap-3">

                    <button
                      type="button"
                      onClick={
                        handleCloseModal
                      }
                      className="
                        px-4
                        py-2.5
                        rounded-xl
                        border
                        border-gray-200
                        text-sm
                        font-semibold
                        text-gray-600
                        hover:bg-gray-50
                      "
                    >
                      Tutup
                    </button>

                    <button
                      type="button"
                      onClick={
                        handleSaveExamination
                      }
                      className="
                        inline-flex
                        items-center
                        gap-2
                        px-5
                        py-2.5
                        rounded-xl
                        bg-[#0f766e]
                        hover:bg-[#0b5f59]
                        text-white
                        text-sm
                        font-semibold
                        shadow-lg
                        shadow-[#0f766e]/20
                        transition
                      "
                    >
                      <Save
                        size={17}
                      />

                      Simpan Pemeriksaan
                    </button>

                  </div>

                </div>

              </div>

            </div>
          )}

      </div>
    </DashboardLayout>
  );
}

// =========================================================
// STAT CARD
// =========================================================

function StatCard({
  label,
  value,
  icon,
  iconClass,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  iconClass: string;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">

      <div className="flex items-start justify-between">

        <div>

          <p className="text-sm text-gray-500">
            {label}
          </p>

          <p className="text-3xl font-bold text-gray-900 mt-2">
            {value}
          </p>

        </div>

        <div
          className={`
            w-11
            h-11
            rounded-xl
            flex
            items-center
            justify-center
            ${iconClass}
          `}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}

// =========================================================
// STATUS SUMMARY
// =========================================================

function StatusSummary({
  label,
  value,
  percentage,
  className,
  bgClass,
  barClass,
}: {
  label: string;
  value: number;
  percentage: number;
  className: string;
  bgClass: string;
  barClass: string;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div
            className={`
              w-10
              h-10
              rounded-xl
              ${bgClass}
              ${className}
              flex
              items-center
              justify-center
            `}
          >
            <HeartPulse
              size={20}
            />
          </div>

          <div>

            <p className="text-sm font-semibold text-gray-700">
              {label}
            </p>

            <p className="text-xs text-gray-400 mt-0.5">
              Kondisi siswa
            </p>

          </div>

        </div>

        <div className="text-right">

          <p
            className={`
              text-xl
              font-bold
              ${className}
            `}
          >
            {value}
          </p>

          <p className="text-xs text-gray-400">
            {percentage}%
          </p>

        </div>

      </div>

      <div className="w-full h-2 bg-gray-100 rounded-full mt-5 overflow-hidden">

        <div
          className={`
            h-full
            rounded-full
            ${barClass}
          `}
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

    </div>
  );
}

// =========================================================
// FORM FIELD
// =========================================================

function FormField({
  label,
  icon,
  children,
}: {
  label: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>

      <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">

        {icon && (
          <span className="text-[#0f766e]">
            {icon}
          </span>
        )}

        {label}

      </label>

      {children}

    </div>
  );
}

// =========================================================
// TABLE HEAD
// =========================================================

function TableHead({
  children,
  align = "left",
}: {
  children: React.ReactNode;
  align?: "left" | "right";
}) {
  return (
    <th
      className={`
        px-6
        py-4
        text-xs
        font-semibold
        uppercase
        tracking-wide
        text-gray-400
        ${
          align === "right"
            ? "text-right"
            : "text-left"
        }
      `}
    >
      {children}
    </th>
  );
}