"use client";

import { useState } from "react";
import DashboardLayout from "@/app/components/dashboard/DashboardLayout";
import {
  Search,
  Plus,
  Users,
  CheckCircle2,
  Clock3,
  Eye,
  X,
  Save,
} from "lucide-react";

const siswaData = [
  {
    id: 1,
    nama: "Aisyah Nabila",
    kelas: "4A",
    tb: "135.5",
    bb: "32.5",
    gigi: "Baik",
    penglihatan: "Normal",
    pendengaran: "Normal",
  },
  {
    id: 2,
    nama: "Bagas Aryasatya",
    kelas: "4A",
    tb: "132",
    bb: "",
    gigi: "",
    penglihatan: "",
    pendengaran: "",
  },
  {
    id: 3,
    nama: "Daffa Faeyza",
    kelas: "4B",
    tb: "137",
    bb: "35",
    gigi: "Baik",
    penglihatan: "Normal",
    pendengaran: "",
  },
  {
    id: 4,
    nama: "Fahma Rasyuqa",
    kelas: "4B",
    tb: "",
    bb: "",
    gigi: "",
    penglihatan: "",
    pendengaran: "",
  },
  {
    id: 5,
    nama: "Bilqis Nadhira",
    kelas: "5A",
    tb: "142",
    bb: "39",
    gigi: "Perlu Perhatian",
    penglihatan: "Normal",
    pendengaran: "Normal",
  },
];

type Siswa = (typeof siswaData)[number];

