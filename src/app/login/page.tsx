"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import {
  HeartPulse,
  Eye,
  EyeOff,
  LockKeyhole,
  User,
  LogIn,
} from "lucide-react";

interface RegisteredUser {
  name?: string;
  nama?: string;
  username: string;
  password: string;
  role: "ADMIN" | "GURU" | "MBG";
  active?: boolean;
}

const ADMIN_ACCOUNT: RegisteredUser = {
  name: "Administrator",
  username: "admin",
  password: "Admin@104215",
  role: "ADMIN",
  active: true,
};

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  function handleLogin(
    e: FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setError("");
    setLoading(true);

    const cleanUsername =
      username.trim().toLowerCase();

    // =========================================
    // VALIDASI
    // =========================================

    if (!cleanUsername) {
      setError("Username wajib diisi.");
      setLoading(false);
      return;
    }

    if (!password) {
      setError("Password wajib diisi.");
      setLoading(false);
      return;
    }

    // =========================================
    // 1. CEK AKUN ADMIN UTAMA
    // =========================================

    if (
      cleanUsername ===
        ADMIN_ACCOUNT.username.toLowerCase() &&
      password === ADMIN_ACCOUNT.password
    ) {
      // Simpan Admin sebagai currentUser
      localStorage.setItem(
        "currentUser",
        JSON.stringify(ADMIN_ACCOUNT)
      );

      localStorage.setItem(
        "role",
        "ADMIN"
      );

      // =====================================
      // PASTIKAN AKUN ADMIN ADA DI DATABASE
      // LOCALSTORAGE
      // =====================================

      try {
        const storedUsers =
          localStorage.getItem(
            "registeredUsers"
          );

        let users: RegisteredUser[] = [];

        if (storedUsers) {
          const parsed = JSON.parse(
            storedUsers
          );

          if (Array.isArray(parsed)) {
            users = parsed;
          }
        }

        // Cek apakah admin sudah ada
        const adminExists = users.some(
          (user) =>
            user.username
              ?.trim()
              .toLowerCase() === "admin"
        );

        // Kalau belum ada, otomatis tambahkan
        if (!adminExists) {
          users.push(ADMIN_ACCOUNT);

          localStorage.setItem(
            "registeredUsers",
            JSON.stringify(users)
          );
        }
      } catch (error) {
        console.error(
          "Gagal menyimpan akun Admin:",
          error
        );
      }

      // =====================================
      // MASUK DASHBOARD ADMIN
      // =====================================

      router.push("/admin");

      return;
    }

    // =========================================
    // 2. AMBIL AKUN GURU / MBG
    // YANG DIBUAT ADMIN
    // =========================================

    let registeredUsers: RegisteredUser[] = [];

    try {
      const storedUsers =
        localStorage.getItem(
          "registeredUsers"
        );

      if (!storedUsers) {
        setError(
          "Akun tidak ditemukan. Silakan hubungi Administrator."
        );

        setLoading(false);
        return;
      }

      const parsed =
        JSON.parse(storedUsers);

      if (!Array.isArray(parsed)) {
        setError(
          "Data akun tidak valid. Silakan hubungi Administrator."
        );

        setLoading(false);
        return;
      }

      registeredUsers = parsed;
    } catch (error) {
      console.error(
        "Gagal membaca akun:",
        error
      );

      setError(
        "Data akun tidak dapat dibaca. Silakan hubungi Administrator."
      );

      setLoading(false);
      return;
    }

    // =========================================
    // 3. CARI USERNAME + PASSWORD
    // =========================================

    const currentUser =
      registeredUsers.find(
        (user) =>
          typeof user?.username ===
            "string" &&
          typeof user?.password ===
            "string" &&
          user.username
            .trim()
            .toLowerCase() ===
            cleanUsername &&
          user.password === password
      );

    // =========================================
    // AKUN TIDAK DITEMUKAN
    // =========================================

    if (!currentUser) {
      setError(
        "Username atau password salah."
      );

      setLoading(false);
      return;
    }

    // =========================================
    // 4. CEK STATUS AKUN
    // =========================================

    if (
      currentUser.active === false
    ) {
      setError(
        "Akun Anda sedang dinonaktifkan. Silakan hubungi Administrator."
      );

      setLoading(false);
      return;
    }

    // =========================================
    // 5. VALIDASI ROLE
    // =========================================

    if (
      currentUser.role !== "GURU" &&
      currentUser.role !== "MBG" &&
      currentUser.role !== "ADMIN"
    ) {
      setError(
        "Role akun tidak valid."
      );

      setLoading(false);
      return;
    }

    // =========================================
    // 6. SIMPAN CURRENT USER
    // =========================================

    localStorage.setItem(
      "currentUser",
      JSON.stringify(currentUser)
    );

    localStorage.setItem(
      "role",
      currentUser.role
    );

    // =========================================
    // 7. REDIRECT
    // =========================================

    if (
      currentUser.role === "ADMIN"
    ) {
      router.push("/admin");
      return;
    }

    if (
      currentUser.role === "GURU"
    ) {
      router.push("/guru");
      return;
    }

    if (
      currentUser.role === "MBG"
    ) {
      router.push("/mbg");
      return;
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#f8faf9] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">

        {/* ================================= */}
        {/* LOGO */}
        {/* ================================= */}

        <div className="text-center mb-8">

          <div
            className="
              inline-flex
              w-16
              h-16
              rounded-2xl
              bg-[#0f766e]
              text-white
              items-center
              justify-center
              shadow-lg
              shadow-[#0f766e]/20
            "
          >
            <HeartPulse size={32} />
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mt-5">
            SEHAT SEKOLAH
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Sistem Informasi Kesehatan Sekolah
          </p>

        </div>

        {/* ================================= */}
        {/* LOGIN CARD */}
        {/* ================================= */}

        <div
          className="
            bg-white
            rounded-3xl
            border
            border-gray-100
            shadow-xl
            shadow-gray-200/40
            p-7
          "
        >

          {/* HEADER */}

          <div className="mb-7">

            <h2 className="text-xl font-bold text-gray-900">
              Selamat Datang 👋
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Silakan masuk menggunakan akun Anda
            </p>

          </div>

          {/* FORM */}

          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >

            {/* USERNAME */}

            <div>

              <label
                className="
                  block
                  text-sm
                  font-semibold
                  text-gray-700
                  mb-2
                "
              >
                Username
              </label>

              <div className="relative">

                <User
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
                  value={username}
                  onChange={(e) => {
                    setUsername(
                      e.target.value
                    );
                    setError("");
                  }}
                  placeholder="Masukkan username"
                  autoComplete="username"
                  disabled={loading}
                  className="
                    w-full
                    pl-11
                    pr-4
                    py-3.5
                    rounded-xl
                    bg-gray-50
                    border
                    border-gray-200
                    outline-none
                    text-sm
                    transition
                    focus:border-[#0f766e]
                    focus:ring-2
                    focus:ring-[#0f766e]/10
                    disabled:opacity-60
                  "
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div>

              <label
                className="
                  block
                  text-sm
                  font-semibold
                  text-gray-700
                  mb-2
                "
              >
                Password
              </label>

              <div className="relative">

                <LockKeyhole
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
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  value={password}
                  onChange={(e) => {
                    setPassword(
                      e.target.value
                    );
                    setError("");
                  }}
                  placeholder="Masukkan password"
                  autoComplete="current-password"
                  disabled={loading}
                  className="
                    w-full
                    pl-11
                    pr-12
                    py-3.5
                    rounded-xl
                    bg-gray-50
                    border
                    border-gray-200
                    outline-none
                    text-sm
                    transition
                    focus:border-[#0f766e]
                    focus:ring-2
                    focus:ring-[#0f766e]/10
                    disabled:opacity-60
                  "
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  disabled={loading}
                  className="
                    absolute
                    right-4
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                    hover:text-gray-600
                  "
                  aria-label={
                    showPassword
                      ? "Sembunyikan password"
                      : "Tampilkan password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>

            </div>

            {/* ERROR */}

            {error && (
              <div
                className="
                  rounded-xl
                  bg-red-50
                  border
                  border-red-100
                  px-4
                  py-3
                  text-sm
                  text-red-600
                "
              >
                {error}
              </div>
            )}

            {/* LOGIN */}

            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                flex
                items-center
                justify-center
                gap-2
                py-3.5
                rounded-xl
                bg-[#0f766e]
                hover:bg-[#0b5f59]
                text-white
                font-semibold
                text-sm
                transition
                shadow-lg
                shadow-[#0f766e]/20
                disabled:opacity-60
                disabled:cursor-not-allowed
              "
            >

              <LogIn size={18} />

              {loading
                ? "Memeriksa akun..."
                : "Masuk"}

            </button>

          </form>

          {/* INFO */}

          <div
            className="
              mt-6
              pt-6
              border-t
              border-gray-100
              text-center
            "
          >

            <p className="text-xs text-gray-400 leading-relaxed">
              Akun Guru dan Petugas MBG
              hanya dapat dibuat oleh
              Administrator melalui
              Dashboard Admin.
            </p>

          </div>

        </div>

        {/* FOOTER */}

        <p className="text-center text-xs text-gray-400 mt-6">
          © 2026 SEHAT SEKOLAH
        </p>

      </div>
    </main>
  );
}