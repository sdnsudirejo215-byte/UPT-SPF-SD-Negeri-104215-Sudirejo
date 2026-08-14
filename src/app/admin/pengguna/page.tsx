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
  Check,
  CheckCircle2,
  ChevronDown,
  FileSpreadsheet,
  KeyRound,
  RefreshCw,
  Search,
  ShieldCheck,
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
  createdAt?: string;

  /* Data tambahan Tendik */
  nip?: string;
  nuptk?: string;
  jabatan?: string;
}

/* =====================================================
   LOCAL STORAGE
===================================================== */

const USERS_KEY = "registeredUsers";
const CURRENT_USER_KEY = "currentUser";
const ROLE_KEY = "role";

/* =====================================================
   HELPER
===================================================== */

function generateId(): string {
  return `user-${Date.now()}-${Math.random()
    .toString(36)
    .substring(2, 9)}`;
}

function safeString(value: unknown): string {
  if (typeof value === "string") {
    return value.trim();
  }

  if (typeof value === "number") {
    return String(value);
  }

  return "";
}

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
    `user-${index + 1}`;

  const email = safeString(raw.email);

  const role = normalizeRole(raw.role);

  const status: UserStatus =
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

function readUsersFromStorage(): UserData[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw =
      localStorage.getItem(
        USERS_KEY
      );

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
        normalizeUser(
          item,
          index
        )
      )
      .filter(
        (
          item
        ): item is UserData =>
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

function saveUsersToStorage(
  users: UserData[]
): boolean {
  if (
    typeof window ===
    "undefined"
  ) {
    return false;
  }

  try {
    const normalizedUsers =
      users.map(
        (user, index) => ({
          ...user,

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
            normalizeRole(
              user.role
            ),

          status:
            user.role === "ADMIN"
              ? "AKTIF"
              : normalizeStatus(
                  user.status
                ),

          password:
            safeString(
              user.password
            ),

          createdAt:
            safeString(
              user.createdAt
            ) ||
            new Date().toISOString(),

          nip:
            safeString(user.nip),

          nuptk:
            safeString(user.nuptk),

          jabatan:
            safeString(
              user.jabatan
            ),
        })
      );

    localStorage.setItem(
      USERS_KEY,
      JSON.stringify(
        normalizedUsers
      )
    );

    /* Verifikasi */
    const saved =
      localStorage.getItem(
        USERS_KEY
      );

    if (!saved) {
      console.error(
        "Data pengguna gagal disimpan."
      );

      return false;
    }

    /* Beritahu komponen lain */
    window.dispatchEvent(
      new CustomEvent(
        "registeredUsersChanged",
        {
          detail:
            normalizedUsers,
        }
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
   NORMALIZE HEADER EXCEL
===================================================== */

function normalizeHeader(
  value: unknown
): string {
  return safeString(value)
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/_/g, "")
    .replace(/\./g, "")
    .replace(/\//g, "");
}

/* =====================================================
   GET EXCEL VALUE
===================================================== */

function getExcelValue(
  row: Record<string, unknown>,
  possibleNames: string[]
): string {
  const entries =
    Object.entries(row);

  for (
    const [key, value] of entries
  ) {
    const normalized =
      normalizeHeader(key);

    if (
      possibleNames.includes(
        normalized
      )
    ) {
      return safeString(value);
    }
  }

  return "";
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

  const [search, setSearch] =
    useState("");

  const [filterRole, setFilterRole] =
    useState<
      "SEMUA" | Role
    >("SEMUA");

  const [filterStatus, setFilterStatus] =
    useState<
      "SEMUA" | UserStatus
    >("SEMUA");

  const [
    selectedUsers,
    setSelectedUsers,
  ] = useState<string[]>([]);

  const [
    showResetModal,
    setShowResetModal,
  ] = useState(false);

  const [
    selectedUser,
    setSelectedUser,
  ] = useState<UserData | null>(
    null
  );

  const [
    newPassword,
    setNewPassword,
  ] = useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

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

  const [loading, setLoading] =
    useState(true);

  const [
    uploading,
    setUploading,
  ] = useState(false);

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

      setLoading(true);

      try {
        let storedUsers =
          readUsersFromStorage();

        const currentUserRaw =
          localStorage.getItem(
            CURRENT_USER_KEY
          );

        const currentRole =
          localStorage.getItem(
            ROLE_KEY
          );

        let loggedUser:
          | UserData
          | null = null;

        if (currentUserRaw) {
          try {
            const parsed: unknown =
              JSON.parse(
                currentUserRaw
              );

            loggedUser =
              normalizeUser(
                parsed,
                0
              );
          } catch (error) {
            console.error(
              "currentUser tidak valid:",
              error
            );

            loggedUser = null;
          }
        }

        /* ==============================================
           ADMIN
        ============================================== */

        if (
          currentRole ===
          "ADMIN"
        ) {
          const adminUsername =
            loggedUser?.username ||
            loggedUser?.email ||
            "admin";

          const adminEmail =
            loggedUser?.email ||
            "";

          const adminName =
            loggedUser?.nama ||
            "Administrator";

          const adminId =
            loggedUser?.id ||
            "admin-main";

          const existingAdmin =
            storedUsers.find(
              (user) =>
                user.role ===
                  "ADMIN" &&
                (
                  user.id ===
                    adminId ||
                  user.username ===
                    adminUsername
                )
            );

          if (
            !existingAdmin
          ) {
            const adminUser:
              UserData = {
              id: adminId,

              nama: adminName,

              username:
                adminUsername,

              email:
                adminEmail,

              role: "ADMIN",

              status: "AKTIF",

              password:
                loggedUser?.password ||
                "",

              createdAt:
                loggedUser?.createdAt ||
                new Date().toISOString(),
            };

            storedUsers = [
              adminUser,
              ...storedUsers,
            ];

            saveUsersToStorage(
              storedUsers
            );
          }
        }

        setUsers(
          storedUsers
        );
      } catch (error) {
        console.error(
          "Gagal memuat data pengguna:",
          error
        );

        setUsers([]);
      } finally {
        setLoading(false);
      }
    }, []);

  /* ===================================================
     INITIAL LOAD
  =================================================== */

  useEffect(() => {
    const timer =
      window.setTimeout(
        () => {
          loadUsers();
        },
        0
      );

    return () => {
      window.clearTimeout(
        timer
      );
    };
  }, [loadUsers]);

  /* ===================================================
     STORAGE LISTENER
  =================================================== */

  useEffect(() => {
    const handleStorage =
      () => {
        loadUsers();
      };

    window.addEventListener(
      "storage",
      handleStorage
    );

    window.addEventListener(
      "registeredUsersChanged",
      handleStorage
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorage
      );

      window.removeEventListener(
        "registeredUsersChanged",
        handleStorage
      );
    };
  }, [loadUsers]);

  /* ===================================================
     MESSAGE
  =================================================== */

  const showMessage = (
    text: string,
    type:
      | "success"
      | "error"
  ) => {
    setMessage(text);

    setMessageType(type);

    window.setTimeout(() => {
      setMessage("");
    }, 4000);
  };

  /* ===================================================
     UPLOAD DAPODIK TENDIK
  =================================================== */

  const handleUploadTendik =
    async (
      event: React.ChangeEvent<HTMLInputElement>
    ) => {
      const file =
        event.target.files?.[0];

      if (!file) {
        return;
      }

      try {
        setUploading(true);

        const buffer =
          await file.arrayBuffer();

        const workbook =
          XLSX.read(
            buffer,
            {
              type: "array",
            }
          );

        if (
          workbook.SheetNames
            .length === 0
        ) {
          throw new Error(
            "Sheet Excel tidak ditemukan."
          );
        }

        const firstSheet =
          workbook.Sheets[
            workbook
              .SheetNames[0]
          ];

        const rows =
          XLSX.utils.sheet_to_json<
            Record<
              string,
              unknown
            >
          >(
            firstSheet,
            {
              defval: "",
            }
          );

        if (
          rows.length === 0
        ) {
          throw new Error(
            "Data pada file Excel kosong."
          );
        }

        const currentUsers =
          readUsersFromStorage();

        const importedUsers:
          UserData[] = [];

        let skipped = 0;

        /* =============================================
           LOOP EXCEL
        ============================================= */

        for (
          let i = 0;
          i < rows.length;
          i++
        ) {
          const row =
            rows[i];

          const nama =
            getExcelValue(
              row,
              [
                "nama",
                "namatendik",
                "namaguru",
                "namapendidik",
                "namalengkap",
                "namaptk",
              ]
            );

          const nip =
            getExcelValue(
              row,
              [
                "nip",
              ]
            );

          const nuptk =
            getExcelValue(
              row,
              [
                "nuptk",
              ]
            );

          const email =
            getExcelValue(
              row,
              [
                "email",
                "emailptk",
                "emailguru",
              ]
            );

          const username =
            getExcelValue(
              row,
              [
                "username",
                "user",
                "akun",
              ]
            );

          const jabatan =
            getExcelValue(
              row,
              [
                "jabatan",
                "jabatantendik",
                "jabatanptk",
                "jenisptk",
              ]
            );

          if (!nama) {
            skipped++;
            continue;
          }

          /* ==========================================
             USERNAME
          ========================================== */

          const generatedUsername =
            username ||
            nip ||
            nuptk ||
            email ||
            nama
              .toLowerCase()
              .replace(
                /[^a-z0-9]+/g,
                "."
              )
              .replace(
                /^\.+|\.+$/g,
                ""
              );

          /* ==========================================
             CEK DUPLIKAT
          ========================================== */

          const normalizedUsername =
            generatedUsername
              .toLowerCase();

          const normalizedEmail =
            email.toLowerCase();

          const exists =
            currentUsers.some(
              (user) =>
                (
                  nip &&
                  user.nip ===
                    nip
                ) ||
                (
                  nuptk &&
                  user.nuptk ===
                    nuptk
                ) ||
                (
                  normalizedUsername &&
                  user.username
                    .toLowerCase() ===
                    normalizedUsername
                ) ||
                (
                  normalizedEmail &&
                  user.email
                    .toLowerCase() ===
                    normalizedEmail
                )
            ) ||
            importedUsers.some(
              (user) =>
                (
                  nip &&
                  user.nip ===
                    nip
                ) ||
                (
                  nuptk &&
                  user.nuptk ===
                    nuptk
                ) ||
                (
                  user.username
                    .toLowerCase() ===
                    normalizedUsername
                ) ||
                (
                  normalizedEmail &&
                  user.email
                    .toLowerCase() ===
                    normalizedEmail
                )
            );

          if (exists) {
            skipped++;
            continue;
          }

          /* ==========================================
             USER BARU
          ========================================== */

          const newUser:
            UserData = {
            id: generateId(),

            nama,

            username:
              generatedUsername,

            email,

            role: "GURU",

            status:
              "MENUNGGU",

            password: "",

            createdAt:
              new Date().toISOString(),

            nip,

            nuptk,

            jabatan,
          };

          importedUsers.push(
            newUser
          );
        }

        /* =============================================
           TIDAK ADA DATA
        ============================================= */

        if (
          importedUsers.length ===
          0
        ) {
          showMessage(
            `Tidak ada data guru baru yang ditambahkan. ${skipped} data dilewati karena kosong atau sudah terdaftar.`,
            "error"
          );

          return;
        }

        /* =============================================
           GABUNG DATA
        ============================================= */

        const finalUsers = [
          ...currentUsers,
          ...importedUsers,
        ];

        /* =============================================
           SIMPAN
        ============================================= */

        const saved =
          saveUsersToStorage(
            finalUsers
          );

        if (!saved) {
          showMessage(
            "Data guru gagal disimpan ke penyimpanan browser.",
            "error"
          );

          return;
        }

        /* =============================================
           UPDATE STATE
        ============================================= */

        setUsers(
          finalUsers
        );

        setSelectedUsers(
          []
        );

        showMessage(
          `${importedUsers.length} data guru berhasil diimpor dari Dapodik. ${skipped} data dilewati.`,
          "success"
        );
      } catch (error) {
        console.error(
          "Upload Dapodik Tendik:",
          error
        );

        showMessage(
          error instanceof
            Error
            ? error.message
            : "Gagal membaca file Dapodik.",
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
     FILTER
  =================================================== */

  const filteredUsers =
    useMemo(() => {
      const keyword =
        search
          .trim()
          .toLowerCase();

      return users.filter(
        (user) => {
          const matchSearch =
            keyword === "" ||
            user.nama
              .toLowerCase()
              .includes(
                keyword
              ) ||
            user.username
              .toLowerCase()
              .includes(
                keyword
              ) ||
            user.email
              .toLowerCase()
              .includes(
                keyword
              ) ||
            (user.nip || "")
              .toLowerCase()
              .includes(
                keyword
              ) ||
            (user.nuptk || "")
              .toLowerCase()
              .includes(
                keyword
              ) ||
            (user.jabatan || "")
              .toLowerCase()
              .includes(
                keyword
              );

          const matchRole =
            filterRole ===
              "SEMUA" ||
            user.role ===
              filterRole;

          const matchStatus =
            filterStatus ===
              "SEMUA" ||
            user.status ===
              filterStatus;

          return (
            matchSearch &&
            matchRole &&
            matchStatus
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
     PENDING GURU
  =================================================== */

  const pendingGuru =
    useMemo(() => {
      return users.filter(
        (user) =>
          user.role ===
            "GURU" &&
          user.status ===
            "MENUNGGU"
      );
    }, [users]);

  /* ===================================================
     SELECTED PENDING GURU
  =================================================== */

  const selectedPendingGuru =
    useMemo(() => {
      return pendingGuru.filter(
        (user) =>
          selectedUsers.includes(
            user.id
          )
      );
    }, [
      pendingGuru,
      selectedUsers,
    ]);

  /* ===================================================
     SELECT ALL
  =================================================== */

  const allPendingSelected =
    pendingGuru.length >
      0 &&
    pendingGuru.every(
      (user) =>
        selectedUsers.includes(
          user.id
        )
    );

  const toggleSelectAll =
    () => {
      if (
        allPendingSelected
      ) {
        setSelectedUsers(
          []
        );

        return;
      }

      setSelectedUsers(
        pendingGuru.map(
          (user) =>
            user.id
        )
      );
    };

  /* ===================================================
     SELECT ONE
  =================================================== */

  const toggleSelectUser =
    (id: string) => {
      setSelectedUsers(
        (current) => {
          if (
            current.includes(
              id
            )
          ) {
            return current.filter(
              (item) =>
                item !== id
            );
          }

          return [
            ...current,
            id,
          ];
        }
      );
    };

  /* ===================================================
     APPROVE ONE
  =================================================== */

  const approveUser =
    (id: string) => {
      const updatedUsers =
        users.map(
          (user) => {
            if (
              user.id === id &&
              user.role ===
                "GURU"
            ) {
              return {
                ...user,
                status:
                  "AKTIF" as UserStatus,
              };
            }

            return user;
          }
        );

      const saved =
        saveUsersToStorage(
          updatedUsers
        );

      if (!saved) {
        showMessage(
          "Data gagal disimpan.",
          "error"
        );

        return;
      }

      setUsers(
        updatedUsers
      );

      setSelectedUsers(
        (current) =>
          current.filter(
            (userId) =>
              userId !== id
          )
      );

      showMessage(
        "Akun guru berhasil disetujui dan sekarang aktif.",
        "success"
      );
    };

  /* ===================================================
     APPROVE SELECTED
  =================================================== */

  const approveSelectedUsers =
    () => {
      if (
        selectedPendingGuru.length ===
        0
      ) {
        showMessage(
          "Silakan pilih minimal satu akun guru.",
          "error"
        );

        return;
      }

      const selectedIds =
        new Set(
          selectedPendingGuru.map(
            (user) =>
              user.id
          )
        );

      const updatedUsers =
        users.map(
          (user) => {
            if (
              selectedIds.has(
                user.id
              ) &&
              user.role ===
                "GURU" &&
              user.status ===
                "MENUNGGU"
            ) {
              return {
                ...user,
                status:
                  "AKTIF" as UserStatus,
              };
            }

            return user;
          }
        );

      const saved =
        saveUsersToStorage(
          updatedUsers
        );

      if (!saved) {
        showMessage(
          "Data gagal disimpan.",
          "error"
        );

        return;
      }

      setUsers(
        updatedUsers
      );

      setSelectedUsers(
        []
      );

      showMessage(
        `${selectedPendingGuru.length} akun guru berhasil disetujui dan sekarang aktif.`,
        "success"
      );
    };

  /* ===================================================
     REJECT
  =================================================== */

  const rejectUser =
    (id: string) => {
      const updatedUsers =
        users.map(
          (user) => {
            if (
              user.id === id &&
              user.role ===
                "GURU"
            ) {
              return {
                ...user,
                status:
                  "DITOLAK" as UserStatus,
              };
            }

            return user;
          }
        );

      const saved =
        saveUsersToStorage(
          updatedUsers
        );

      if (!saved) {
        showMessage(
          "Data gagal disimpan.",
          "error"
        );

        return;
      }

      setUsers(
        updatedUsers
      );

      setSelectedUsers(
        (current) =>
          current.filter(
            (userId) =>
              userId !== id
          )
      );

      showMessage(
        "Pendaftaran guru ditolak.",
        "success"
      );
    };

  /* ===================================================
     RESET PASSWORD MODAL
  =================================================== */

  const openResetModal =
    (user: UserData) => {
      setSelectedUser(
        user
      );

      setNewPassword(
        ""
      );

      setConfirmPassword(
        ""
      );

      setShowResetModal(
        true
      );
    };

  const closeResetModal =
    () => {
      setShowResetModal(
        false
      );

      setSelectedUser(
        null
      );

      setNewPassword(
        ""
      );

      setConfirmPassword(
        ""
      );
    };

  /* ===================================================
     RESET PASSWORD
  =================================================== */

  const resetPassword =
    () => {
      if (
        !selectedUser
      ) {
        return;
      }

      if (
        selectedUser.role !==
        "GURU"
      ) {
        showMessage(
          "Password hanya dapat direset untuk akun guru.",
          "error"
        );

        return;
      }

      if (
        newPassword.trim()
          .length < 6
      ) {
        showMessage(
          "Password minimal 6 karakter.",
          "error"
        );

        return;
      }

      if (
        newPassword !==
        confirmPassword
      ) {
        showMessage(
          "Konfirmasi password tidak sama.",
          "error"
        );

        return;
      }

      const updatedUsers =
        users.map(
          (user) => {
            if (
              user.id ===
              selectedUser.id
            ) {
              return {
                ...user,

                password:
                  newPassword,
              };
            }

            return user;
          }
        );

      const saved =
        saveUsersToStorage(
          updatedUsers
        );

      if (!saved) {
        showMessage(
          "Password gagal disimpan.",
          "error"
        );

        return;
      }

      const namaUser =
        selectedUser.nama;

      setUsers(
        updatedUsers
      );

      closeResetModal();

      showMessage(
        `Password ${namaUser} berhasil disimpan.`,
        "success"
      );
    };

  /* ===================================================
     COUNTER
  =================================================== */

  const totalUsers =
    users.length;

  const totalAdmin =
    users.filter(
      (user) =>
        user.role ===
        "ADMIN"
    ).length;

  const totalGuru =
    users.filter(
      (user) =>
        user.role ===
        "GURU"
    ).length;

  const totalAktif =
    users.filter(
      (user) =>
        user.status ===
        "AKTIF"
    ).length;

  const totalMenunggu =
    users.filter(
      (user) =>
        user.status ===
        "MENUNGGU"
    ).length;

  /* ===================================================
     STATUS BADGE
  =================================================== */

  const statusBadge =
    (
      status: UserStatus
    ) => {
      if (
        status ===
        "AKTIF"
      ) {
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
        status ===
        "DITOLAK"
      ) {
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
            <XCircle
              size={14}
            />
            Ditolak
          </span>
        );
      }

      if (
        status ===
        "NONAKTIF"
      ) {
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            Nonaktif
          </span>
        );
      }

      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
          <RefreshCw
            size={14}
          />
          Menunggu Persetujuan
        </span>
      );
    };

  /* ===================================================
     ROLE BADGE
  =================================================== */

  const roleBadge =
    (role: Role) => {
      if (
        role ===
        "ADMIN"
      ) {
        return (
          <span className="inline-flex rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
            Administrator
          </span>
        );
      }

      if (
        role ===
        "GURU"
      ) {
        return (
          <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            Guru
          </span>
        );
      }

      return (
        <span className="inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          Petugas MBG
        </span>
      );
    };

  /* ===================================================
     RENDER
  =================================================== */

  return (
    <DashboardLayout role="ADMIN">
      <div className="min-h-screen bg-[#f7f9fa]">
        <div className="mx-auto max-w-[1500px]">

          {/* HEADER */}

          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Pengguna
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Kelola akun guru,
                persetujuan pendaftaran,
                upload data Dapodik
                dan reset password.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">

              {/* INPUT EXCEL */}

              <input
                ref={
                  fileInputRef
                }
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={
                  handleUploadTendik
                }
                className="hidden"
              />

              {/* UPLOAD */}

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
                  ? "Memproses..."
                  : "Upload Dapodik Tendik"}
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

          {/* INFO DAPODIK */}

          <div className="mb-6 rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <div className="flex gap-3">

              <FileSpreadsheet
                size={22}
                className="mt-0.5 shrink-0 text-blue-600"
              />

              <div>
                <h2 className="font-bold text-blue-900">
                  Upload Data Tendik Dapodik
                </h2>

                <p className="mt-1 text-sm leading-6 text-blue-800">
                  Upload file Excel dari
                  Dapodik yang berisi data
                  guru/tendik. Data baru akan
                  otomatis masuk sebagai{" "}
                  <strong>
                    Guru - Menunggu Persetujuan
                  </strong>.
                </p>

                <p className="mt-2 text-xs text-blue-700">
                  Sistem mencoba membaca
                  kolom Nama, NIP, NUPTK,
                  Email, Username, Jabatan
                  dan Jenis PTK.
                </p>
              </div>
            </div>
          </div>

          {/* MESSAGE */}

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

          {/* STATISTICS */}

          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

            {/* TOTAL */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Total Pengguna
                  </p>

                  <p className="mt-2 text-3xl font-bold text-slate-900">
                    {totalUsers}
                  </p>
                </div>

                <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                  <Users
                    size={22}
                  />
                </div>
              </div>
            </div>

            {/* ADMIN */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Administrator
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

            {/* MENUNGGU */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Menunggu
                  </p>

                  <p className="mt-2 text-3xl font-bold text-amber-600">
                    {totalMenunggu}
                  </p>
                </div>

                <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
                  <UserPlus
                    size={22}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* APPROVAL PANEL */}

          {pendingGuru.length >
            0 && (
            <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">

              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                <div>
                  <div className="flex items-center gap-2">

                    <UserPlus
                      size={20}
                      className="text-amber-700"
                    />

                    <h2 className="font-bold text-amber-900">
                      Persetujuan Pendaftaran Guru
                    </h2>
                  </div>

                  <p className="mt-1 text-sm text-amber-800">
                    Ada{" "}
                    <strong>
                      {pendingGuru.length}
                    </strong>{" "}
                    akun guru yang
                    menunggu persetujuan.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">

                  <button
                    type="button"
                    onClick={
                      toggleSelectAll
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-white px-4 py-2.5 text-sm font-semibold text-amber-800 transition hover:bg-amber-100"
                  >
                    <Check
                      size={17}
                    />

                    {allPendingSelected
                      ? "Batal Pilih Semua"
                      : "Ceklis Semua"}
                  </button>

                  <button
                    type="button"
                    onClick={
                      approveSelectedUsers
                    }
                    disabled={
                      selectedPendingGuru.length ===
                      0
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0f766e] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0d665f] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <CheckCircle2
                      size={17}
                    />

                    Setujui{" "}
                    {selectedPendingGuru.length >
                    0
                      ? `(${selectedPendingGuru.length})`
                      : ""}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* FILTER */}

          <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

            <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_200px_220px]">

              {/* SEARCH */}

              <div className="relative">

                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={
                    search
                  }
                  onChange={(
                    event
                  ) =>
                    setSearch(
                      event.target
                        .value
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
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 pr-10 text-sm text-slate-700 outline-none focus:border-teal-500"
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
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 pr-10 text-sm text-slate-700 outline-none focus:border-teal-500"
                >
                  <option value="SEMUA">
                    Semua Status
                  </option>

                  <option value="AKTIF">
                    Aktif
                  </option>

                  <option value="MENUNGGU">
                    Menunggu Persetujuan
                  </option>

                  <option value="DITOLAK">
                    Ditolak
                  </option>

                  <option value="NONAKTIF">
                    Nonaktif
                  </option>
                </select>

                <ChevronDown
                  size={17}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>
            </div>
          </div>

          {/* TABLE */}

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="overflow-x-auto">

              <table className="w-full min-w-[1200px]">

                <thead className="border-b border-slate-200 bg-slate-50">

                  <tr>

                    <th className="w-12 px-5 py-4 text-left">

                      <input
                        type="checkbox"
                        checked={
                          allPendingSelected
                        }
                        onChange={
                          toggleSelectAll
                        }
                        disabled={
                          pendingGuru.length ===
                          0
                        }
                        className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                      />

                    </th>

                    <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                      Pengguna
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                      Username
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

                  {/* LOADING */}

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

                  ) : filteredUsers.length ===
                    0 ? (

                    /* EMPTY */

                    <tr>

                      <td
                        colSpan={7}
                        className="px-5 py-12 text-center"
                      >

                        <Users
                          size={40}
                          className="mx-auto text-slate-300"
                        />

                        <p className="mt-3 font-semibold text-slate-600">
                          Data pengguna tidak ditemukan
                        </p>

                        <p className="mt-1 text-sm text-slate-400">
                          Coba ubah pencarian
                          atau filter.
                        </p>

                      </td>

                    </tr>

                  ) : (

                    /* DATA */

                    filteredUsers.map(
                      (user) => {

                        const isPendingGuru =
                          user.role ===
                            "GURU" &&
                          user.status ===
                            "MENUNGGU";

                        const isSelected =
                          selectedUsers.includes(
                            user.id
                          );

                        return (
                          <tr
                            key={
                              user.id
                            }
                            className={`transition hover:bg-slate-50 ${
                              isSelected
                                ? "bg-teal-50/50"
                                : ""
                            }`}
                          >

                            {/* CHECKBOX */}

                            <td className="px-5 py-4">

                              {isPendingGuru ? (

                                <input
                                  type="checkbox"
                                  checked={
                                    isSelected
                                  }
                                  onChange={() =>
                                    toggleSelectUser(
                                      user.id
                                    )
                                  }
                                  className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                                />

                              ) : (

                                <div className="h-4 w-4" />

                              )}

                            </td>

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
                                      {user.jabatan}
                                    </p>
                                  )}

                                </div>
                              </div>
                            </td>

                            {/* USERNAME */}

                            <td className="px-5 py-4">

                              <span className="text-sm font-medium text-slate-700">
                                {user.username}
                              </span>

                            </td>

                            {/* NIP NUPTK */}

                            <td className="px-5 py-4">

                              <div className="text-sm">

                                {user.nip && (
                                  <p className="font-medium text-slate-700">
                                    NIP:{" "}
                                    {user.nip}
                                  </p>
                                )}

                                {user.nuptk && (
                                  <p className="text-xs text-slate-400">
                                    NUPTK:{" "}
                                    {user.nuptk}
                                  </p>
                                )}

                                {!user.nip &&
                                  !user.nuptk &&
                                  "-"}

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

                            {/* AKSI */}

                            <td className="px-5 py-4">

                              <div className="flex justify-end gap-2">

                                {isPendingGuru && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        approveUser(
                                          user.id
                                        )
                                      }
                                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                                    >
                                      <Check
                                        size={
                                          15
                                        }
                                      />

                                      Setujui
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() =>
                                        rejectUser(
                                          user.id
                                        )
                                      }
                                      className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                                    >
                                      <X
                                        size={
                                          15
                                        }
                                      />

                                      Tolak
                                    </button>
                                  </>
                                )}

                                {user.role ===
                                  "GURU" && (

                                  <button
                                    type="button"
                                    onClick={() =>
                                      openResetModal(
                                        user
                                      )
                                    }
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700"
                                  >
                                    <KeyRound
                                      size={
                                        15
                                      }
                                    />

                                    Reset Password
                                  </button>
                                )}

                              </div>
                            </td>

                          </tr>
                        );
                      }
                    )
                  )}

                </tbody>
              </table>
            </div>

            {/* FOOTER */}

            <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">

              <div className="flex flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">

                <span>
                  Menampilkan{" "}
                  <strong className="text-slate-700">
                    {filteredUsers.length}
                  </strong>{" "}
                  dari{" "}
                  <strong className="text-slate-700">
                    {users.length}
                  </strong>{" "}
                  pengguna
                </span>

                {selectedPendingGuru.length >
                  0 && (

                  <span className="font-semibold text-teal-700">
                    {
                      selectedPendingGuru.length
                    }{" "}
                    akun guru dipilih
                  </span>

                )}

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =================================================
          RESET PASSWORD MODAL
      ================================================= */}

      {showResetModal &&
        selectedUser && (

          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">

            <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">

              {/* HEADER */}

              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

                <div>

                  <h2 className="text-lg font-bold text-slate-900">
                    Reset Password
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Atur password baru
                    untuk akun guru.
                  </p>

                </div>

                <button
                  type="button"
                  onClick={
                    closeResetModal
                  }
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <X
                    size={20}
                  />
                </button>

              </div>

              {/* BODY */}

              <div className="space-y-5 px-6 py-6">

                {/* ACCOUNT */}

                <div className="rounded-xl bg-slate-50 p-4">

                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Akun
                  </p>

                  <p className="mt-1 font-bold text-slate-800">
                    {selectedUser.nama}
                  </p>

                  <p className="text-sm text-slate-500">
                    {selectedUser.username}
                  </p>

                </div>

                {/* PASSWORD */}

                <div>

                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Password Baru
                  </label>

                  <input
                    type="password"
                    value={
                      newPassword
                    }
                    onChange={(
                      event
                    ) =>
                      setNewPassword(
                        event.target
                          .value
                      )
                    }
                    placeholder="Minimal 6 karakter"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />

                </div>

                {/* CONFIRM */}

                <div>

                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Konfirmasi Password
                  </label>

                  <input
                    type="password"
                    value={
                      confirmPassword
                    }
                    onChange={(
                      event
                    ) =>
                      setConfirmPassword(
                        event.target
                          .value
                      )
                    }
                    placeholder="Ulangi password baru"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />

                </div>
              </div>

              {/* FOOTER */}

              <div className="flex justify-end gap-3 border-t border-slate-200 px-6 py-5">

                <button
                  type="button"
                  onClick={
                    closeResetModal
                  }
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Batal
                </button>

                <button
                  type="button"
                  onClick={
                    resetPassword
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0f766e] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0d665f]"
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