export default function PemeriksaanPage() {
  const [search, setSearch] = useState("");
  const [kelas, setKelas] = useState("Semua");
  const [selectedSiswa, setSelectedSiswa] = useState<Siswa | null>(null);

  const [form, setForm] = useState({
    tb: "",
    bb: "",
    gigi: "",
    penglihatan: "",
    pendengaran: "",
  });

  const filteredSiswa = siswaData.filter((siswa) => {
    const cocokNama = siswa.nama
      .toLowerCase()
      .includes(search.toLowerCase());

    const cocokKelas =
      kelas === "Semua" || siswa.kelas === kelas;

    return cocokNama && cocokKelas;
  });

  function bukaPemeriksaan(siswa: Siswa) {
    setSelectedSiswa(siswa);

    setForm({
      tb: siswa.tb,
      bb: siswa.bb,
      gigi: siswa.gigi,
      penglihatan: siswa.penglihatan,
      pendengaran: siswa.pendengaran,
    });
  }

  function simpanPemeriksaan() {
    alert(
      `Pemeriksaan ${selectedSiswa?.nama} berhasil disimpan!`
    );

    setSelectedSiswa(null);
  }

  return (
    <DashboardLayout role="GURU">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        <div>
          <p className="text-sm font-semibold text-[#0f766e]">
            PEMERIKSAAN SISWA
          </p>

          <h1 className="text-3xl font-bold text-gray-900 mt-1">
            Pemeriksaan Kesehatan
          </h1>

          <p className="text-gray-500 mt-2">
            Input dan pantau hasil pemeriksaan kesehatan siswa.
          </p>
        </div>

        <button
          onClick={() => {
            if (filteredSiswa.length > 0) {
              bukaPemeriksaan(filteredSiswa[0]);
            }
          }}
          className="inline-flex items-center justify-center gap-2 bg-[#0f766e] hover:bg-[#0b5f59] text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
        >
          <Plus size={18} />
          Pemeriksaan Baru
        </button>

      </div>

      {/* STATISTIK */}
      <div className="grid sm:grid-cols-3 gap-5 mt-8">

        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <div className="flex items-center gap-4">

            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users size={21} />
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Total Siswa
              </p>

              <p className="text-2xl font-bold text-gray-900">
                245
              </p>
            </div>

          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <div className="flex items-center gap-4">

            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 size={21} />
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Sudah Diperiksa
              </p>

              <p className="text-2xl font-bold text-gray-900">
                187
              </p>
            </div>

          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <div className="flex items-center gap-4">

            <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock3 size={21} />
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Belum Diperiksa
              </p>

              <p className="text-2xl font-bold text-gray-900">
                58
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* FILTER */}
      <div className="bg-white border border-gray-100 rounded-2xl p-5 mt-6">

        <div className="grid md:grid-cols-[1fr_200px] gap-4">

          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama siswa..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-100 outline-none focus:border-[#0f766e] focus:ring-2 focus:ring-[#0f766e]/10 text-sm"
            />
          </div>

          <select
            value={kelas}
            onChange={(e) => setKelas(e.target.value)}
            className="px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 outline-none focus:border-[#0f766e] text-sm"
          >
            <option value="Semua">Semua Kelas</option>
            <option value="4A">Kelas 4A</option>
            <option value="4B">Kelas 4B</option>
            <option value="5A">Kelas 5A</option>
          </select>

        </div>

      </div>

      {/* TABLE */}
      <div className="bg-white border border-gray-100 rounded-2xl mt-5 overflow-hidden">

        <div className="px-6 py-5 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">
            Daftar Siswa
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Klik tombol pemeriksaan untuk melihat atau mengisi data.
          </p>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-sm">

            <thead>
              <tr className="bg-gray-50 text-gray-500">
                <th className="text-left px-6 py-4 font-semibold">
                  Siswa
                </th>

                <th className="text-left px-6 py-4 font-semibold">
                  Kelas
                </th>

                <th className="text-center px-4 py-4 font-semibold">
                  TB
                </th>

                <th className="text-center px-4 py-4 font-semibold">
                  BB
                </th>

                <th className="text-center px-4 py-4 font-semibold">
                  Gigi
                </th>

                <th className="text-center px-4 py-4 font-semibold">
                  Mata
                </th>

                <th className="text-center px-4 py-4 font-semibold">
                  Pendengaran
                </th>

                <th className="text-right px-6 py-4 font-semibold">
                  Aksi
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {filteredSiswa.map((siswa) => {

                const lengkap =
                  siswa.tb &&
                  siswa.bb &&
                  siswa.gigi &&
                  siswa.penglihatan &&
                  siswa.pendengaran;

                return (
                  <tr
                    key={siswa.id}
                    className="hover:bg-gray-50/70 transition"
                  >

                    <td className="px-6 py-4">

                      <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-xl bg-[#ccfbf1] text-[#0f766e] flex items-center justify-center font-bold">
                          {siswa.nama.charAt(0)}
                        </div>

                        <div>
                          <p className="font-semibold text-gray-900">
                            {siswa.nama}
                          </p>

                          <p className="text-xs text-gray-400">
                            Siswa
                          </p>
                        </div>

                      </div>

                    </td>

                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-lg bg-gray-100 text-gray-600 text-xs font-semibold">
                        {siswa.kelas}
                      </span>
                    </td>

                    <td className="text-center px-4">
                      {siswa.tb ? (
                        <span className="text-gray-700">
                          {siswa.tb}
                        </span>
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>

                    <td className="text-center px-4">
                      {siswa.bb ? (
                        <span className="text-gray-700">
                          {siswa.bb}
                        </span>
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>

                    <td className="text-center px-4">
                      {siswa.gigi ? (
                        <CheckCircle2
                          size={18}
                          className="mx-auto text-emerald-500"
                        />
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>

                    <td className="text-center px-4">
                      {siswa.penglihatan ? (
                        <CheckCircle2
                          size={18}
                          className="mx-auto text-emerald-500"
                        />
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>

                    <td className="text-center px-4">
                      {siswa.pendengaran ? (
                        <CheckCircle2
                          size={18}
                          className="mx-auto text-emerald-500"
                        />
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>

                    <td className="text-right px-6">

                      <button
                        onClick={() => bukaPemeriksaan(siswa)}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-[#0f766e] bg-[#f0fdfa] hover:bg-[#ccfbf1] transition"
                      >
                        <Eye size={15} />

                        {lengkap
                          ? "Lihat"
                          : "Periksa"}
                      </button>

                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

          {filteredSiswa.length === 0 && (
            <div className="py-16 text-center">

              <Users
                size={40}
                className="mx-auto text-gray-300"
              />

              <p className="font-semibold text-gray-700 mt-4">
                Siswa tidak ditemukan
              </p>

              <p className="text-sm text-gray-400 mt-1">
                Coba gunakan kata pencarian lain.
              </p>

            </div>
          )}

        </div>

      </div>

      {/* MODAL */}
      {selectedSiswa && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">

          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedSiswa(null)}
          />

          <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl">

            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-5 flex items-center justify-between z-10">

              <div className="flex items-center gap-4">

                <div className="w-12 h-12 rounded-xl bg-[#ccfbf1] text-[#0f766e] flex items-center justify-center font-bold text-lg">
                  {selectedSiswa.nama.charAt(0)}
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Pemeriksaan Kesehatan
                  </h2>

                  <p className="text-sm text-gray-500">
                    {selectedSiswa.nama} • Kelas{" "}
                    {selectedSiswa.kelas}
                  </p>
                </div>

              </div>

              <button
                onClick={() => setSelectedSiswa(null)}
                className="w-9 h-9 rounded-xl hover:bg-gray-100 flex items-center justify-center"
              >
                <X size={19} />
              </button>

            </div>

            {/* FORM */}
            <div className="p-6">

              <div className="grid sm:grid-cols-2 gap-5">

                {/* Tinggi */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tinggi Badan
                  </label>

                  <div className="relative">

                    <input
                      type="number"
                      value={form.tb}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          tb: e.target.value,
                        })
                      }
                      placeholder="Contoh: 135.5"
                      className="w-full px-4 py-3 pr-14 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#0f766e] focus:ring-2 focus:ring-[#0f766e]/10"
                    />

                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                      cm
                    </span>

                  </div>
                </div>

                {/* Berat */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Berat Badan
                  </label>

                  <div className="relative">

                    <input
                      type="number"
                      value={form.bb}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          bb: e.target.value,
                        })
                      }
                      placeholder="Contoh: 32.5"
                      className="w-full px-4 py-3 pr-14 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#0f766e] focus:ring-2 focus:ring-[#0f766e]/10"
                    />

                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                      kg
                    </span>

                  </div>
                </div>

                {/* Gigi */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Gigi & Mulut
                  </label>

                  <select
                    value={form.gigi}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        gigi: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#0f766e]"
                  >
                    <option value="">
                      Pilih kondisi
                    </option>
                    <option value="Baik">
                      Baik
                    </option>
                    <option value="Perlu Perhatian">
                      Perlu Perhatian
                    </option>
                    <option value="Perlu Pemeriksaan">
                      Perlu Pemeriksaan
                    </option>
                  </select>
                </div>

                {/* Penglihatan */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Penglihatan
                  </label>

                  <select
                    value={form.penglihatan}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        penglihatan: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#0f766e]"
                  >
                    <option value="">
                      Pilih kondisi
                    </option>
                    <option value="Normal">
                      Normal
                    </option>
                    <option value="Perlu Perhatian">
                      Perlu Perhatian
                    </option>
                    <option value="Perlu Pemeriksaan">
                      Perlu Pemeriksaan
                    </option>
                  </select>
                </div>

                {/* Pendengaran */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Pendengaran
                  </label>

                  <select
                    value={form.pendengaran}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        pendengaran: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-[#0f766e]"
                  >
                    <option value="">
                      Pilih kondisi
                    </option>
                    <option value="Normal">
                      Normal
                    </option>
                    <option value="Perlu Perhatian">
                      Perlu Perhatian
                    </option>
                    <option value="Perlu Pemeriksaan">
                      Perlu Pemeriksaan
                    </option>
                  </select>
                </div>

              </div>

              {/* INFO */}
              <div className="mt-6 p-4 rounded-xl bg-[#f0fdfa] border border-[#ccfbf1]">

                <p className="text-sm font-semibold text-[#0f766e]">
                  Informasi Pemeriksaan
                </p>

                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  Pastikan data hasil pemeriksaan diisi
                  berdasarkan hasil pengukuran dan pemeriksaan
                  siswa yang sebenarnya.
                </p>

              </div>

            </div>

            {/* FOOTER */}
            <div className="sticky bottom-0 bg-white border-t border-gray-100 px-6 py-4 flex justify-end gap-3">

              <button
                onClick={() => setSelectedSiswa(null)}
                className="px-5 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
              >
                Batal
              </button>

              <button
                onClick={simpanPemeriksaan}
                className="px-5 py-3 rounded-xl bg-[#0f766e] hover:bg-[#0b5f59] text-white text-sm font-semibold flex items-center gap-2 transition"
              >
                <Save size={17} />
                Simpan Pemeriksaan
              </button>

            </div>

          </div>

        </div>
      )}

    </DashboardLayout>
  );
}