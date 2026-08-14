"use client";

import { useSyncExternalStore } from "react";
import { Menu, Bell, Search } from "lucide-react";

interface TopbarProps {
  role: "ADMIN" | "GURU" | "MBG";
  onMenuClick?: () => void;
}

interface UserData {
  name?: string;
  nama?: string;
  email?: string;
  username?: string;
  role?: string;
}

const roleName = {
  ADMIN: "Administrator",
  GURU: "Guru",
  MBG: "Petugas MBG",
};

// =====================================================
// AMBIL DATA USER DARI LOCAL STORAGE
// =====================================================

function getCurrentUserSnapshot() {
  if (typeof window === "undefined") {
    return null;
  }

  return localStorage.getItem("currentUser");
}

// Snapshot server HARUS berbeda/stabil dari client
function getServerSnapshot() {
  return null;
}

// Listener untuk perubahan localStorage
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("storage", callback);
  };
}

export default function Topbar({
  role,
  onMenuClick,
}: TopbarProps) {

  // ===================================================
  // BACA CURRENT USER
  // ===================================================

  const currentUserData = useSyncExternalStore(
    subscribe,
    getCurrentUserSnapshot,
    getServerSnapshot
  );

  // ===================================================
  // DATA USER
  // ===================================================

  let userName = roleName[role];
  let initial = roleName[role].charAt(0);

  // ===================================================
  // ADMIN
  // ===================================================

  if (role === "ADMIN") {
    userName = "Administrator";
    initial = "A";
  }

  // ===================================================
  // GURU / MBG
  // ===================================================

  if (role !== "ADMIN" && currentUserData) {
    try {
      const currentUser: UserData =
        JSON.parse(currentUserData);

      const name =
        currentUser.name ||
        currentUser.nama ||
        currentUser.username ||
        roleName[role];

      userName = name;

      initial =
        name
          .trim()
          .charAt(0)
          .toUpperCase() || "P";

    } catch (error) {
      console.error(
        "Gagal membaca currentUser:",
        error
      );
    }
  }

  return (
    <header
      className="
        h-24
        bg-white
        border-b
        border-gray-100
        px-6
        lg:px-8
        flex
        items-center
        justify-between
      "
    >

      {/* ================================================= */}
      {/* LEFT */}
      {/* ================================================= */}

      <div className="flex items-center gap-4">

        {/* MOBILE MENU */}

        <button
          type="button"
          onClick={onMenuClick}
          className="
            lg:hidden
            p-2
            rounded-xl
            hover:bg-gray-100
            transition
          "
          aria-label="Buka menu"
        >
          <Menu size={22} />
        </button>

        {/* SEARCH */}

        <div className="hidden sm:block relative">

          <Search
            size={18}
            className="
              absolute
              left-3
              top-1/2
              -translate-y-1/2
              text-gray-400
            "
          />

          <input
            type="text"
            placeholder="Cari..."
            className="
              w-56
              lg:w-72
              h-11
              pl-10
              pr-4
              rounded-xl
              bg-gray-50
              border
              border-gray-100
              outline-none
              focus:border-emerald-400
              focus:ring-2
              focus:ring-emerald-100
              transition
            "
          />

        </div>

      </div>

      {/* ================================================= */}
      {/* RIGHT */}
      {/* ================================================= */}

      <div className="flex items-center gap-3 sm:gap-5">

        {/* NOTIFICATION */}

        <button
          type="button"
          className="
            relative
            p-2.5
            rounded-xl
            hover:bg-gray-100
            transition
          "
          aria-label="Notifikasi"
        >

          <Bell
            size={21}
            className="text-gray-600"
          />

          <span
            className="
              absolute
              top-2
              right-2
              w-2
              h-2
              bg-red-500
              rounded-full
              border-2
              border-white
            "
          />

        </button>

        {/* DIVIDER */}

        <div
          className="
            hidden
            sm:block
            h-8
            w-px
            bg-gray-200
          "
        />

        {/* ================================================= */}
        {/* USER */}
        {/* ================================================= */}

        <div className="flex items-center gap-3">

          {/* USER INFO */}

          <div className="hidden sm:block text-right">

            <p
              className="
                text-sm
                font-semibold
                text-gray-800
                leading-tight
              "
            >
              {userName}
            </p>

            <p
              className="
                text-xs
                text-gray-500
                mt-1
              "
            >
              {roleName[role]}
            </p>

          </div>

          {/* AVATAR */}

          <div
            className="
              w-10
              h-10
              rounded-xl
              bg-gradient-to-br
              from-emerald-500
              to-green-600
              text-white
              flex
              items-center
              justify-center
              font-semibold
              shadow-sm
            "
          >
            {initial}
          </div>

        </div>

      </div>

    </header>
  );
}