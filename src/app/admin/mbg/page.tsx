"use client";

import {
  useMemo,
  useSyncExternalStore,
  useState,
} from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";

/* =========================================================
   TYPE DATA MBG
========================================================= */

type StatusMBG = "Tersedia" | "Selesai";

interface MenuMBG {
  id: string;
  tanggal: string;
  namaMenu: string;

  makananPokok: string;
  protein: string;
  sayur: string;
  buah: string;
  minuman: string;

  catatan: string;
  status: StatusMBG;

  createdAt: string;

  /* Data tambahan untuk laporan gizi */
  imageUrl?: string;

  energiBesar?: number;
  proteinBesar?: number;
  lemakBesar?: number;
  karbohidratBesar?: number;
  seratBesar?: number;

  energiKecil?: number;
  proteinKecil?: number;
  lemakKecil?: number;
  karbohidratKecil?: number;
  seratKecil?: number;
}

/* =========================================================
   CONSTANT
========================================================= */

const STORAGE_KEY = "mbgMenus";

/* =========================================================
   DEFAULT DATA
========================================================= */

const EMPTY_MENUS: MenuMBG[] = [];

/* =========================================================
   LOCAL STORAGE SUBSCRIBE
========================================================= */

function subscribe(callback: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      callback();
    }
  };

  const handleCustomStorage = () => {
    callback();
  };

  window.addEventListener("storage", handleStorage);

  window.addEventListener(
    "mbgMenusUpdated",
    handleCustomStorage
  );

  return () => {
    window.removeEventListener("storage", handleStorage);

    window.removeEventListener(
      "mbgMenusUpdated",
      handleCustomStorage
    );
  };
}

/* =========================================================
   GET SNAPSHOT
========================================================= */

function getSnapshot(): MenuMBG[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return EMPTY_MENUS;
    }

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return EMPTY_MENUS;
    }

    return parsed;
  } catch (error) {
    console.error("Gagal membaca data MBG:", error);

    return EMPTY_MENUS;
  }
}

/* =========================================================
   SERVER SNAPSHOT
========================================================= */

function getServerSnapshot(): MenuMBG[] {
  return EMPTY_MENUS;
}

/* =========================================================
   FORMAT TANGGAL
========================================================= */

function formatTanggal(tanggal: string) {
  if (!tanggal) {
    return "-";
  }

  try {
    const date = new Date(`${tanggal}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
      return tanggal;
    }

    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  } catch {
    return tanggal;
  }
}

/* =========================================================
   FORMAT TANGGAL PENDEK
========================================================= */

function formatTanggalPendek(tanggal: string) {
  if (!tanggal) {
    return "-";
  }

  try {
    const date = new Date(`${tanggal}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
      return tanggal;
    }

    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return tanggal;
  }
}

/* =========================================================
   GET TODAY
========================================================= */

