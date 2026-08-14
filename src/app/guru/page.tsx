"use client";

import { useSyncExternalStore } from "react";
import DashboardLayout from "@/app/components/dashboard/DashboardLayout";

import {
  Users,
  ClipboardCheck,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Activity,
} from "lucide-react";

/* =========================================
   DATA USER
========================================= */

interface CurrentUser {
  name?: string;
  nama?: string;
  username?: string;
  role?: string;
}

/* =========================================
   AMBIL NAMA USER
========================================= */

function getUserName(): string {
  if (typeof window === "undefined") {
    return "Guru";
  }

  try {
    const currentUser = localStorage.getItem("currentUser");

    if (!currentUser) {
      return "Guru";
    }

    const user: CurrentUser = JSON.parse(currentUser);

    return (
      user.name ||
      user.nama ||
      user.username ||
      "Guru"
    );
  } catch {
    return "Guru";
  }
}

/* =========================================
   SUBSCRIBE
========================================= */

function subscribe() {
  return () => {};
}

/* =========================================
   SERVER SNAPSHOT
========================================= */

function getServerSnapshot() {
  return "Guru";
}

/* =========================================
   DASHBOARD GURU
========================================= */

export default function GuruDashboard() {
  const userName = useSyncExternalStore(
    subscribe,
    getUserName,
    getServerSnapshot
  );

  return (
    <DashboardLayout role="GURU">

      {/* ================================= */}
      {/* HEADER */}
      {/* ================================= */}

      <div>

        <p className="text-sm font-semibold text-[#0f766e]">
          DASHBOARD GURU
        </p>

        <h1 className="text-3xl font-bold text-gray-900 mt-1">
          Selamat datang, {userName} 👋
        </h1>

        <p className="text-gray-500 mt-2">
          Kelola dan lakukan pemeriksaan kesehatan siswa dengan mudah.
        </p>

      </div>

      {/* ================================= */}
      {/* STATISTIK */}
      {/* ================================= */}

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-8">

        {/* TOTAL SISWA */}

        <div className="bg-white rounded-2xl border border-gray-100 p-6">

          <div className="flex items-start justify-between">

            <div>

              <p className="text-sm text-gray-500">
                Total Siswa
              </p>

              <p className="text-3xl font-bold text-gray-900 mt-2">
                245
              </p>

            </div>

            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users size={22} />
            </div>

          </div>

        </div>

        {/* SUDAH DIPERIKSA */}

        <div className="bg-white rounded-2xl border border-gray-100 p-6">

          <div className="flex items-start justify-between">

            <div>

              <p className="text-sm text-gray-500">
                Sudah Diperiksa
              </p>

              <p className="text-3xl font-bold text-gray-900 mt-2">
                187
              </p>

            </div>

            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 size={22} />
            </div>

          </div>

        </div>

        {/* BELUM DIPERIKSA */}

        <div className="bg-white rounded-2xl border border-gray-100 p-6">

          <div className="flex items-start justify-between">

            <div>

              <p className="text-sm text-gray-500">
                Belum Diperiksa
              </p>

              <p className="text-3xl font-bold text-gray-900 mt-2">
                58
              </p>

            </div>

            <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <ClipboardCheck size={22} />
            </div>

          </div>

        </div>

        {/* PERLU PERHATIAN */}

        <div className="bg-white rounded-2xl border border-gray-100 p-6">

          <div className="flex items-start justify-between">

            <div>

              <p className="text-sm text-gray-500">
                Perlu Perhatian
              </p>

              <p className="text-3xl font-bold text-gray-900 mt-2">
                12
              </p>

            </div>

            <div className="w-11 h-11 rounded-xl bg-red-50 text-red-500 flex items-center justify-center">
              <AlertTriangle size={22} />
            </div>

          </div>

        </div>

      </div>

      {/* ================================= */}
      {/* CONTENT */}
      {/* ================================= */}

      <div className="grid lg:grid-cols-3 gap-6 mt-6">

        {/* PEMERIKSAAN */}

        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="font-bold text-gray-900 text-lg">
                Pemeriksaan Kesehatan
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Pilih menu untuk mulai melakukan pemeriksaan.
              </p>

            </div>

            <Activity
              size={24}
              className="text-[#0f766e]"
            />

          </div>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">

            {/* TINGGI */}

            <a
              href="/guru/pemeriksaan"
              className="group border border-gray-100 rounded-xl p-5 hover:border-[#0f766e] hover:bg-[#f0fdfa] transition"
            >

              <div className="flex items-center justify-between">

                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl">
                  📏
                </div>

                <ArrowRight
                  size={18}
                  className="text-gray-300 group-hover:text-[#0f766e] transition"
                />

              </div>

              <h3 className="font-semibold text-gray-900 mt-4">
                Tinggi Badan
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                Catat tinggi badan siswa
              </p>

            </a>

            {/* BERAT */}

            <a
              href="/guru/pemeriksaan"
              className="group border border-gray-100 rounded-xl p-5 hover:border-[#0f766e] hover:bg-[#f0fdfa] transition"
            >

              <div className="flex items-center justify-between">

                <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-xl">
                  ⚖️
                </div>

                <ArrowRight
                  size={18}
                  className="text-gray-300 group-hover:text-[#0f766e] transition"
                />

              </div>

              <h3 className="font-semibold text-gray-900 mt-4">
                Berat Badan
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                Catat berat badan siswa
              </p>

            </a>

            {/* GIGI */}

            <a
              href="/guru/pemeriksaan"
              className="group border border-gray-100 rounded-xl p-5 hover:border-[#0f766e] hover:bg-[#f0fdfa] transition"
            >

              <div className="flex items-center justify-between">

                <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center text-xl">
                  🦷
                </div>

                <ArrowRight
                  size={18}
                  className="text-gray-300 group-hover:text-[#0f766e] transition"
                />

              </div>

              <h3 className="font-semibold text-gray-900 mt-4">
                Gigi & Mulut
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                Pemeriksaan gigi dan mulut
              </p>

            </a>

            {/* MATA & TELINGA */}

            <a
              href="/guru/pemeriksaan"
              className="group border border-gray-100 rounded-xl p-5 hover:border-[#0f766e] hover:bg-[#f0fdfa] transition"
            >

              <div className="flex items-center justify-between">

                <div className="w-11 h-11 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center text-xl">
                  👁️
                </div>

                <ArrowRight
                  size={18}
                  className="text-gray-300 group-hover:text-[#0f766e] transition"
                />

              </div>

              <h3 className="font-semibold text-gray-900 mt-4">
                Penglihatan & Pendengaran
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                Pemeriksaan mata dan pendengaran
              </p>

            </a>

          </div>

        </div>

        {/* PROGRESS */}

        <div className="bg-white rounded-2xl border border-gray-100 p-6">

          <h2 className="font-bold text-gray-900 text-lg">
            Progress Pemeriksaan
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Progress pemeriksaan siswa
          </p>

          <div className="flex items-center justify-center py-8">

            <div className="w-40 h-40 rounded-full border-[14px] border-[#0f766e] flex items-center justify-center">

              <div className="text-center">

                <p className="text-3xl font-bold text-gray-900">
                  76%
                </p>

                <p className="text-xs text-gray-400">
                  selesai
                </p>

              </div>

            </div>

          </div>

          <div className="space-y-4">

            <div className="flex justify-between text-sm">

              <span className="text-gray-500">
                Sudah diperiksa
              </span>

              <span className="font-semibold text-gray-900">
                187 siswa
              </span>

            </div>

            <div className="flex justify-between text-sm">

              <span className="text-gray-500">
                Belum diperiksa
              </span>

              <span className="font-semibold text-amber-600">
                58 siswa
              </span>

            </div>

          </div>

          <a
            href="/guru/pemeriksaan"
            className="mt-6 w-full bg-[#0f766e] hover:bg-[#0b5f59] text-white rounded-xl py-3 flex items-center justify-center gap-2 text-sm font-semibold transition"
          >
            Mulai Pemeriksaan
            <ArrowRight size={17} />
          </a>

        </div>

      </div>

    </DashboardLayout>
  );
}