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
  role: "GURU" | "MBG";
}

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleLogin(e: FormEvent) {
    e.preventDefault();

    setError("");

    // =========================================
    // LOGIN ADMIN
    // =========================================

    if (
      username === "admin" &&
      password === "admin123"
    ) {
      const adminUser = {
        name: "Administrator",
        username: "admin",
        role: "ADMIN",
      };

      localStorage.setItem(
        "currentUser",
        JSON.stringify(adminUser)
      );

      localStorage.setItem(
        "role",
        "ADMIN"
      );

      router.push("/admin");

      return;
    }

    // =========================================
    // AMBIL USER TERDAFTAR
    // =========================================

    let registeredUsers: RegisteredUser[] = [];

    try {
      registeredUsers = JSON.parse(
        localStorage.getItem("registeredUsers") || "[]"
      );
    } catch {
      registeredUsers = [];
    }

    // =========================================
    // CARI USER BERDASARKAN
    // USERNAME + PASSWORD
    // =========================================

    const currentUser = registeredUsers.find(
      (user) =>
        user.username === username &&
        user.password === password
    );

    // =========================================
    // LOGIN BERHASIL
    // =========================================

    if (currentUser) {

      // Simpan user yang sedang login
      localStorage.setItem(
        "currentUser",
        JSON.stringify(currentUser)
      );

      // Simpan role user
      localStorage.setItem(
        "role",
        currentUser.role
      );

      // =====================================
      // GURU
      // =====================================

      if (currentUser.role === "GURU") {
        router.push("/guru");
        return;
      }

      // =====================================
      // MBG
      // =====================================

      if (currentUser.role === "MBG") {
        router.push("/mbg");
        return;
      }
    }

    // =========================================
    // LOGIN GAGAL
    // =========================================

    setError("Username atau password salah.");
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
        {/* CARD LOGIN */}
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
              Silakan masuk ke akun Anda
            </p>

          </div>

          {/* ================================= */}
          {/* FORM */}
          {/* ================================= */}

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
                  onChange={(e) =>
                    setUsername(e.target.value)
                  }
                  placeholder="Masukkan username"
                  autoComplete="username"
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
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="Masukkan password"
                  autoComplete="current-password"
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
                  "
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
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

            {/* ================================= */}
            {/* ERROR */}
            {/* ================================= */}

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

            {/* ================================= */}
            {/* LOGIN BUTTON */}
            {/* ================================= */}

            <button
              type="submit"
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
              "
            >

              <LogIn size={18} />

              Masuk

            </button>

          </form>

          {/* ================================= */}
          {/* REGISTER */}
          {/* ================================= */}

          <div
            className="
              text-center
              mt-6
              pt-6
              border-t
              border-gray-100
            "
          >

            <p className="text-sm text-gray-500">
              Belum memiliki akun?
            </p>

            <button
              type="button"
              onClick={() =>
                router.push("/register")
              }
              className="
                mt-1
                text-sm
                font-semibold
                text-[#0f766e]
                hover:underline
              "
            >
              Daftar sebagai Guru / MBG
            </button>

          </div>

        </div>

        {/* ================================= */}
        {/* FOOTER */}
        {/* ================================= */}

        <p className="text-center text-xs text-gray-400 mt-6">
          © 2026 SEHAT SEKOLAH
        </p>

      </div>

    </main>
  );
}