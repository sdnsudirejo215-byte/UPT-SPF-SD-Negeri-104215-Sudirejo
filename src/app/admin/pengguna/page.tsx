"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import DashboardLayout from "../../components/dashboard/DashboardLayout";

import {
  CheckCircle2,
  ChevronDown,
  FileSpreadsheet,
  KeyRound,
  Pencil,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  UserCheck,
  UserPlus,
  Users,
  X,
  XCircle,
} from "lucide-react";

import * as XLSX from "xlsx";

/* =====================================================
   TYPE
===================================================== */

type Role = "ADMIN" | "GURU" | "MBG";

type UserStatus =
  | "AKTIF"
  | "MENUNGGU"
  | "DITOLAK"
  | "NONAKTIF";

interface UserData {
  id: string;

  nama: string;

  username: string;

  email: string;

  role: Role;

  status: UserStatus;

  password: string;

  createdAt: string;

  nip: string;

  nuptk: string;

  jabatan: string;
}

/* =====================================================
   STORAGE KEY
===================================================== */

const USERS_KEY = "registeredUsers";

const CURRENT_USER_KEY = "currentUser";

const ROLE_KEY = "role";

/* =====================================================
   DEFAULT PASSWORD
===================================================== */

const DEFAULT_GURU_PASSWORD = "Guru@12345";

const DEFAULT_MBG_PASSWORD = "Mbg@12345";

/* =====================================================
   GENERATE ID
===================================================== */

function generateId(): string {
  return `user-${Date.now()}-${Math.random()
    .toString(36)
    .substring(2, 10)}`;
}

/* =====================================================
   SAFE STRING
===================================================== */

function safeString(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }

  if (typeof value === "string") {
    return value.trim();
  }

  if (typeof value === "number") {
    return String(value).trim();
  }

  return String(value).trim();
}

/* =====================================================
   NORMALIZE ROLE
===================================================== */

function normalizeRole(value: unknown): Role {
  const role = safeString(value).toUpperCase();

  if (role === "ADMIN") {
    return "ADMIN";
  }

  if (role === "MBG") {
    return "MBG";
  }

  return "GURU";
}

/* =====================================================
   NORMALIZE STATUS
===================================================== */

function normalizeStatus(value: unknown): UserStatus {
  const status = safeString(value).toUpperCase();

  if (status === "AKTIF") {
    return "AKTIF";
  }

  if (status === "DITOLAK") {
    return "DITOLAK";
  }

  if (status === "NONAKTIF") {
    return "NONAKTIF";
  }

  return "MENUNGGU";
}

/* =====================================================
   NORMALIZE USER
===================================================== */

function normalizeUser(
  value: unknown,
  index: number
): UserData | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const raw = value as Record<string, unknown>;

  const nama =
    safeString(raw.nama) ||
    safeString(raw.name) ||
    safeString(raw.namaLengkap) ||
    "Pengguna";

  const username =
    safeString(raw.username) ||
    safeString(raw.user) ||
    safeString(raw.email) ||
    `user${index + 1}`;

  const email = safeString(raw.email);

  const role = normalizeRole(raw.role);

  const status =
    role === "ADMIN"
      ? "AKTIF"
      : normalizeStatus(raw.status);

  return {
    id:
      safeString(raw.id) ||
      generateId(),

    nama,

    username,

    email,

    role,

    status,

    password:
      safeString(raw.password),

    createdAt:
      safeString(raw.createdAt) ||
      new Date().toISOString(),

    nip:
      safeString(raw.nip),

    nuptk:
      safeString(raw.nuptk),

    jabatan:
      safeString(raw.jabatan),
  };
}

/* =====================================================
   READ USERS
===================================================== */

function readUsers(): UserData[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw =
      localStorage.getItem(USERS_KEY);

    if (!raw) {
      return [];
    }

    const parsed: unknown =
      JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .map((item, index) =>
        normalizeUser(item, index)
      )
      .filter(
        (item): item is UserData =>
          item !== null
      );
  } catch (error) {
    console.error(
      "Gagal membaca registeredUsers:",
      error
    );

    return [];
  }
}

/* =====================================================
   SAVE USERS
===================================================== */

function saveUsers(
  users: UserData[]
): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    const normalized: UserData[] =
      users.map((user, index) => ({
        id:
          safeString(user.id) ||
          `user-${index + 1}`,

        nama:
          safeString(user.nama) ||
          `Pengguna ${index + 1}`,

        username:
          safeString(user.username),

        email:
          safeString(user.email),

        role:
          normalizeRole(user.role),

        status:
          normalizeStatus(user.status),

        password:
          safeString(user.password),

        createdAt:
          safeString(user.createdAt) ||
          new Date().toISOString(),

        nip:
          safeString(user.nip),

        nuptk:
          safeString(user.nuptk),

        jabatan:
          safeString(user.jabatan),
      }));

    localStorage.setItem(
      USERS_KEY,
      JSON.stringify(normalized)
    );

    window.dispatchEvent(
      new CustomEvent(
        "registeredUsersChanged"
      )
    );

    return true;
  } catch (error) {
    console.error(
      "Gagal menyimpan pengguna:",
      error
    );

    return false;
  }
}

/* =====================================================
   NORMALIZE EXCEL HEADER
===================================================== */

