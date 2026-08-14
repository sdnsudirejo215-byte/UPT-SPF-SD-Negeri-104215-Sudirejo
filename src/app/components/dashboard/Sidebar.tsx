"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  HeartPulse,
  Utensils,
  BarChart3,
  UserCog,
  Settings,
  ClipboardList,
  UserRound,
  LogOut,
  X,
} from "lucide-react";

type Role = "ADMIN" | "GURU" | "MBG";

interface SidebarProps {
  role: Role;
  mobileOpen?: boolean;
  onClose?: () => void;
}

/* =========================================
   MENU BERDASARKAN ROLE
========================================= */

const menuByRole = {
  ADMIN: [
    {
      label: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
    },
    {
      label: "Data Siswa",
      href: "/admin/data-siswa",
      icon: Users,
    },
    {
      label: "Pemeriksaan",
      href: "/admin/pemeriksaan",
      icon: HeartPulse,
    },
    {
      label: "MBG",
      href: "/admin/mbg",
      icon: Utensils,
    },
    {
      label: "Laporan",
      href: "/admin/laporan",
      icon: BarChart3,
    },
    {
      label: "Pengguna",
      href: "/admin/pengguna",
      icon: UserCog,
    },
    {
      label: "Pengaturan",
      href: "/admin/pengaturan",
      icon: Settings,
    },
  ],

  GURU: [
    {
      label: "Dashboard",
      href: "/guru",
      icon: LayoutDashboard,
    },
    {
      label: "Pemeriksaan Siswa",
      href: "/guru/pemeriksaan",
      icon: HeartPulse,
    },
    {
      label: "Riwayat Pemeriksaan",
      href: "/guru/riwayat",
      icon: ClipboardList,
    },
    {
      label: "Profil",
      href: "/guru/profil",
      icon: UserRound,
    },
  ],

  MBG: [
    {
      label: "Dashboard",
      href: "/mbg",
      icon: LayoutDashboard,
    },
    {
      label: "Menu MBG",
      href: "/mbg/menu",
      icon: Utensils,
    },
    {
      label: "Riwayat Menu",
      href: "/mbg/riwayat",
      icon: ClipboardList,
    },
    {
      label: "Profil",
      href: "/mbg/profil",
      icon: UserRound,
    },
  ],
};

/* =========================================
   NAMA ROLE
========================================= */

const roleName = {
  ADMIN: "Administrator",
  GURU: "Guru",
  MBG: "Petugas MBG",
};

/* =========================================
   SIDEBAR
========================================= */

export default function Sidebar({
  role,
  mobileOpen = false,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const menus = menuByRole[role];

  /* =========================================
     LOGOUT
  ========================================= */

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("role");

    router.push("/login");
  };

  return (
    <>
      {/* =========================================
          MOBILE OVERLAY
      ========================================= */}

      {mobileOpen && (
        <div
          className="
            fixed
            inset-0
            bg-black/40
            z-40
            lg:hidden
          "
          onClick={onClose}
        />
      )}

      {/* =========================================
          SIDEBAR
      ========================================= */}

      <aside
        className={`
          fixed
          top-0
          left-0
          z-50
          h-screen
          w-72
          bg-white
          border-r
          border-gray-100
          flex
          flex-col
          transition-transform
          duration-300
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        {/* =========================================
            LOGO
        ========================================= */}

        <div
          className="
            h-20
            px-6
            flex
            items-center
            justify-between
            border-b
            border-gray-100
            flex-shrink-0
          "
        >
          <div className="flex items-center gap-3">

            <div
              className="
                w-11
                h-11
                rounded-xl
                bg-[#0f766e]
                text-white
                flex
                items-center
                justify-center
              "
            >
              <HeartPulse size={23} />
            </div>

            <div>
              <h1 className="font-bold text-gray-900">
                SEHAT SEKOLAH
              </h1>

              <p className="text-[11px] text-gray-400">
                Sistem Kesehatan Sekolah
              </p>
            </div>

          </div>

          {/* CLOSE MOBILE */}

          <button
            type="button"
            onClick={onClose}
            className="
              lg:hidden
              p-2
              rounded-lg
              hover:bg-gray-100
            "
            aria-label="Tutup menu"
          >
            <X size={20} />
          </button>

        </div>

        {/* =========================================
            ROLE
        ========================================= */}

        <div className="px-5 pt-6 flex-shrink-0">

          <div
            className="
              rounded-xl
              bg-[#f0fdfa]
              border
              border-[#ccfbf1]
              p-3
            "
          >

            <p
              className="
                text-[11px]
                text-gray-400
                uppercase
                tracking-wide
              "
            >
              Masuk sebagai
            </p>

            <p
              className="
                text-sm
                font-semibold
                text-[#0f766e]
                mt-1
              "
            >
              {roleName[role]}
            </p>

          </div>

        </div>

        {/* =========================================
            MENU
        ========================================= */}

        <nav
          className="
            flex-1
            px-4
            py-6
            overflow-y-auto
          "
        >

          <p
            className="
              px-3
              mb-3
              text-[11px]
              font-semibold
              uppercase
              tracking-wider
              text-gray-400
            "
          >
            Menu Utama
          </p>

          <div className="space-y-1">

            {menus.map((item) => {

              const Icon = item.icon;

              /*
               * PENTING:
               * Menu hanya aktif jika pathname
               * benar-benar sama dengan href.
               *
               * Jangan menggunakan startsWith()
               * karena akan membuat Dashboard ikut
               * aktif pada halaman submenu.
               */

              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`
                    flex
                    items-center
                    gap-3
                    px-3
                    py-3
                    rounded-xl
                    text-sm
                    font-medium
                    transition

                    ${
                      active
                        ? `
                          bg-[#0f766e]
                          text-white
                          shadow-md
                          shadow-[#0f766e]/20
                        `
                        : `
                          text-gray-600
                          hover:bg-gray-50
                          hover:text-[#0f766e]
                        `
                    }
                  `}
                >

                  <Icon size={19} />

                  <span>
                    {item.label}
                  </span>

                </Link>
              );

            })}

          </div>

        </nav>

        {/* =========================================
            LOGOUT
        ========================================= */}

        <div
          className="
            p-4
            border-t
            border-gray-100
            flex-shrink-0
          "
        >

          <button
            type="button"
            onClick={handleLogout}
            className="
              w-full
              flex
              items-center
              gap-3
              px-3
              py-3
              rounded-xl
              text-sm
              font-medium
              text-gray-500
              hover:bg-red-50
              hover:text-red-500
              transition
            "
          >

            <LogOut size={19} />

            <span>
              Keluar
            </span>

          </button>

        </div>

      </aside>
    </>
  );
}