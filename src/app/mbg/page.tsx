import DashboardLayout from "@/app/components/dashboard/DashboardLayout";
import {
  Utensils,
  CalendarDays,
  ClipboardList,
  Plus,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function MbgDashboard() {
  return (
    <DashboardLayout role="MBG">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        <div>
          <p className="text-sm font-semibold text-[#0f766e]">
            DASHBOARD MBG
          </p>

          <h1 className="text-3xl font-bold text-gray-900 mt-1">
            Selamat datang 👋
          </h1>

          <p className="text-gray-500 mt-2">
            Kelola menu Makan Bergizi Gratis sekolah.
          </p>
        </div>

        <a
          href="/mbg/menu"
          className="inline-flex items-center justify-center gap-2 bg-[#0f766e] hover:bg-[#0b5f59] text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-lg shadow-[#0f766e]/20 transition"
        >
          <Plus size={18} />
          Tambah Menu
        </a>

      </div>

      {/* Statistik */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-8">

        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex justify-between items-start">

            <div>
              <p className="text-sm text-gray-500">
                Menu Hari Ini
              </p>

              <p className="text-2xl font-bold text-gray-900 mt-2">
                Tersedia
              </p>
            </div>

            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 size={22} />
            </div>

          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex justify-between items-start">

            <div>
              <p className="text-sm text-gray-500">
                Total Menu
              </p>

              <p className="text-3xl font-bold text-gray-900 mt-2">
                28
              </p>
            </div>

            <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
              <Utensils size={22} />
            </div>

          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex justify-between items-start">

            <div>
              <p className="text-sm text-gray-500">
                Menu Minggu Ini
              </p>

              <p className="text-3xl font-bold text-gray-900 mt-2">
                5
              </p>
            </div>

            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <CalendarDays size={22} />
            </div>

          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex justify-between items-start">

            <div>
              <p className="text-sm text-gray-500">
                Riwayat Menu
              </p>

              <p className="text-3xl font-bold text-gray-900 mt-2">
                28
              </p>
            </div>

            <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <ClipboardList size={22} />
            </div>

          </div>
        </div>

      </div>

      {/* Menu Hari Ini */}
      <div className="grid lg:grid-cols-3 gap-6 mt-6">

        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6">

          <div className="flex items-center justify-between">

            <div>
              <h2 className="font-bold text-gray-900 text-lg">
                Menu MBG Hari Ini
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Rabu, 8 Agustus 2026
              </p>
            </div>

            <div className="w-11 h-11 rounded-xl bg-[#f0fdfa] text-[#0f766e] flex items-center justify-center">
              <Utensils size={22} />
            </div>

          </div>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">

            <div className="rounded-xl bg-[#f8faf9] border border-gray-100 p-5">
              <p className="text-xs text-gray-400 uppercase font-semibold">
                Karbohidrat
              </p>

              <h3 className="font-bold text-gray-900 mt-2">
                Nasi Putih
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Sumber energi
              </p>
            </div>

            <div className="rounded-xl bg-[#f8faf9] border border-gray-100 p-5">
              <p className="text-xs text-gray-400 uppercase font-semibold">
                Protein
              </p>

              <h3 className="font-bold text-gray-900 mt-2">
                Ayam Panggang
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Protein hewani
              </p>
            </div>

            <div className="rounded-xl bg-[#f8faf9] border border-gray-100 p-5">
              <p className="text-xs text-gray-400 uppercase font-semibold">
                Sayuran
              </p>

              <h3 className="font-bold text-gray-900 mt-2">
                Sayur Bayam
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Sumber vitamin dan mineral
              </p>
            </div>

            <div className="rounded-xl bg-[#f8faf9] border border-gray-100 p-5">
              <p className="text-xs text-gray-400 uppercase font-semibold">
                Buah
              </p>

              <h3 className="font-bold text-gray-900 mt-2">
                Pisang
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Sumber serat
              </p>
            </div>

          </div>

          <a
            href="/mbg/menu"
            className="mt-6 flex items-center justify-center gap-2 w-full border border-gray-200 hover:border-[#0f766e] hover:text-[#0f766e] rounded-xl py-3 text-sm font-semibold transition"
          >
            Lihat Detail Menu
            <ArrowRight size={17} />
          </a>

        </div>

        {/* Jadwal */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">

          <h2 className="font-bold text-gray-900 text-lg">
            Jadwal MBG
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Menu beberapa hari ke depan
          </p>

          <div className="mt-6 space-y-4">

            {[
              ["Senin", "Nasi + Ayam + Sayur", true],
              ["Selasa", "Nasi + Telur + Sayur", true],
              ["Rabu", "Nasi + Ayam + Bayam", true],
              ["Kamis", "Nasi + Ikan + Sayur", false],
              ["Jumat", "Nasi + Telur + Buah", false],
            ].map(([day, menu, active]) => (
              <div
                key={day as string}
                className="flex items-center gap-3"
              >

                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold ${
                    active
                      ? "bg-[#0f766e] text-white"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {(day as string).slice(0, 3)}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800">
                    {day as string}
                  </p>

                  <p className="text-xs text-gray-400 truncate">
                    {menu as string}
                  </p>
                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}