function normalizeHeader(
  value: unknown
): string {
  return safeString(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

/* =====================================================
   GET EXCEL VALUE
===================================================== */

function getExcelValue(
  row: Record<string, unknown>,
  names: string[]
): string {
  const normalizedNames =
    names.map(normalizeHeader);

  for (const [key, value] of Object.entries(row)) {
    const normalizedKey =
      normalizeHeader(key);

    if (
      normalizedNames.includes(
        normalizedKey
      )
    ) {
      return safeString(value);
    }
  }

  return "";
}

/* =====================================================
   FIND EXCEL VALUE BY PARTIAL HEADER
===================================================== */

function getExcelValuePartial(
  row: Record<string, unknown>,
  names: string[]
): string {
  const normalizedNames =
    names.map(normalizeHeader);

  for (const [key, value] of Object.entries(row)) {
    const normalizedKey =
      normalizeHeader(key);

    const matched =
      normalizedNames.some(
        (name) =>
          normalizedKey.includes(name) ||
          name.includes(normalizedKey)
      );

    if (matched) {
      const result =
        safeString(value);

      if (result) {
        return result;
      }
    }
  }

  return "";
}

/* =====================================================
   CREATE USERNAME
===================================================== */

function createUsername(
  nama: string,
  nip: string,
  nuptk: string,
  email: string,
  existingUsers: UserData[]
): string {
  let base = "";

  if (nip) {
    base = nip;
  } else if (nuptk) {
    base = nuptk;
  } else if (email) {
    base =
      email
        .split("@")[0]
        ?.trim() || "";
  }

  if (!base) {
    base = nama
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, ".")
      .replace(/^\.+|\.+$/g, "");
  }

  if (!base) {
    base = "guru";
  }

  let username =
    base.toLowerCase();

  let counter = 1;

  while (
    existingUsers.some(
      (user) =>
        user.username.toLowerCase() ===
        username
    )
  ) {
    username =
      `${base.toLowerCase()}${counter}`;

    counter++;
  }

  return username;
}

/* =====================================================
   DEFAULT PASSWORD
===================================================== */

function getDefaultPassword(
  role: Role
): string {
  if (role === "MBG") {
    return DEFAULT_MBG_PASSWORD;
  }

  return DEFAULT_GURU_PASSWORD;
}

/* =====================================================
   PAGE
===================================================== */

export default function PenggunaPage() {
  /* ===================================================
     STATE
  =================================================== */

  const [users, setUsers] =
    useState<UserData[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [uploading, setUploading] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [filterRole, setFilterRole] =
    useState<"SEMUA" | Role>(
      "SEMUA"
    );

  const [
    filterStatus,
    setFilterStatus,
  ] = useState<
    "SEMUA" | UserStatus
  >("SEMUA");

  const [
    message,
    setMessage,
  ] = useState("");

  const [
    messageType,
    setMessageType,
  ] = useState<
    "success" | "error"
  >("success");

  const [
    showUserModal,
    setShowUserModal,
  ] = useState(false);

  const [
    editingUser,
    setEditingUser,
  ] = useState<UserData | null>(
    null
  );

  const [
    formNama,
    setFormNama,
  ] = useState("");

  const [
    formUsername,
    setFormUsername,
  ] = useState("");

  const [
    formEmail,
    setFormEmail,
  ] = useState("");

  const [
    formRole,
    setFormRole,
  ] = useState<"GURU" | "MBG">(
    "GURU"
  );

  const [
    formPassword,
    setFormPassword,
  ] = useState("");

  const [
    formNip,
    setFormNip,
  ] = useState("");

  const [
    formNuptk,
    setFormNuptk,
  ] = useState("");

  const [
    formJabatan,
    setFormJabatan,
  ] = useState("");

  const [
    showPassword,
    setShowPassword,
  ] = useState(false);

  const [
    showPasswordModal,
    setShowPasswordModal,
  ] = useState(false);

  const [
    generatedAccounts,
    setGeneratedAccounts,
  ] = useState<UserData[]>([]);

  const [
    resetUser,
    setResetUser,
  ] = useState<UserData | null>(
    null
  );

  const [
    resetPasswordValue,
    setResetPasswordValue,
  ] = useState("");

  const fileInputRef =
    useRef<HTMLInputElement | null>(
      null
    );

  /* ===================================================
     LOAD USERS
  =================================================== */

  const loadUsers =
    useCallback(() => {
      if (
        typeof window ===
        "undefined"
      ) {
        return;
      }

      const usersFromStorage =
        readUsers();

      setUsers(
        usersFromStorage
      );

      setLoading(false);
    }, []);

  /* ===================================================
     INITIAL LOAD
  =================================================== */

  useEffect(() => {
    const timer =
      window.setTimeout(() => {
        loadUsers();
      }, 0);

    return () => {
      window.clearTimeout(
        timer
      );
    };
  }, [loadUsers]);

  /* ===================================================
     STORAGE EVENT
  =================================================== */

  useEffect(() => {
    const handleChange =
      () => {
        loadUsers();
      };

    window.addEventListener(
      "storage",
      handleChange
    );

    window.addEventListener(
      "registeredUsersChanged",
      handleChange
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleChange
      );

      window.removeEventListener(
        "registeredUsersChanged",
        handleChange
      );
    };
  }, [loadUsers]);

  /* ===================================================
     MESSAGE
  =================================================== */

  const showMessage = useCallback(
    (
      text: string,
      type: "success" | "error"
    ) => {
      setMessage(text);

      setMessageType(type);

      window.setTimeout(() => {
        setMessage("");
      }, 5000);
    },
    []
  );

  /* ===================================================
     OPEN ADD USER
  =================================================== */

  const openAddUser = () => {
    setEditingUser(null);

    setFormNama("");

    setFormUsername("");

    setFormEmail("");

    setFormRole("GURU");

    setFormPassword("");

    setFormNip("");

    setFormNuptk("");

    setFormJabatan("");

    setShowPassword(false);

    setShowUserModal(true);
  };

  /* ===================================================
     OPEN EDIT USER
  =================================================== */

  const openEditUser = (
    user: UserData
  ) => {
    if (user.role === "ADMIN") {
      showMessage(
        "Akun Administrator tidak dapat diedit dari halaman ini.",
        "error"
      );

      return;
    }

    setEditingUser(user);

    setFormNama(
      user.nama
    );

    setFormUsername(
      user.username
    );

    setFormEmail(
      user.email
    );

    setFormRole(
      user.role === "MBG"
        ? "MBG"
        : "GURU"
    );

    setFormPassword(
      user.password
    );

    setFormNip(
      user.nip
    );

    setFormNuptk(
      user.nuptk
    );

    setFormJabatan(
      user.jabatan
    );

    setShowPassword(false);

    setShowUserModal(true);
  };

  /* ===================================================
     CLOSE USER MODAL
  =================================================== */

  const closeUserModal = () => {
    setShowUserModal(false);

    setEditingUser(null);
  };

  /* ===================================================
     SAVE USER
  =================================================== */

  const handleSaveUser = () => {
    const nama =
      formNama.trim();

    if (!nama) {
      showMessage(
        "Nama pengguna wajib diisi.",
        "error"
      );

      return;
    }

    let username =
      formUsername
        .trim()
        .toLowerCase();

    const email =
      formEmail.trim();

    const nip =
      formNip.trim();

    const nuptk =
      formNuptk.trim();

    const jabatan =
      formJabatan.trim();

    const password =
      formPassword.trim() ||
      getDefaultPassword(
        formRole
      );

    const currentUsers =
      readUsers();

    /* ================================================
       USERNAME OTOMATIS
    ================================================= */

    if (!username) {
      username =
        createUsername(
          nama,
          nip,
          nuptk,
          email,
          currentUsers.filter(
            (user) =>
              user.id !==
              editingUser?.id
          )
        );
    }

    /* ================================================
       CEK USERNAME
    ================================================= */

    const usernameExists =
      currentUsers.some(
        (user) =>
          user.id !==
            editingUser?.id &&
          user.username
            .toLowerCase() ===
            username
      );

    if (usernameExists) {
      showMessage(
        `Username "${username}" sudah digunakan.`,
        "error"
      );

      return;
    }

    /* ================================================
       CEK EMAIL
    ================================================= */

    if (email) {
      const emailExists =
        currentUsers.some(
          (user) =>
            user.id !==
              editingUser?.id &&
            user.email &&
            user.email
              .toLowerCase() ===
              email.toLowerCase()
        );

      if (emailExists) {
        showMessage(
          `Email "${email}" sudah digunakan.`,
          "error"
        );

        return;
      }
    }

    /* ================================================
       EDIT
    ================================================= */

    if (editingUser) {
      const updated: UserData[] =
        currentUsers.map(
          (user): UserData => {
            if (
              user.id !==
              editingUser.id
            ) {
              return user;
            }

            return {
              ...user,

              nama,

              username,

              email,

              role: formRole,

              password,

              nip,

              nuptk,

              jabatan,
            };
          }
        );

      if (
        !saveUsers(updated)
      ) {
        showMessage(
          "Data pengguna gagal diperbarui.",
          "error"
        );

        return;
      }

      setUsers(updated);

      closeUserModal();

      showMessage(
        "Data pengguna berhasil diperbarui.",
        "success"
      );

      return;
    }

    /* ================================================
       USER BARU
    ================================================= */

    const newUser: UserData = {
      id: generateId(),

      nama,

      username,

      email,

      role: formRole,

      status: "AKTIF",

      password,

      createdAt:
        new Date().toISOString(),

      nip,

      nuptk,

      jabatan,
    };

    const updated: UserData[] = [
      ...currentUsers,
      newUser,
    ];

    if (!saveUsers(updated)) {
      showMessage(
        "Akun baru gagal dibuat.",
        "error"
      );

      return;
    }

    setUsers(updated);

    closeUserModal();

    setGeneratedAccounts([
      newUser,
    ]);

    setShowPasswordModal(true);

    showMessage(
      `Akun ${nama} berhasil dibuat dan langsung aktif.`,
      "success"
    );
  };

  /* ===================================================
     UPLOAD DAPODIK
  =================================================== */

  const handleUploadDapodik =
    async (
      event: React.ChangeEvent<HTMLInputElement>
    ) => {
      const file =
        event.target.files?.[0];

      if (!file) {
        return;
      }

      setUploading(true);

      try {
        const buffer =
          await file.arrayBuffer();

        const workbook =
          XLSX.read(buffer, {
            type: "array",
            cellDates: true,
          });

        if (
          workbook.SheetNames
            .length === 0
        ) {
          throw new Error(
            "Tidak ada sheet pada file Dapodik."
          );
        }

        const currentUsers =
          readUsers();

        const workingUsers: UserData[] =
          [...currentUsers];

        const importedUsers: UserData[] =
          [];

        let skipped = 0;

        /* ==============================================
           BACA SEMUA SHEET
        ============================================== */

        for (const sheetName of workbook.SheetNames) {
          const sheet =
            workbook.Sheets[
              sheetName
            ];

          if (!sheet) {
            continue;
          }

          const rows =
            XLSX.utils.sheet_to_json<
              Record<
                string,
                unknown
              >
            >(sheet, {
              defval: "",
              raw: false,
              blankrows: false,
            });

          /* ============================================
             LOOP SEMUA BARIS
          ============================================ */

          for (
            let index = 0;
            index < rows.length;
            index++
          ) {
            const row =
              rows[index];

            let nama =
              getExcelValue(
                row,
                [
                  "nama",
                  "namatendik",
                  "namaguru",
                  "namapendidik",
                  "namalengkap",
                  "namaptk",
                  "nama ptkk",
                  "nama gtk",
                ]
              );

            if (!nama) {
              nama =
                getExcelValuePartial(
                  row,
                  [
                    "nama",
                    "namaguru",
                    "namaptk",
                    "namapendidik",
                  ]
                );
            }

            const nip =
              getExcelValuePartial(
                row,
                [
                  "nip",
                ]
              );

            const nuptk =
              getExcelValuePartial(
                row,
                [
                  "nuptk",
                ]
              );

            const email =
              getExcelValuePartial(
                row,
                [
                  "email",
                  "emailptk",
                  "emailguru",
                ]
              );

            const jabatan =
              getExcelValuePartial(
                row,
                [
                  "jabatan",
                  "jabatantendik",
                  "jabatanptk",
                  "jenisptk",
                ]
              );

            const jenisPtk =
              getExcelValuePartial(
                row,
                [
                  "jenisptk",
                  "jenis ptk",
                  "jenisgtk",
                  "peranptk",
                ]
              );

            /* ==========================================
               BARIS KOSONG
            ========================================== */

            if (!nama) {
              skipped++;
              continue;
            }

            /* ==========================================
               HINDARI BARIS HEADER
            ========================================== */

            const namaLower =
              nama
                .toLowerCase()
                .trim();

            if (
              namaLower === "nama" ||
              namaLower ===
                "nama lengkap" ||
              namaLower ===
                "nama tendik" ||
              namaLower ===
                "nama guru" ||
              namaLower ===
                "nama ptk"
            ) {
              skipped++;
              continue;
            }

            /* ==========================================
               HANYA GURU/TENDIK
            ========================================== */

            const jenisLower =
              jenisPtk
                .toLowerCase()
                .trim();

            const isNonGuru =
              jenisLower.includes(
                "penjaga"
              ) ||
              jenisLower.includes(
                "operator"
              ) ||
              jenisLower.includes(
                "administrasi"
              ) ||
              jenisLower.includes(
                "tata usaha"
              );

            /*
             * Jangan membuang data hanya karena
             * kolom jenis PTK tidak tersedia.
             *
             * Kalau ada nama, tetap kita masukkan.
             */
            if (
              isNonGuru &&
              !nip &&
              !nuptk
            ) {
              skipped++;
              continue;
            }

            /* ==========================================
               DUPLIKAT NIP
            ========================================== */

            const duplicateNip =
              nip &&
              workingUsers.some(
                (user) =>
                  user.nip &&
                  user.nip ===
                    nip
              );

            if (
              duplicateNip
            ) {
              skipped++;
              continue;
            }

            /* ==========================================
               DUPLIKAT NUPTK
            ========================================== */

            const duplicateNuptk =
              nuptk &&
              workingUsers.some(
                (user) =>
                  user.nuptk &&
                  user.nuptk ===
                    nuptk
              );

            if (
              duplicateNuptk
            ) {
              skipped++;
              continue;
            }

            /* ==========================================
               BUAT USERNAME
            ========================================== */

            const username =
              createUsername(
                nama,
                nip,
                nuptk,
                email,
                workingUsers
              );

            /* ==========================================
               USER BARU
            ========================================== */

            const newUser: UserData =
              {
                id: generateId(),

                nama,

                username,

                email,

                role: "GURU",

                /*
                 * PENTING:
                 * Langsung AKTIF.
                 * Guru hasil upload Dapodik
                 * langsung bisa login.
                 */
                status: "AKTIF",

                /*
                 * PASSWORD DEFAULT
                 */
                password:
                  DEFAULT_GURU_PASSWORD,

                createdAt:
                  new Date().toISOString(),

                nip,

                nuptk,

                jabatan:
                  jabatan ||
                  jenisPtk,
              };

            importedUsers.push(
              newUser
            );

            /*
             * Tambahkan ke workingUsers
             * supaya guru berikutnya tidak
             * mendapatkan username sama.
             */
            workingUsers.push(
              newUser
            );
          }
        }

        /* ==============================================
           TIDAK ADA DATA BARU
        ============================================== */

        if (
          importedUsers.length ===
          0
        ) {
          showMessage(
            `Tidak ada akun guru baru yang dibuat. ${skipped} baris dilewati karena kosong atau sudah terdaftar.`,
            "error"
          );

          return;
        }

        /* ==============================================
           SIMPAN
        ============================================== */

        if (
          !saveUsers(
            workingUsers
          )
        ) {
          showMessage(
            "Data hasil upload gagal disimpan.",
            "error"
          );

          return;
        }

        setUsers(
          workingUsers
        );

        setGeneratedAccounts(
          importedUsers
        );

        setShowPasswordModal(
          true
        );

        showMessage(
          `${importedUsers.length} akun guru berhasil dibuat otomatis. ${skipped} baris dilewati.`,
          "success"
        );
      } catch (error) {
        console.error(
          "Error upload Dapodik:",
          error
        );

        showMessage(
          error instanceof Error
            ? error.message
            : "File Dapodik gagal dibaca.",
          "error"
        );
      } finally {
        setUploading(false);

        if (
          fileInputRef.current
        ) {
          fileInputRef.current.value =
            "";
        }
      }
    };

  /* ===================================================
     RESET PASSWORD
  =================================================== */

  const openResetPassword = (
    user: UserData
  ) => {
    setResetUser(user);

    setResetPasswordValue(
      user.password ||
        getDefaultPassword(
          user.role
        )
    );
  };

  const closeResetPassword =
    () => {
      setResetUser(null);

      setResetPasswordValue(
        ""
      );
    };

  const saveResetPassword =
    () => {
      if (!resetUser) {
        return;
      }

      const password =
        resetPasswordValue.trim();

      if (
        password.length < 6
      ) {
        showMessage(
          "Password minimal 6 karakter.",
          "error"
        );

        return;
      }

      const currentUsers =
        readUsers();

      const updated: UserData[] =
        currentUsers.map(
          (user): UserData => {
            if (
              user.id ===
              resetUser.id
            ) {
              return {
                ...user,
                password,
              };
            }

            return user;
          }
        );

      if (!saveUsers(updated)) {
        showMessage(
          "Password gagal diperbarui.",
          "error"
        );

        return;
      }

      setUsers(updated);

      closeResetPassword();

      showMessage(
        `Password ${resetUser.nama} berhasil diperbarui.`,
        "success"
      );
    };

  /* ===================================================
     TOGGLE STATUS
  =================================================== */

  const toggleStatus = (
    user: UserData
  ) => {
    if (user.role === "ADMIN") {
      showMessage(
        "Akun Administrator tidak dapat dinonaktifkan.",
        "error"
      );

      return;
    }

    const newStatus: UserStatus =
      user.status === "AKTIF"
        ? "NONAKTIF"
        : "AKTIF";

    const updated: UserData[] =
      users.map(
        (item): UserData => {
          if (
            item.id ===
            user.id
          ) {
            return {
              ...item,
              status:
                newStatus,
            };
          }

          return item;
        }
      );

    if (!saveUsers(updated)) {
      showMessage(
        "Status akun gagal diperbarui.",
        "error"
      );

      return;
    }

    setUsers(updated);

    showMessage(
      newStatus === "AKTIF"
        ? `Akun ${user.nama} sekarang aktif.`
        : `Akun ${user.nama} dinonaktifkan.`,
      "success"
    );
  };

  /* ===================================================
     DELETE USER
  =================================================== */

  const deleteUser = (
    user: UserData
  ) => {
    if (user.role === "ADMIN") {
      showMessage(
        "Akun Administrator tidak dapat dihapus.",
        "error"
      );

      return;
    }

    const confirmed =
      window.confirm(
        `Hapus akun ${user.nama}?\n\nUsername: ${user.username}`
      );

    if (!confirmed) {
      return;
    }

    const updated =
      users.filter(
        (item) =>
          item.id !==
          user.id
      );

    if (!saveUsers(updated)) {
      showMessage(
        "Akun gagal dihapus.",
        "error"
      );

      return;
    }

    setUsers(updated);

    showMessage(
      `Akun ${user.nama} berhasil dihapus.`,
      "success"
    );
  };

  /* ===================================================
     FILTERED USERS
  =================================================== */

  const filteredUsers =
    useMemo(() => {
      const keyword =
        search
          .trim()
          .toLowerCase();

      return users.filter(
        (user) => {
          const matchesSearch =
            keyword === "" ||
            user.nama
              .toLowerCase()
              .includes(keyword) ||
            user.username
              .toLowerCase()
              .includes(keyword) ||
            user.email
              .toLowerCase()
              .includes(keyword) ||
            user.nip
              .toLowerCase()
              .includes(keyword) ||
            user.nuptk
              .toLowerCase()
              .includes(keyword) ||
            user.jabatan
              .toLowerCase()
              .includes(keyword);

          const matchesRole =
            filterRole ===
              "SEMUA" ||
            user.role ===
              filterRole;

          const matchesStatus =
            filterStatus ===
              "SEMUA" ||
            user.status ===
              filterStatus;

          return (
            matchesSearch &&
            matchesRole &&
            matchesStatus
          );
        }
      );
    }, [
      users,
      search,
      filterRole,
      filterStatus,
    ]);

  /* ===================================================
     STATISTICS
  =================================================== */

  const totalUsers =
    users.length;

  const totalAdmin =
    users.filter(
      (user) =>
        user.role === "ADMIN"
    ).length;

  const totalGuru =
    users.filter(
      (user) =>
        user.role === "GURU"
    ).length;

  const totalMbg =
    users.filter(
      (user) =>
        user.role === "MBG"
    ).length;

  const totalAktif =
    users.filter(
      (user) =>
        user.status ===
        "AKTIF"
    ).length;

  const totalNonaktif =
    users.filter(
      (user) =>
        user.status ===
        "NONAKTIF"
    ).length;

  /* ===================================================
     ROLE BADGE
  =================================================== */

  const roleBadge = (
    role: Role
  ) => {
    if (role === "ADMIN") {
      return (
        <span className="inline-flex items-center rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
          Administrator
        </span>
      );
    }

    if (role === "GURU") {
      return (
        <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          Guru
        </span>
      );
    }

    return (
      <span className="inline-flex items-center rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
        Petugas MBG
      </span>
    );
  };

  /* ===================================================
     STATUS BADGE
  =================================================== */

  const statusBadge = (
    status: UserStatus
  ) => {
    if (status === "AKTIF") {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <CheckCircle2
            size={14}
          />
          Aktif
        </span>
      );
    }

    if (
      status === "NONAKTIF"
    ) {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          <XCircle size={14} />
          Nonaktif
        </span>
      );
    }

    if (
      status === "DITOLAK"
    ) {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
          Ditolak
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
        Menunggu
      </span>
    );
  };

  /* ===================================================
     RENDER
  =================================================== */

  return (
    <DashboardLayout role="ADMIN">
      <div className="min-h-screen bg-[#f7f9fa]">
        <div className="mx-auto max-w-[1600px]">

          {/* =================================================
              HEADER
          ================================================= */}

          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Users
                    size={23}
                  />
                </div>

                <div>
                  <h1 className="text-2xl font-bold text-slate-900">
                    Pengguna
                  </h1>

                  <p className="text-sm text-slate-500">
                    Kelola akun Guru,
                    Petugas MBG dan
                    Administrator.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">

              {/* FILE */}

              <input
                ref={
                  fileInputRef
                }
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={
                  handleUploadDapodik
                }
                className="hidden"
              />

              {/* UPLOAD DAPODIK */}

              <button
                type="button"
                disabled={
                  uploading
                }
                onClick={() =>
                  fileInputRef.current?.click()
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0d665f] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {uploading ? (
                  <RefreshCw
                    size={17}
                    className="animate-spin"
                  />
                ) : (
                  <Upload
                    size={17}
                  />
                )}

                {uploading
                  ? "Membaca Dapodik..."
                  : "Upload Dapodik"}
              </button>

              {/* TAMBAH USER */}

              <button
                type="button"
                onClick={
                  openAddUser
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-teal-600 bg-white px-4 py-2.5 text-sm font-semibold text-teal-700 shadow-sm transition hover:bg-teal-50"
              >
                <UserPlus
                  size={17}
                />

                Tambah Pengguna
              </button>

              {/* REFRESH */}

              <button
                type="button"
                onClick={
                  loadUsers
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                <RefreshCw
                  size={17}
                />

                Refresh
              </button>
            </div>
          </div>

          {/* =================================================
              INFO
          ================================================= */}

          <div className="mb-6 rounded-2xl border border-teal-200 bg-teal-50 p-5">

            <div className="flex gap-3">
              <FileSpreadsheet
                size={23}
                className="mt-0.5 shrink-0 text-teal-700"
              />

              <div>
                <h2 className="font-bold text-teal-900">
                  Sistem Akun Otomatis Dapodik
                </h2>

                <p className="mt-1 text-sm leading-6 text-teal-800">
                  Upload data Dapodik
                  untuk membuat akun
                  Guru secara otomatis.
                  Sistem membaca seluruh
                  sheet pada file dan
                  menghindari data guru
                  yang sudah terdaftar.
                </p>

                <div className="mt-3 grid gap-2 text-xs text-teal-800 sm:grid-cols-2 lg:grid-cols-4">
                  <span>
                    ✓ Role: Guru
                  </span>

                  <span>
                    ✓ Status: Aktif
                  </span>

                  <span>
                    ✓ Username otomatis
                  </span>

                  <span>
                    ✓ Password: Guru@12345
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              MESSAGE
          ================================================= */}

          {message && (
            <div
              className={`mb-6 flex items-start gap-3 rounded-xl border px-4 py-3 ${
                messageType ===
                "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-red-200 bg-red-50 text-red-800"
              }`}
            >
              {messageType ===
              "success" ? (
                <CheckCircle2
                  size={20}
                />
              ) : (
                <XCircle
                  size={20}
                />
              )}

              <p className="text-sm font-medium">
                {message}
              </p>
            </div>
          )}

          {/* =================================================
              STATISTICS
          ================================================= */}

          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-6">

            {/* TOTAL */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Total
                  </p>

                  <p className="mt-2 text-3xl font-bold text-slate-900">
                    {totalUsers}
                  </p>
                </div>

                <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                  <Users size={22} />
                </div>
              </div>
            </div>

            {/* ADMIN */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Admin
                  </p>

                  <p className="mt-2 text-3xl font-bold text-slate-900">
                    {totalAdmin}
                  </p>
                </div>

                <div className="rounded-xl bg-purple-50 p-3 text-purple-700">
                  <ShieldCheck
                    size={22}
                  />
                </div>
              </div>
            </div>

            {/* GURU */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Guru
                  </p>

                  <p className="mt-2 text-3xl font-bold text-slate-900">
                    {totalGuru}
                  </p>
                </div>

                <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                  <UserCheck
                    size={22}
                  />
                </div>
              </div>
            </div>

            {/* MBG */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Petugas MBG
                  </p>

                  <p className="mt-2 text-3xl font-bold text-slate-900">
                    {totalMbg}
                  </p>
                </div>

                <div className="rounded-xl bg-orange-50 p-3 text-orange-700">
                  <Users size={22} />
                </div>
              </div>
            </div>

            {/* AKTIF */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Aktif
                  </p>

                  <p className="mt-2 text-3xl font-bold text-emerald-600">
                    {totalAktif}
                  </p>
                </div>

                <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                  <CheckCircle2
                    size={22}
                  />
                </div>
              </div>
            </div>

            {/* NONAKTIF */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Nonaktif
                  </p>

                  <p className="mt-2 text-3xl font-bold text-slate-500">
                    {totalNonaktif}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-100 p-3 text-slate-600">
                  <XCircle size={22} />
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              FILTER
          ================================================= */}

          <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

            <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_220px_220px]">

              {/* SEARCH */}

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) =>
                    setSearch(
                      event.target.value
                    )
                  }
                  placeholder="Cari nama, username, NIP, NUPTK..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100"
                />
              </div>

              {/* ROLE */}

              <div className="relative">
                <select
                  value={
                    filterRole
                  }
                  onChange={(
                    event
                  ) =>
                    setFilterRole(
                      event.target
                        .value as
                        | "SEMUA"
                        | Role
                    )
                  }
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 pr-10 text-sm outline-none focus:border-teal-500"
                >
                  <option value="SEMUA">
                    Semua Role
                  </option>

                  <option value="ADMIN">
                    Administrator
                  </option>

                  <option value="GURU">
                    Guru
                  </option>

                  <option value="MBG">
                    Petugas MBG
                  </option>
                </select>

                <ChevronDown
                  size={17}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>

              {/* STATUS */}

              <div className="relative">
                <select
                  value={
                    filterStatus
                  }
                  onChange={(
                    event
                  ) =>
                    setFilterStatus(
                      event.target
                        .value as
                        | "SEMUA"
                        | UserStatus
                    )
                  }
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 pr-10 text-sm outline-none focus:border-teal-500"
                >
                  <option value="SEMUA">
                    Semua Status
                  </option>

                  <option value="AKTIF">
                    Aktif
                  </option>

                  <option value="NONAKTIF">
                    Nonaktif
                  </option>

                  <option value="MENUNGGU">
                    Menunggu
                  </option>

                  <option value="DITOLAK">
                    Ditolak
                  </option>
                </select>

                <ChevronDown
                  size={17}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>
            </div>
          </div>

          {/* =================================================
              TABLE
          ================================================= */}

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1350px]">

                <thead className="border-b border-slate-200 bg-slate-50">
                  <tr>

                    <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                      Pengguna
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                      Username
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                      Password
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                      NIP / NUPTK
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                      Role
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                      Status
                    </th>

                    <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                      Aksi
                    </th>

                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  {loading ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-5 py-12 text-center"
                      >
                        <RefreshCw
                          size={25}
                          className="mx-auto animate-spin text-teal-600"
                        />

                        <p className="mt-3 text-sm text-slate-500">
                          Memuat data pengguna...
                        </p>
                      </td>
                    </tr>
                  ) : filteredUsers.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-5 py-12 text-center"
                      >
                        <Users
                          size={42}
                          className="mx-auto text-slate-300"
                        />

                        <p className="mt-3 font-semibold text-slate-600">
                          Data pengguna tidak ditemukan
                        </p>

                        <p className="mt-1 text-sm text-slate-400">
                          Belum ada akun
                          yang sesuai
                          dengan pencarian.
                        </p>
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map(
                      (user) => (
                        <tr
                          key={
                            user.id
                          }
                          className="transition hover:bg-slate-50"
                        >

                          {/* USER */}

                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">

                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 font-bold text-teal-700">
                                {user.nama
                                  .charAt(
                                    0
                                  )
                                  .toUpperCase()}
                              </div>

                              <div>
                                <p className="font-semibold text-slate-800">
                                  {user.nama}
                                </p>

                                <p className="text-xs text-slate-400">
                                  {user.email ||
                                    "-"}
                                </p>

                                {user.jabatan && (
                                  <p className="mt-0.5 text-xs text-slate-400">
                                    {
                                      user.jabatan
                                    }
                                  </p>
                                )}
                              </div>
                            </div>
                          </td>

                          {/* USERNAME */}

                          <td className="px-5 py-4">
                            <span className="rounded-lg bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-700">
                              {
                                user.username
                              }
                            </span>
                          </td>

                          {/* PASSWORD */}

                          <td className="px-5 py-4">
                            <span className="rounded-lg bg-amber-50 px-3 py-1.5 font-mono text-sm font-semibold text-amber-700">
                              {
                                user.password ||
                                "-"
                              }
                            </span>
                          </td>

                          {/* NIP */}

                          <td className="px-5 py-4">
                            <div className="text-sm">

                              {user.nip && (
                                <p className="font-medium text-slate-700">
                                  NIP:{" "}
                                  {
                                    user.nip
                                  }
                                </p>
                              )}

                              {user.nuptk && (
                                <p className="text-xs text-slate-400">
                                  NUPTK:{" "}
                                  {
                                    user.nuptk
                                  }
                                </p>
                              )}

                              {!user.nip &&
                                !user.nuptk && (
                                  <span className="text-slate-400">
                                    -
                                  </span>
                                )}
                            </div>
                          </td>

                          {/* ROLE */}

                          <td className="px-5 py-4">
                            {roleBadge(
                              user.role
                            )}
                          </td>

                          {/* STATUS */}

                          <td className="px-5 py-4">
                            {statusBadge(
                              user.status
                            )}
                          </td>

                          {/* ACTION */}

                          <td className="px-5 py-4">
                            <div className="flex justify-end gap-2">

                              {user.role !==
                                "ADMIN" && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      openEditUser(
                                        user
                                      )
                                    }
                                    title="Edit pengguna"
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700"
                                  >
                                    <Pencil
                                      size={
                                        15
                                      }
                                    />

                                    Edit
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      openResetPassword(
                                        user
                                      )
                                    }
                                    title="Reset password"
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                                  >
                                    <KeyRound
                                      size={
                                        15
                                      }
                                    />

                                    Password
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      toggleStatus(
                                        user
                                      )
                                    }
                                    className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                                      user.status ===
                                      "AKTIF"
                                        ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                                        : "bg-emerald-600 text-white hover:bg-emerald-700"
                                    }`}
                                  >
                                    {user.status ===
                                    "AKTIF"
                                      ? "Nonaktifkan"
                                      : "Aktifkan"}
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      deleteUser(
                                        user
                                      )
                                    }
                                    title="Hapus akun"
                                    className="inline-flex items-center justify-center rounded-lg bg-red-50 px-3 py-2 text-red-600 transition hover:bg-red-100"
                                  >
                                    <Trash2
                                      size={
                                        15
                                      }
                                    />
                                  </button>
                                </>
                              )}

                              {user.role ===
                                "ADMIN" && (
                                <span className="text-xs font-medium text-slate-400">
                                  Akun sistem
                                </span>
                              )}

                            </div>
                          </td>

                        </tr>
                      )
                    )
                  )}

                </tbody>
              </table>
            </div>

            {/* TABLE FOOTER */}

            <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">

              <div className="flex flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">

                <span>
                  Menampilkan{" "}
                  <strong className="text-slate-700">
                    {
                      filteredUsers.length
                    }
                  </strong>{" "}
                  dari{" "}
                  <strong className="text-slate-700">
                    {users.length}
                  </strong>{" "}
                  pengguna
                </span>

                <span className="font-medium text-teal-700">
                  Password Dapodik:
                  {" "}
                  <strong>
                    {
                      DEFAULT_GURU_PASSWORD
                    }
                  </strong>
                </span>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================
          ADD / EDIT USER MODAL
      =================================================== */}

      {showUserModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">

          <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* HEADER */}

            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {editingUser
                    ? "Edit Pengguna"
                    : "Tambah Pengguna"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {editingUser
                    ? "Perbarui data akun pengguna."
                    : "Buat akun Guru atau Petugas MBG baru."}
                </p>
              </div>

              <button
                type="button"
                onClick={
                  closeUserModal
                }
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            {/* BODY */}

            <div className="max-h-[70vh] overflow-y-auto px-6 py-6">

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* NAMA */}

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Nama Lengkap
                  </label>

                  <input
                    value={formNama}
                    onChange={(event) =>
                      setFormNama(
                        event.target.value
                      )
                    }
                    placeholder="Nama lengkap guru/petugas"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />
                </div>

                {/* ROLE */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Role
                  </label>

                  <div className="relative">
                    <select
                      value={
                        formRole
                      }
                      onChange={(
                        event
                      ) =>
                        setFormRole(
                          event.target
                            .value as
                            | "GURU"
                            | "MBG"
                        )
                      }
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 pr-10 text-sm outline-none focus:border-teal-500"
                    >
                      <option value="GURU">
                        Guru
                      </option>

                      <option value="MBG">
                        Petugas MBG
                      </option>
                    </select>

                    <ChevronDown
                      size={17}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>
                </div>

                {/* USERNAME */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Username
                  </label>

                  <input
                    value={
                      formUsername
                    }
                    onChange={(event) =>
                      setFormUsername(
                        event.target.value
                      )
                    }
                    placeholder="Kosongkan untuk otomatis"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />

                  <p className="mt-1 text-xs text-slate-400">
                    Jika kosong,
                    sistem membuat
                    username otomatis.
                  </p>
                </div>

                {/* EMAIL */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Email
                  </label>

                  <input
                    type="email"
                    value={
                      formEmail
                    }
                    onChange={(event) =>
                      setFormEmail(
                        event.target.value
                      )
                    }
                    placeholder="email@sekolah.sch.id"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />
                </div>

                {/* PASSWORD */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Password
                  </label>

                  <div className="relative">
                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      value={
                        formPassword
                      }
                      onChange={(
                        event
                      ) =>
                        setFormPassword(
                          event.target.value
                        )
                      }
                      placeholder={
                        getDefaultPassword(
                          formRole
                        )
                      }
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-12 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(
                          (value) =>
                            !value
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-700"
                    >
                      {showPassword
                        ? "Sembunyi"
                        : "Lihat"}
                    </button>
                  </div>

                  <p className="mt-1 text-xs text-slate-400">
                    Jika kosong:
                    {" "}
                    <strong>
                      {
                        getDefaultPassword(
                          formRole
                        )
                      }
                    </strong>
                  </p>
                </div>

                {/* NIP */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    NIP
                  </label>

                  <input
                    value={formNip}
                    onChange={(event) =>
                      setFormNip(
                        event.target.value
                      )
                    }
                    placeholder="NIP"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />
                </div>

                {/* NUPTK */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    NUPTK
                  </label>

                  <input
                    value={
                      formNuptk
                    }
                    onChange={(event) =>
                      setFormNuptk(
                        event.target.value
                      )
                    }
                    placeholder="NUPTK"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />
                </div>

                {/* JABATAN */}

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Jabatan
                  </label>

                  <input
                    value={
                      formJabatan
                    }
                    onChange={(event) =>
                      setFormJabatan(
                        event.target.value
                      )
                    }
                    placeholder="Guru Kelas / Guru Mapel / Petugas MBG"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />
                </div>

              </div>

              {/* INFO */}

              <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
                <strong>
                  Akun langsung aktif.
                </strong>
                {" "}
                Pengguna dapat langsung
                login menggunakan
                username dan password
                yang dibuat di sini.
              </div>
            </div>

            {/* FOOTER */}

            <div className="flex justify-end gap-3 border-t border-slate-200 px-6 py-5">

              <button
                type="button"
                onClick={
                  closeUserModal
                }
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={
                  handleSaveUser
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0d665f]"
              >
                <CheckCircle2
                  size={17}
                />

                {editingUser
                  ? "Simpan Perubahan"
                  : "Buat Akun"}
              </button>

            </div>
          </div>
        </div>
      )}

      {/* ===================================================
          GENERATED PASSWORD MODAL
      =================================================== */}

      {showPasswordModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">

          <div className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* HEADER */}

            <div className="border-b border-slate-200 px-6 py-5">

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <KeyRound
                      size={22}
                    />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Akun Berhasil Dibuat
                    </h2>

                    <p className="text-sm text-slate-500">
                      Simpan username dan
                      password berikut.
                    </p>
                  </div>

                </div>

                <button
                  type="button"
                  onClick={() =>
                    setShowPasswordModal(
                      false
                    )
                  }
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                >
                  <X size={20} />
                </button>

              </div>
            </div>

            {/* BODY */}

            <div className="max-h-[60vh] overflow-y-auto p-6">

              <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4">

                <p className="text-sm font-bold text-amber-900">
                  Password default Guru:
                </p>

                <p className="mt-1 font-mono text-lg font-bold text-amber-700">
                  {
                    DEFAULT_GURU_PASSWORD
                  }
                </p>

              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200">

                <table className="w-full min-w-[650px]">

                  <thead className="bg-slate-50">

                    <tr>

                      <th className="px-4 py-3 text-left text-xs font-bold uppercase text-slate-500">
                        Nama
                      </th>

                      <th className="px-4 py-3 text-left text-xs font-bold uppercase text-slate-500">
                        Role
                      </th>

                      <th className="px-4 py-3 text-left text-xs font-bold uppercase text-slate-500">
                        Username
                      </th>

                      <th className="px-4 py-3 text-left text-xs font-bold uppercase text-slate-500">
                        Password
                      </th>

                    </tr>

                  </thead>

                  <tbody className="divide-y divide-slate-100">

                    {generatedAccounts.map(
                      (user) => (
                        <tr
                          key={
                            user.id
                          }
                        >

                          <td className="px-4 py-3">

                            <p className="font-semibold text-slate-800">
                              {
                                user.nama
                              }
                            </p>

                            {user.nip && (
                              <p className="text-xs text-slate-400">
                                NIP:{" "}
                                {
                                  user.nip
                                }
                              </p>
                            )}

                          </td>

                          <td className="px-4 py-3">
                            {roleBadge(
                              user.role
                            )}
                          </td>

                          <td className="px-4 py-3">

                            <span className="rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-sm font-semibold text-slate-700">
                              {
                                user.username
                              }
                            </span>

                          </td>

                          <td className="px-4 py-3">

                            <span className="rounded-lg bg-amber-50 px-3 py-1.5 font-mono text-sm font-bold text-amber-700">
                              {
                                user.password
                              }
                            </span>

                          </td>

                        </tr>
                      )
                    )}

                  </tbody>

                </table>
              </div>

              <p className="mt-4 text-xs leading-5 text-slate-500">
                Data akun disimpan pada
                penyimpanan aplikasi
                browser. Untuk aplikasi
                produksi, password
                sebaiknya disimpan secara
                aman di server/database
                dan tidak ditampilkan
                secara permanen.
              </p>

            </div>

            {/* FOOTER */}

            <div className="flex justify-end border-t border-slate-200 px-6 py-5">

              <button
                type="button"
                onClick={() => {
                  setShowPasswordModal(
                    false
                  );

                  setGeneratedAccounts(
                    []
                  );
                }}
                className="rounded-xl bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0d665f]"
              >
                Selesai
              </button>

            </div>

          </div>
        </div>
      )}

      {/* ===================================================
          RESET PASSWORD MODAL
      =================================================== */}

      {resetUser && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">

          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">

            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Reset Password
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {
                    resetUser.nama
                  }
                </p>
              </div>

              <button
                type="button"
                onClick={
                  closeResetPassword
                }
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>

            </div>

            <div className="space-y-5 px-6 py-6">

              <div className="rounded-xl bg-slate-50 p-4">

                <p className="text-xs uppercase tracking-wide text-slate-400">
                  Username
                </p>

                <p className="mt-1 font-mono font-bold text-slate-800">
                  {
                    resetUser.username
                  }
                </p>

              </div>

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password Baru
                </label>

                <input
                  type="text"
                  value={
                    resetPasswordValue
                  }
                  onChange={(
                    event
                  ) =>
                    setResetPasswordValue(
                      event.target
                        .value
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 font-mono text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />

                <p className="mt-2 text-xs text-slate-400">
                  Minimal 6 karakter.
                </p>

              </div>

            </div>

            <div className="flex justify-end gap-3 border-t border-slate-200 px-6 py-5">

              <button
                type="button"
                onClick={
                  closeResetPassword
                }
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={
                  saveResetPassword
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0d665f]"
              >
                <KeyRound
                  size={17}
                />

                Simpan Password
              </button>

            </div>

          </div>
        </div>
      )}
    </DashboardLayout>
  );
}