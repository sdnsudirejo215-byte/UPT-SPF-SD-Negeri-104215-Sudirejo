"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { useRouter } from "next/navigation";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

type Role = "ADMIN" | "GURU" | "MBG";

interface DashboardLayoutProps {
  role: Role;
  children: React.ReactNode;
}

// =====================================================
// ROLE DARI LOCAL STORAGE
// =====================================================

function getRoleSnapshot(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return localStorage.getItem("role");
}

// Snapshot server harus selalu sama
function getServerRoleSnapshot(): string | null {
  return null;
}

// =====================================================
// SUBSCRIBE LOCAL STORAGE
// =====================================================

function subscribe(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("storage", callback);
  };
}

// =====================================================
// DASHBOARD LAYOUT
// =====================================================

export default function DashboardLayout({
  role,
  children,
}: DashboardLayoutProps) {
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);

  // ===================================================
  // ROLE LOGIN
  // ===================================================

  const currentRole = useSyncExternalStore(
    subscribe,
    getRoleSnapshot,
    getServerRoleSnapshot
  );

  // ===================================================
  // PROTEKSI LOGIN
  // ===================================================

  useEffect(() => {
    if (currentRole === null) {
      return;
    }

    if (currentRole !== role) {
      if (currentRole === "ADMIN") {
        router.replace("/admin");
        return;
      }

      if (currentRole === "GURU") {
        router.replace("/guru");
        return;
      }

      if (currentRole === "MBG") {
        router.replace("/mbg");
        return;
      }

      router.replace("/login");
    }
  }, [currentRole, role, router]);

  // ===================================================
  // LOADING
  // ===================================================

  if (currentRole === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div
            className="
              w-12
              h-12
              mx-auto
              rounded-xl
              bg-[#0f766e]
              text-white
              flex
              items-center
              justify-center
              animate-pulse
              font-bold
            "
          >
            ♥
          </div>

          <p className="mt-4 text-sm text-gray-500">
            Memeriksa sesi...
          </p>
        </div>
      </div>
    );
  }

  // ===================================================
  // ROLE SALAH
  // ===================================================

  if (currentRole !== role) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div
            className="
              w-12
              h-12
              mx-auto
              rounded-xl
              bg-[#0f766e]
              text-white
              flex
              items-center
              justify-center
              animate-pulse
              font-bold
            "
          >
            ♥
          </div>

          <p className="mt-4 text-sm text-gray-500">
            Mengarahkan ke dashboard...
          </p>
        </div>
      </div>
    );
  }

  // ===================================================
  // DASHBOARD
  // ===================================================

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SIDEBAR */}

      <Sidebar
        role={role}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* AREA UTAMA */}

      <div className="min-h-screen lg:ml-72">
        {/* TOPBAR */}

        <Topbar
          role={role}
          onMenuClick={() => setMobileOpen(true)}
        />

        {/* CONTENT */}

        <main className="p-5 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}