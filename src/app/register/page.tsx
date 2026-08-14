"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  HeartPulse,
  Eye,
  EyeOff,
  LockKeyhole,
  User,
  UserPlus,
  BriefcaseMedical,
} from "lucide-react";

type Role = "GURU" | "MBG";

interface RegisteredUser {
  name: string;
  username: string;
  password: string;
  role: Role;
}

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("GURU");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleRegister(e: FormEvent) {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Validasi
    if (!name || !username || !password) {
      setError("Semua data wajib diisi.");
      return;
    }

    if (username.length < 4) {
      setError("Username minimal 4 karakter.");
      return;
    }

    if (password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }

    // Ambil user yang sudah terdaftar
    const existingUsers: RegisteredUser[] = JSON.parse(
      localStorage.getItem("registeredUsers") || "[]"
    );

    // Cek username
    const usernameExists = existingUsers.some(
      (user) =>
        user.username.toLowerCase() === username.toLowerCase()
    );

    if (usernameExists) {
      setError("Username sudah digunakan.");
      return;
    }

    // User baru
    const newUser: RegisteredUser = {
      name: name.trim(),
      username: username.trim(),
      password,
      role,
    };

    // Tambahkan ke daftar
    const updatedUsers = [
      ...existingUsers,
      newUser,
    ];

    // SIMPAN KE LOCAL STORAGE
    localStorage.setItem(
      "registeredUsers",
      JSON.stringify(updatedUsers)
    );

    console.log("User berhasil disimpan:", newUser);

    setSuccess(
      "Pendaftaran berhasil! Silakan masuk menggunakan akun Anda."
    );

    // Kosongkan form
    setName("");
    setUsername("");
    setPassword("");

    // Tunggu sebentar lalu ke login
    setTimeout(() => {
      router.push("/login");
    }, 1200);
  }

  return (
    <main className="min-h-screen bg-[#f5f9f8] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md">

        {/* LOGO */}
        <div className="text-center mb-8">

          <div className="inline-flex w-16 h-16 rounded-2xl bg-[#0f766e] text-white items-center justify-center shadow-lg shadow-[#0f766e]/20">
            <HeartPulse size={32} />
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mt-5">
            SEHAT SEKOLAH
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Sistem Informasi Kesehatan Sekolah
          </p>

        </div>

        {/* CARD */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/40 p-7">

          <div className="mb-7">

            <h2 className="text-xl font-bold text-gray-900">
              Buat Akun
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Daftarkan akun Guru atau Petugas MBG
            </p>

          </div>

          <form
            onSubmit={handleRegister}
            className="space-y-5"
          >

            {/* NAMA */}
            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nama Lengkap
              </label>

              <div className="relative">

                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masukkan nama lengkap"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 outline-none text-sm transition focus:border-[#0f766e] focus:ring-2 focus:ring-[#0f766e]/10"
                />

              </div>

            </div>

            {/* USERNAME */}
            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Username
              </label>

              <div className="relative">

                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 outline-none text-sm transition focus:border-[#0f766e] focus:ring-2 focus:ring-[#0f766e]/10"
                />

              </div>

            </div>

            {/* PASSWORD */}
            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">

                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full pl-11 pr-12 py-3.5 rounded-xl bg-gray-50 border border-gray-200 outline-none text-sm transition focus:border-[#0f766e] focus:ring-2 focus:ring-[#0f766e]/10"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>

            </div>

            {/* ROLE */}
            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Daftar Sebagai
              </label>

              <div className="grid grid-cols-2 gap-3">

                {/* GURU */}
                <button
                  type="button"
                  onClick={() => setRole("GURU")}
                  className={`p-4 rounded-xl border text-left transition ${
                    role === "GURU"
                      ? "border-[#0f766e] bg-[#f0fdfa] ring-2 ring-[#0f766e]/10"
                      : "border-gray-200 bg-gray-50 hover:border-gray-300"
                  }`}
                >

                  <User
                    size={22}
                    className={
                      role === "GURU"
                        ? "text-[#0f766e]"
                        : "text-gray-400"
                    }
                  />

                  <p className="font-semibold text-sm mt-2 text-gray-800">
                    Guru
                  </p>

                  <p className="text-xs text-gray-400 mt-1">
                    Pemeriksaan siswa
                  </p>

                </button>

                {/* MBG */}
                <button
                  type="button"
                  onClick={() => setRole("MBG")}
                  className={`p-4 rounded-xl border text-left transition ${
                    role === "MBG"
                      ? "border-[#0f766e] bg-[#f0fdfa] ring-2 ring-[#0f766e]/10"
                      : "border-gray-200 bg-gray-50 hover:border-gray-300"
                  }`}
                >

                  <BriefcaseMedical
                    size={22}
                    className={
                      role === "MBG"
                        ? "text-[#0f766e]"
                        : "text-gray-400"
                    }
                  />

                  <p className="font-semibold text-sm mt-2 text-gray-800">
                    Petugas MBG
                  </p>

                  <p className="text-xs text-gray-400 mt-1">
                    Input menu MBG
                  </p>

                </button>

              </div>

            </div>

            {/* ERROR */}
            {error && (
              <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* SUCCESS */}
            {success && (
              <div className="rounded-xl bg-green-50 border border-green-100 px-4 py-3 text-sm text-green-600">
                {success}
              </div>
            )}

            {/* REGISTER */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#0f766e] hover:bg-[#0b5f59] text-white font-semibold text-sm transition shadow-lg shadow-[#0f766e]/20"
            >
              <UserPlus size={18} />
              Daftar Akun
            </button>

          </form>

          {/* LOGIN */}
          <div className="text-center mt-6 pt-6 border-t border-gray-100">

            <p className="text-sm text-gray-500">
              Sudah memiliki akun?
            </p>

            <button
              onClick={() => router.push("/login")}
              className="mt-1 text-sm font-semibold text-[#0f766e] hover:underline"
            >
              Kembali ke Login
            </button>

          </div>

        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          © 2026 SEHAT SEKOLAH
        </p>

      </div>

    </main>
  );
}