function getToday() {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

/* =========================================================
   NUMBER FORMAT
========================================================= */

function formatNumber(value?: number) {
  if (
    value === undefined ||
    value === null ||
    Number.isNaN(Number(value))
  ) {
    return "-";
  }

  return Number(value).toLocaleString("id-ID");
}

/* =========================================================
   COMPONENT
========================================================= */

export default function AdminMBGPage() {
  /* =======================================================
     DATA DARI LOCAL STORAGE
  ======================================================= */

  const menus = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  /* =======================================================
     STATE
  ======================================================= */

  const [selectedMenuId, setSelectedMenuId] = useState<string | null>(
    null
  );

  const [showDetail, setShowDetail] = useState(false);

  /* =======================================================
     TODAY
  ======================================================= */

  const today = getToday();

  /* =======================================================
     MENU HARI INI
  ======================================================= */

  const menuHariIni = useMemo(() => {
    const result = menus.filter(
      (menu) => menu.tanggal === today
    );

    if (result.length === 0) {
      return null;
    }

    return result[0];
  }, [menus, today]);

  /* =======================================================
     MENU TERPILIH
  ======================================================= */

  const selectedMenu = useMemo(() => {
    if (!selectedMenuId) {
      return null;
    }

    return (
      menus.find(
        (menu) => menu.id === selectedMenuId
      ) || null
    );
  }, [menus, selectedMenuId]);

  /* =======================================================
     RIWAYAT
  ======================================================= */

  const riwayatMenu = useMemo(() => {
    return [...menus].sort((a, b) => {
      return (
        new Date(b.tanggal).getTime() -
        new Date(a.tanggal).getTime()
      );
    });
  }, [menus]);

  /* =======================================================
     TOTAL
  ======================================================= */

  const totalMenu = menus.length;

  const totalTersedia = menus.filter(
    (menu) => menu.status === "Tersedia"
  ).length;

  const totalSelesai = menus.filter(
    (menu) => menu.status === "Selesai"
  ).length;

  /* =======================================================
     OPEN DETAIL
  ======================================================= */

  const openDetail = (menu: MenuMBG) => {
    setSelectedMenuId(menu.id);
    setShowDetail(true);
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <DashboardLayout role="ADMIN">
      <div className="min-h-screen bg-[#f7f9f8] p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-[1600px]">

          {/* =================================================
              HEADER
          ================================================= */}

          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f766e] text-white">
                  🍱
                </div>

                <div>
                  <h1 className="text-2xl font-bold text-slate-800">
                    Menu MBG
                  </h1>

                  <p className="text-sm text-slate-500">
                    Monitoring menu Makan Bergizi Gratis
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Hari ini
              </p>

              <p className="font-semibold text-slate-700">
                {formatTanggal(today)}
              </p>
            </div>
          </div>

          {/* =================================================
              STATISTIC CARDS
          ================================================= */}

          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {/* TOTAL */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Total Menu
                  </p>

                  <p className="mt-1 text-3xl font-bold text-slate-800">
                    {totalMenu}
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-2xl">
                  🍱
                </div>
              </div>
            </div>

            {/* TERSEDIA */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Tersedia
                  </p>

                  <p className="mt-1 text-3xl font-bold text-green-600">
                    {totalTersedia}
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-2xl">
                  ✓
                </div>
              </div>
            </div>

            {/* SELESAI */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Selesai
                  </p>

                  <p className="mt-1 text-3xl font-bold text-blue-600">
                    {totalSelesai}
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                  ✓
                </div>
              </div>
            </div>

            {/* MENU HARI INI */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Menu Hari Ini
                  </p>

                  <p className="mt-1 text-xl font-bold text-slate-800">
                    {menuHariIni
                      ? "Tersedia"
                      : "Belum Ada"}
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-2xl">
                  🍽️
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              MENU HARI INI
          ================================================= */}

          <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* HEADER */}
            <div className="border-b border-slate-100 px-6 py-5">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">

                <div>
                  <h2 className="text-xl font-bold text-slate-800">
                    Menu MBG Hari Ini
                  </h2>

                  <p className="text-sm text-slate-500">
                    Data ini otomatis mengambil hasil update dari akun Petugas MBG.
                  </p>
                </div>

                {menuHariIni && (
                  <span
                    className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ${
                      menuHariIni.status === "Tersedia"
                        ? "bg-green-100 text-green-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    ● {menuHariIni.status}
                  </span>
                )}
              </div>
            </div>

            {/* CONTENT */}
            {menuHariIni ? (
              <div className="p-6">

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                  {/* IMAGE / COVER */}
                  <div className="lg:col-span-1">

                    {menuHariIni.imageUrl ? (
                      <img
                        src={menuHariIni.imageUrl}
                        alt={menuHariIni.namaMenu}
                        className="h-[320px] w-full rounded-2xl object-cover"
                      />
                    ) : (
                      <div className="flex h-[320px] w-full flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-orange-100 via-orange-50 to-white">
                        <div className="mb-3 text-7xl">
                          🍱
                        </div>

                        <p className="px-5 text-center text-sm font-medium text-slate-500">
                          Foto menu belum tersedia
                        </p>
                      </div>
                    )}

                  </div>

                  {/* DETAIL */}
                  <div className="lg:col-span-2">

                    <div className="mb-5">
                      <p className="mb-1 text-sm font-medium text-slate-400">
                        MENU HARI INI
                      </p>

                      <h3 className="text-3xl font-bold text-slate-800">
                        {menuHariIni.namaMenu}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {formatTanggal(menuHariIni.tanggal)}
                      </p>
                    </div>

                    {/* KOMPONEN */}
                    <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

                      <FoodItem
                        icon="🍚"
                        title="Makanan Pokok"
                        value={menuHariIni.makananPokok}
                      />

                      <FoodItem
                        icon="🍗"
                        title="Protein"
                        value={menuHariIni.protein}
                      />

                      <FoodItem
                        icon="🥬"
                        title="Sayur"
                        value={menuHariIni.sayur}
                      />

                      <FoodItem
                        icon="🍉"
                        title="Buah"
                        value={menuHariIni.buah}
                      />

                      <FoodItem
                        icon="🥛"
                        title="Minuman"
                        value={menuHariIni.minuman}
                      />

                    </div>

                    {/* CATATAN */}
                    {menuHariIni.catatan && (
                      <div className="mb-6 rounded-xl bg-slate-50 p-4">
                        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                          Catatan
                        </p>

                        <p className="text-sm text-slate-600">
                          {menuHariIni.catatan}
                        </p>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        openDetail(menuHariIni)
                      }
                      className="rounded-xl bg-[#0f766e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0b625c]"
                    >
                      Lihat Laporan Lengkap
                    </button>
                  </div>
                </div>

                {/* =================================================
                    NILAI GIZI
                ================================================= */}

                <div className="mt-8">

                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-slate-800">
                      Nilai Gizi
                    </h3>

                    <p className="text-sm text-slate-500">
                      Informasi kandungan gizi berdasarkan porsi.
                    </p>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full min-w-[750px] text-sm">

                      <thead>
                        <tr className="bg-[#8b3f1e] text-white">
                          <th className="px-4 py-3 text-left">
                            Nilai Gizi
                          </th>

                          <th className="px-4 py-3 text-center">
                            Porsi Besar
                          </th>

                          <th className="px-4 py-3 text-center">
                            Porsi Kecil
                          </th>
                        </tr>
                      </thead>

                      <tbody>

                        <NutritionRow
                          label="Energi"
                          besar={menuHariIni.energiBesar}
                          kecil={menuHariIni.energiKecil}
                          suffix="kkal"
                        />

                        <NutritionRow
                          label="Protein"
                          besar={menuHariIni.proteinBesar}
                          kecil={menuHariIni.proteinKecil}
                          suffix="g"
                        />

                        <NutritionRow
                          label="Lemak"
                          besar={menuHariIni.lemakBesar}
                          kecil={menuHariIni.lemakKecil}
                          suffix="g"
                        />

                        <NutritionRow
                          label="Karbohidrat"
                          besar={menuHariIni.karbohidratBesar}
                          kecil={menuHariIni.karbohidratKecil}
                          suffix="g"
                        />

                        <NutritionRow
                          label="Serat"
                          besar={menuHariIni.seratBesar}
                          kecil={menuHariIni.seratKecil}
                          suffix="g"
                        />

                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            ) : (
              <div className="flex min-h-[350px] flex-col items-center justify-center px-6 py-12 text-center">

                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-4xl">
                  🍱
                </div>

                <h3 className="text-lg font-bold text-slate-700">
                  Belum Ada Menu MBG Hari Ini
                </h3>

                <p className="mt-2 max-w-md text-sm text-slate-500">
                  Petugas MBG belum menginput atau memperbarui
                  menu untuk tanggal hari ini.
                </p>

              </div>
            )}
          </div>

          {/* =================================================
              RIWAYAT MENU
          ================================================= */}

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-100 px-6 py-5">
              <h2 className="text-xl font-bold text-slate-800">
                Riwayat Menu MBG
              </h2>

              <p className="text-sm text-slate-500">
                Seluruh menu yang telah diperbarui oleh Petugas MBG.
              </p>
            </div>

            {riwayatMenu.length > 0 ? (
              <div className="overflow-x-auto">

                <table className="w-full min-w-[900px]">

                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">

                      <th className="px-6 py-4">
                        No
                      </th>

                      <th className="px-6 py-4">
                        Tanggal
                      </th>

                      <th className="px-6 py-4">
                        Menu
                      </th>

                      <th className="px-6 py-4">
                        Makanan Pokok
                      </th>

                      <th className="px-6 py-4">
                        Protein
                      </th>

                      <th className="px-6 py-4">
                        Sayur
                      </th>

                      <th className="px-6 py-4">
                        Buah
                      </th>

                      <th className="px-6 py-4">
                        Status
                      </th>

                      <th className="px-6 py-4">
                        Aksi
                      </th>

                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">

                    {riwayatMenu.map(
                      (menu, index) => (
                        <tr
                          key={menu.id}
                          className="transition hover:bg-slate-50"
                        >

                          <td className="px-6 py-4 text-sm text-slate-500">
                            {index + 1}
                          </td>

                          <td className="px-6 py-4 text-sm font-medium text-slate-700">
                            {formatTanggalPendek(
                              menu.tanggal
                            )}
                          </td>

                          <td className="px-6 py-4">

                            <div className="flex items-center gap-3">

                              {menu.imageUrl ? (
                                <img
                                  src={menu.imageUrl}
                                  alt=""
                                  className="h-10 w-10 rounded-lg object-cover"
                                />
                              ) : (
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50">
                                  🍱
                                </div>
                              )}

                              <div>
                                <p className="font-semibold text-slate-800">
                                  {menu.namaMenu}
                                </p>

                                <p className="text-xs text-slate-400">
                                  MBG
                                </p>
                              </div>

                            </div>

                          </td>

                          <td className="px-6 py-4 text-sm text-slate-600">
                            {menu.makananPokok || "-"}
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-600">
                            {menu.protein || "-"}
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-600">
                            {menu.sayur || "-"}
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-600">
                            {menu.buah || "-"}
                          </td>

                          <td className="px-6 py-4">

                            <span
                              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                menu.status ===
                                "Tersedia"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-blue-100 text-blue-700"
                              }`}
                            >
                              ● {menu.status}
                            </span>

                          </td>

                          <td className="px-6 py-4">

                            <button
                              type="button"
                              onClick={() =>
                                openDetail(menu)
                              }
                              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-[#0f766e] transition hover:bg-teal-50"
                            >
                              Lihat
                            </button>

                          </td>

                        </tr>
                      )
                    )}

                  </tbody>

                </table>

              </div>
            ) : (
              <div className="px-6 py-16 text-center">

                <div className="mb-3 text-4xl">
                  📋
                </div>

                <p className="font-semibold text-slate-700">
                  Belum ada riwayat menu
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Menu yang diinput Petugas MBG akan muncul di sini.
                </p>

              </div>
            )}

          </div>

        </div>
      </div>

      {/* =====================================================
          MODAL DETAIL
      ===================================================== */}

      {showDetail && selectedMenu && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

            {/* HEADER MODAL */}

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">

              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Laporan Menu MBG
                </h2>

                <p className="text-sm text-slate-500">
                  {formatTanggal(
                    selectedMenu.tanggal
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowDetail(false);
                  setSelectedMenuId(null);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-500 hover:bg-slate-200"
              >
                ×
              </button>

            </div>

            {/* ISI MODAL */}

            <div className="p-6">

              {/* COVER */}

              {selectedMenu.imageUrl ? (
                <img
                  src={selectedMenu.imageUrl}
                  alt={selectedMenu.namaMenu}
                  className="mb-6 h-[300px] w-full rounded-2xl object-cover"
                />
              ) : (
                <div className="mb-6 flex h-[250px] items-center justify-center rounded-2xl bg-gradient-to-br from-orange-100 to-white text-7xl">
                  🍱
                </div>
              )}

              {/* TITLE */}

              <div className="mb-6 text-center">

                <p className="text-sm font-semibold uppercase tracking-wide text-orange-600">
                  MENU MBG
                </p>

                <h3 className="mt-1 text-3xl font-bold text-slate-800">
                  {selectedMenu.namaMenu}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {formatTanggal(
                    selectedMenu.tanggal
                  )}
                </p>

              </div>

              {/* STATUS */}

              <div className="mb-6 flex justify-center">

                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    selectedMenu.status ===
                    "Tersedia"
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  ● {selectedMenu.status}
                </span>

              </div>

              {/* KOMPONEN */}

              <div className="mb-8">

                <h4 className="mb-4 text-lg font-bold text-slate-800">
                  Komponen Menu
                </h4>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

                  <FoodItem
                    icon="🍚"
                    title="Makanan Pokok"
                    value={
                      selectedMenu.makananPokok
                    }
                  />

                  <FoodItem
                    icon="🍗"
                    title="Protein"
                    value={
                      selectedMenu.protein
                    }
                  />

                  <FoodItem
                    icon="🥬"
                    title="Sayur"
                    value={
                      selectedMenu.sayur
                    }
                  />

                  <FoodItem
                    icon="🍉"
                    title="Buah"
                    value={
                      selectedMenu.buah
                    }
                  />

                  <FoodItem
                    icon="🥛"
                    title="Minuman"
                    value={
                      selectedMenu.minuman
                    }
                  />

                </div>

              </div>

              {/* NILAI GIZI */}

              <div>

                <h4 className="mb-4 text-lg font-bold text-slate-800">
                  Informasi Nilai Gizi
                </h4>

                <div className="overflow-x-auto rounded-xl border border-slate-200">

                  <table className="w-full min-w-[650px]">

                    <thead>
                      <tr className="bg-[#8b3f1e] text-white">

                        <th className="px-4 py-3 text-left">
                          Nilai Gizi
                        </th>

                        <th className="px-4 py-3 text-center">
                          Porsi Besar
                        </th>

                        <th className="px-4 py-3 text-center">
                          Porsi Kecil
                        </th>

                      </tr>
                    </thead>

                    <tbody>

                      <NutritionRow
                        label="Energi"
                        besar={
                          selectedMenu.energiBesar
                        }
                        kecil={
                          selectedMenu.energiKecil
                        }
                        suffix="kkal"
                      />

                      <NutritionRow
                        label="Protein"
                        besar={
                          selectedMenu.proteinBesar
                        }
                        kecil={
                          selectedMenu.proteinKecil
                        }
                        suffix="g"
                      />

                      <NutritionRow
                        label="Lemak"
                        besar={
                          selectedMenu.lemakBesar
                        }
                        kecil={
                          selectedMenu.lemakKecil
                        }
                        suffix="g"
                      />

                      <NutritionRow
                        label="Karbohidrat"
                        besar={
                          selectedMenu.karbohidratBesar
                        }
                        kecil={
                          selectedMenu.karbohidratKecil
                        }
                        suffix="g"
                      />

                      <NutritionRow
                        label="Serat"
                        besar={
                          selectedMenu.seratBesar
                        }
                        kecil={
                          selectedMenu.seratKecil
                        }
                        suffix="g"
                      />

                    </tbody>

                  </table>

                </div>

              </div>

              {/* CATATAN */}

              {selectedMenu.catatan && (
                <div className="mt-6 rounded-xl bg-slate-50 p-4">

                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Catatan Petugas MBG
                  </p>

                  <p className="text-sm text-slate-600">
                    {selectedMenu.catatan}
                  </p>

                </div>
              )}

            </div>

            {/* FOOTER */}

            <div className="border-t border-slate-200 px-6 py-4 text-right">

              <button
                type="button"
                onClick={() => {
                  setShowDetail(false);
                  setSelectedMenuId(null);
                }}
                className="rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
              >
                Tutup
              </button>

            </div>

          </div>

        </div>
      )}
    </DashboardLayout>
  );
}

/* =========================================================
   FOOD ITEM
========================================================= */

function FoodItem({
  icon,
  title,
  value,
}: {
  icon: string;
  title: string;
  value?: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl">
        {icon}
      </div>

      <div className="min-w-0">

        <p className="text-xs font-medium text-slate-400">
          {title}
        </p>

        <p className="truncate text-sm font-semibold text-slate-700">
          {value || "-"}
        </p>

      </div>

    </div>
  );
}

/* =========================================================
   NUTRITION ROW
========================================================= */

function NutritionRow({
  label,
  besar,
  kecil,
  suffix,
}: {
  label: string;
  besar?: number;
  kecil?: number;
  suffix: string;
}) {
  return (
    <tr className="border-b border-slate-100 last:border-b-0">

      <td className="px-4 py-3 font-semibold text-slate-700">
        {label}
      </td>

      <td className="px-4 py-3 text-center text-slate-600">
        {besar !== undefined
          ? `${formatNumber(besar)} ${suffix}`
          : "-"}
      </td>

      <td className="px-4 py-3 text-center text-slate-600">
        {kecil !== undefined
          ? `${formatNumber(kecil)} ${suffix}`
          : "-"}
      </td>

    </tr>
  );
}