"use client";

import {
  ChangeEvent,
  ReactNode,
  useMemo,
  useRef,
  useState,
} from "react";

import DashboardLayout from "@/app/components/dashboard/DashboardLayout";

import {
  Upload,
  Search,
  Users,
  UserCheck,
  UserX,
  Eye,
  Trash2,
  X,
  FileSpreadsheet,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Download,
} from "lucide-react";

import * as XLSX from "xlsx";

// ============================================================
// TYPE DATA SISWA
// ============================================================

interface Student {
  id: string;

  name: string;
  nipd: string;
  nisn: string;
  nik: string;

  class: string;
  gender: string;

  birthPlace: string;
  birthDate: string;

  religion: string;

  address: string;
  rt: string;
  rw: string;
  dusun: string;
  village: string;
  district: string;
  postalCode: string;

  fatherName: string;
  fatherBirthYear: string;
  fatherEducation: string;
  fatherJob: string;
  fatherIncome: string;
  fatherNik: string;

  motherName: string;
  motherBirthYear: string;
  motherEducation: string;
  motherJob: string;
  motherIncome: string;
  motherNik: string;

  guardianName: string;
  guardianBirthYear: string;
  guardianEducation: string;
  guardianJob: string;
  guardianIncome: string;
  guardianNik: string;

  parentName: string;

  height: string;
  weight: string;

  status: string;
  notes: string;

  /**
   * Seluruh kolom Excel/Dapodik.
   * Tidak dibuang walaupun belum punya field khusus.
   */
  extraData: Record<string, string>;
}

// ============================================================
// GENERATE ID
// ============================================================

function generateStudentId(): string {
  return `${Date.now()}-${Math.random()
    .toString(36)
    .substring(2, 10)}`;
}

// ============================================================
// CREATE STUDENT
// ============================================================

function createStudent(
  data: Partial<Student> = {}
): Student {
  return {
    id: data.id || generateStudentId(),

    name: data.name || "",
    nipd: data.nipd || "",
    nisn: data.nisn || "",
    nik: data.nik || "",

    class: data.class || "",
    gender: data.gender || "",

    birthPlace: data.birthPlace || "",
    birthDate: data.birthDate || "",

    religion: data.religion || "",

    address: data.address || "",
    rt: data.rt || "",
    rw: data.rw || "",
    dusun: data.dusun || "",
    village: data.village || "",
    district: data.district || "",
    postalCode: data.postalCode || "",

    fatherName: data.fatherName || "",
    fatherBirthYear: data.fatherBirthYear || "",
    fatherEducation: data.fatherEducation || "",
    fatherJob: data.fatherJob || "",
    fatherIncome: data.fatherIncome || "",
    fatherNik: data.fatherNik || "",

    motherName: data.motherName || "",
    motherBirthYear: data.motherBirthYear || "",
    motherEducation: data.motherEducation || "",
    motherJob: data.motherJob || "",
    motherIncome: data.motherIncome || "",
    motherNik: data.motherNik || "",

    guardianName: data.guardianName || "",
    guardianBirthYear: data.guardianBirthYear || "",
    guardianEducation: data.guardianEducation || "",
    guardianJob: data.guardianJob || "",
    guardianIncome: data.guardianIncome || "",
    guardianNik: data.guardianNik || "",

    parentName:
      data.parentName ||
      data.motherName ||
      data.fatherName ||
      data.guardianName ||
      "",

    height: data.height || "",
    weight: data.weight || "",

    status: data.status || "Belum Diperiksa",
    notes: data.notes || "",

    extraData: data.extraData || {},
  };
}

// ============================================================
// NORMALISASI HEADER
// ============================================================

function normalizeColumn(value: unknown): string {
  return String(value ?? "")
    .toLowerCase()
    .trim()
    .replace(/\r/g, " ")
    .replace(/\n/g, " ")
    .replace(/\t/g, " ")
    .replace(/[._\-\/\\:]+/g, " ")
    .replace(/[()[\]{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// ============================================================
// STRING
// ============================================================

function valueToString(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }

  if (typeof value === "number") {
    return String(value);
  }

  return String(value).trim();
}

// ============================================================
// FORMAT TANGGAL
// ============================================================

function formatDateValue(value: unknown): string {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return "";
  }

  if (value instanceof Date) {
    return [
      String(value.getDate()).padStart(2, "0"),
      String(value.getMonth() + 1).padStart(2, "0"),
      value.getFullYear(),
    ].join("/");
  }

  const text = String(value).trim();

  // YYYY-MM-DD
  const isoMatch = text.match(
    /^(\d{4})-(\d{1,2})-(\d{1,2})$/
  );

  if (isoMatch) {
    return [
      String(Number(isoMatch[3])).padStart(2, "0"),
      String(Number(isoMatch[2])).padStart(2, "0"),
      isoMatch[1],
    ].join("/");
  }

  // DD/MM/YYYY atau DD-MM-YYYY
  const normalMatch = text.match(
    /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/
  );

  if (normalMatch) {
    return [
      String(Number(normalMatch[1])).padStart(2, "0"),
      String(Number(normalMatch[2])).padStart(2, "0"),
      normalMatch[3],
    ].join("/");
  }

  // Excel serial number
  if (/^\d+(\.\d+)?$/.test(text)) {
    const serial = Number(text);

    if (serial > 20000 && serial < 60000) {
      const date = XLSX.SSF.parse_date_code(serial);

      if (date) {
        return [
          String(date.d).padStart(2, "0"),
          String(date.m).padStart(2, "0"),
          String(date.y),
        ].join("/");
      }
    }
  }

  return text;
}

// ============================================================
// DETEKSI HEADER ROW
// ============================================================

function detectHeaderRow(
  rows: unknown[][]
): number {
  let bestRow = -1;
  let bestScore = -1;

  const maxRows = Math.min(rows.length, 100);

  for (let rowIndex = 0; rowIndex < maxRows; rowIndex++) {
    const row = rows[rowIndex];

    if (!Array.isArray(row)) {
      continue;
    }

    const values = row.map(normalizeColumn);

    let score = 0;

    if (
      values.includes("nama peserta didik") ||
      values.includes("nama siswa")
    ) {
      score += 100;
    }

    if (values.includes("nama")) {
      score += 60;
    }

    if (values.includes("nisn")) {
      score += 30;
    }

    if (values.includes("nipd")) {
      score += 30;
    }

    if (values.includes("nik")) {
      score += 25;
    }

    if (
      values.includes("jenis kelamin") ||
      values.includes("jk")
    ) {
      score += 20;
    }

    if (values.includes("tempat lahir")) {
      score += 15;
    }

    if (values.includes("tanggal lahir")) {
      score += 15;
    }

    if (
      values.includes("rombel") ||
      values.includes("rombel saat ini") ||
      values.includes("rombongan belajar")
    ) {
      score += 20;
    }

    if (values.includes("agama")) {
      score += 10;
    }

    if (values.includes("alamat")) {
      score += 10;
    }

    if (
      values.some(
        (value) =>
          value.includes("ayah") ||
          value.includes("bapak")
      )
    ) {
      score += 15;
    }

    if (
      values.some(
        (value) =>
          value.includes("ibu") ||
          value.includes("emak")
      )
    ) {
      score += 15;
    }

    if (
      values.some(
        (value) =>
          value.includes("wali")
      )
    ) {
      score += 15;
    }

    if (score > bestScore) {
      bestScore = score;
      bestRow = rowIndex;
    }
  }

  return bestRow;
}

// ============================================================
// DETEKSI SHEET TERBAIK
// ============================================================

function detectBestSheet(
  workbook: XLSX.WorkBook
): string {
  let bestSheet =
    workbook.SheetNames[0] || "";

  let bestScore = -1;

  for (const sheetName of workbook.SheetNames) {
    const worksheet =
      workbook.Sheets[sheetName];

    if (!worksheet) {
      continue;
    }

    const rows =
      XLSX.utils.sheet_to_json<unknown[]>(
        worksheet,
        {
          header: 1,
          defval: "",
          raw: false,
        }
      );

    const headerIndex =
      detectHeaderRow(rows);

    if (headerIndex < 0) {
      continue;
    }

    const row = rows[headerIndex];

    if (!Array.isArray(row)) {
      continue;
    }

    const values =
      row.map(normalizeColumn);

    let score = 0;

    if (
      values.includes("nama peserta didik") ||
      values.includes("nama siswa")
    ) {
      score += 100;
    }

    if (values.includes("nama")) {
      score += 60;
    }

    if (values.includes("nisn")) {
      score += 30;
    }

    if (values.includes("nik")) {
      score += 25;
    }

    if (values.includes("nipd")) {
      score += 25;
    }

    if (
      values.some(
        (value) =>
          value.includes("ayah")
      )
    ) {
      score += 15;
    }

    if (
      values.some(
        (value) =>
          value.includes("ibu")
      )
    ) {
      score += 15;
    }

    if (
      values.some(
        (value) =>
          value.includes("wali")
      )
    ) {
      score += 15;
    }

    if (score > bestScore) {
      bestScore = score;
      bestSheet = sheetName;
    }
  }

  return bestSheet;
}

// ============================================================
// DETEKSI KELAS DARI NAMA FILE
// ============================================================

function detectClassFromFileName(
  fileName: string
): string {
  const text = fileName.toLowerCase();

  const match = text.match(
    /(?:kelas|kls)[\s_-]*([1-6])\b/
  );

  if (match) {
    return `Kelas ${match[1]}`;
  }

  const simpleMatch = text.match(
    /(?:^|[\s_.-])([1-6])(?:[\s_.-]|$)/
  );

  if (simpleMatch) {
    return `Kelas ${simpleMatch[1]}`;
  }

  return "";
}

// ============================================================
// NORMALISASI KELAS
// ============================================================

function normalizeClass(
  value: unknown
): string {
  const text = valueToString(value);

  if (!text) {
    return "";
  }

  const lower = text.toLowerCase();

  const match = lower.match(
    /(?:kelas|kls)\s*([1-6])/
  );

  if (match) {
    return `Kelas ${match[1]}`;
  }

  if (/^[1-6]$/.test(text)) {
    return `Kelas ${text}`;
  }

  const numberMatch = text.match(
    /\b([1-6])\s*[a-z]?\b/i
  );

  if (numberMatch) {
    return `Kelas ${numberMatch[1]}`;
  }

  return text;
}

// ============================================================
// EXPAND MERGED CELL
// ============================================================

function expandMergedCells(
  worksheet: XLSX.WorkSheet,
  rows: unknown[][]
): unknown[][] {
  const result = rows.map((row) =>
    Array.isArray(row)
      ? [...row]
      : []
  );

  const merges =
    worksheet["!merges"] || [];

  for (const merge of merges) {
    const startRow = merge.s.r;
    const endRow = merge.e.r;
    const startCol = merge.s.c;
    const endCol = merge.e.c;

    const value =
      result[startRow]?.[startCol];

    if (
      value === undefined ||
      value === ""
    ) {
      continue;
    }

    for (
      let r = startRow;
      r <= endRow;
      r++
    ) {
      if (!result[r]) {
        result[r] = [];
      }

      for (
        let c = startCol;
        c <= endCol;
        c++
      ) {
        if (
          result[r][c] === undefined ||
          result[r][c] === ""
        ) {
          result[r][c] = value;
        }
      }
    }
  }

  return result;
}

// ============================================================
// CEK HEADER SEKUNDER
// ============================================================

function isSecondaryHeaderRow(
  row: unknown[]
): boolean {
  const values =
    row.map(normalizeColumn);

  const keywords = [
    "nama",
    "nama peserta didik",
    "nama siswa",
    "nama ayah",
    "nama ibu",
    "nama wali",
    "tahun lahir",
    "pendidikan",
    "pekerjaan",
    "penghasilan",
    "nik",
    "alamat",
    "kecamatan",
    "kelurahan",
    "desa",
    "kode pos",
    "rombel",
    "jenis kelamin",
    "tanggal lahir",
    "tempat lahir",
    "agama",
    "rt",
    "rw",
    "dusun",
  ];

  let matches = 0;

  for (const value of values) {
    if (keywords.includes(value)) {
      matches++;
    }
  }

  return matches >= 2;
}

// ============================================================
// CARI BARIS DATA PERTAMA
// ============================================================

function findDataStartRow(
  rows: unknown[][],
  headerIndex: number
): number {
  const maxCheck = Math.min(
    rows.length,
    headerIndex + 20
  );

  for (
    let rowIndex = headerIndex + 1;
    rowIndex < maxCheck;
    rowIndex++
  ) {
    const row = rows[rowIndex];

    if (!Array.isArray(row)) {
      continue;
    }

    const values =
      row.map(normalizeColumn);

    if (
      values.some(
        (value) =>
          value === "nama" ||
          value === "nama peserta didik" ||
          value === "nama siswa"
      )
    ) {
      continue;
    }

    if (isSecondaryHeaderRow(row)) {
      continue;
    }

    const nonEmpty =
      row.filter(
        (value) =>
          value !== undefined &&
          value !== null &&
          String(value).trim() !== ""
      ).length;

    if (nonEmpty >= 2) {
      return rowIndex;
    }
  }

  return headerIndex + 1;
}

// ============================================================
// BANGUN HEADER GABUNGAN
// ============================================================

function buildColumnHeaders(
  rows: unknown[][],
  headerIndex: number,
  dataStartIndex: number
): string[][] {
  const maxColumns =
    rows.reduce(
      (max, row) =>
        Math.max(
          max,
          Array.isArray(row)
            ? row.length
            : 0
        ),
      0
    );

  const result: string[][] = [];

  const endRow = Math.min(
    rows.length,
    dataStartIndex
  );

  for (
    let column = 0;
    column < maxColumns;
    column++
  ) {
    const parts: string[] = [];

    for (
      let rowIndex = headerIndex;
      rowIndex < endRow;
      rowIndex++
    ) {
      const value =
        normalizeColumn(
          rows[rowIndex]?.[column]
        );

      if (
        value &&
        !parts.includes(value)
      ) {
        parts.push(value);
      }
    }

    result[column] = parts;
  }

  return result;
}

// ============================================================
// HEADER STRING
// ============================================================

function headerToKey(
  headers: string[],
  index: number
): string {
  if (!headers.length) {
    return `Kolom ${index + 1}`;
  }

  return headers
    .filter(Boolean)
    .join(" > ");
}

// ============================================================
// UNIQUE KEY
// ============================================================

function makeUniqueKey(
  baseKey: string,
  usedKeys: Set<string>
): string {
  const safeBase =
    baseKey ||
    "Kolom";

  if (!usedKeys.has(safeBase)) {
    usedKeys.add(safeBase);
    return safeBase;
  }

  let counter = 2;

  let key =
    `${safeBase} (${counter})`;

  while (usedKeys.has(key)) {
    counter++;

    key =
      `${safeBase} (${counter})`;
  }

  usedKeys.add(key);

  return key;
}

// ============================================================
// CARI KOLOM DENGAN SISTEM SCORING
//
// PENTING:
// Jangan pernah memakai "nama" sebagai fallback
// untuk nama ayah/ibu/wali.
// Jangan pernah memakai "nik" sebagai fallback
// untuk NIK ayah/ibu/wali.
// ============================================================

function findColumnByHeader(
  columnHeaders: string[][],
  aliases: string[],
  groups: string[] = []
): number {
  const normalizedAliases =
    aliases
      .map(normalizeColumn)
      .filter(Boolean);

  const normalizedGroups =
    groups
      .map(normalizeColumn)
      .filter(Boolean);

  let bestIndex = -1;
  let bestScore = 0;

  for (
    let i = 0;
    i < columnHeaders.length;
    i++
  ) {
    const headers =
      columnHeaders[i] || [];

    const fullHeader =
      headers.join(" ");

    let score = 0;

    // Alias exact
    for (const alias of normalizedAliases) {
      if (
        headers.includes(alias)
      ) {
        score = Math.max(
          score,
          100
        );
      }

      if (
        fullHeader === alias
      ) {
        score = Math.max(
          score,
          110
        );
      }

      if (
        fullHeader.includes(
          alias
        )
      ) {
        score = Math.max(
          score,
          70
        );
      }
    }

    // Group wajib mendapat bonus besar
    if (normalizedGroups.length) {
      for (const group of normalizedGroups) {
        if (
          headers.includes(group)
        ) {
          score += 150;
        } else if (
          fullHeader.includes(
            group
          )
        ) {
          score += 100;
        }
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestIndex = i;
    }
  }

  return bestIndex;
}

// ============================================================
// CARI KOLOM BERDASARKAN KATA WAJIB
// Digunakan khusus untuk orang tua/wali.
//
// Contoh:
// ["nama", "ayah"]
// ["nik", "ibu"]
// ============================================================

function findColumnByRequiredWords(
  columnHeaders: string[][],
  requiredWords: string[],
  optionalWords: string[] = []
): number {
  const required =
    requiredWords
      .map(normalizeColumn)
      .filter(Boolean);

  const optional =
    optionalWords
      .map(normalizeColumn)
      .filter(Boolean);

  let bestIndex = -1;
  let bestScore = 0;

  for (
    let i = 0;
    i < columnHeaders.length;
    i++
  ) {
    const headers =
      columnHeaders[i] || [];

    const full =
      headers.join(" ");

    const hasAllRequired =
      required.every(
        (word) =>
          full.includes(word)
      );

    if (!hasAllRequired) {
      continue;
    }

    let score = 100;

    for (const word of required) {
      if (
        headers.includes(word)
      ) {
        score += 50;
      }
    }

    for (const word of optional) {
      if (
        full.includes(word)
      ) {
        score += 20;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestIndex = i;
    }
  }

  return bestIndex;
}

// ============================================================
// PARSE DAPODIK
// ============================================================

function parseDapodikSheet(
  worksheet: XLSX.WorkSheet,
  fileName: string
): Student[] {
  const rawRows =
    XLSX.utils.sheet_to_json<unknown[]>(
      worksheet,
      {
        header: 1,
        defval: "",
        raw: false,
      }
    );

  if (!rawRows.length) {
    throw new Error(
      "Sheet Excel kosong."
    );
  }

  const rows =
    expandMergedCells(
      worksheet,
      rawRows
    );

  const headerIndex =
    detectHeaderRow(rows);

  if (headerIndex < 0) {
    throw new Error(
      "Header data siswa tidak ditemukan."
    );
  }

  const dataStartIndex =
    findDataStartRow(
      rows,
      headerIndex
    );

  const columnHeaders =
    buildColumnHeaders(
      rows,
      headerIndex,
      dataStartIndex
    );

  console.log(
    "========== IMPORT DAPODIK =========="
  );

  console.log(
    "File:",
    fileName
  );

  console.log(
    "Header index:",
    headerIndex
  );

  console.log(
    "Data start:",
    dataStartIndex
  );

  console.log(
    "Jumlah kolom:",
    columnHeaders.length
  );

  console.table(
    columnHeaders.map(
      (
        headers,
        index
      ) => ({
        index,
        header:
          headerToKey(
            headers,
            index
          ),
      })
    )
  );

  const classFromFile =
    detectClassFromFileName(
      fileName
    );

  // ==========================================================
  // FUNGSI AMBIL NILAI
  // ==========================================================

  function getValue(
    row: unknown[],
    index: number
  ): string {
    if (
      index < 0 ||
      index >= row.length
    ) {
      return "";
    }

    return valueToString(
      row[index]
    );
  }

  // ==========================================================
  // KOLOM SISWA
  // ==========================================================

  const namaIndex =
    findColumnByHeader(
      columnHeaders,
      [
        "nama peserta didik",
        "nama siswa",
        "nama",
      ]
    );

  const nipdIndex =
    findColumnByHeader(
      columnHeaders,
      ["nipd"]
    );

  const nisnIndex =
    findColumnByHeader(
      columnHeaders,
      ["nisn"]
    );

  const nikIndex =
    findColumnByHeader(
      columnHeaders,
      ["nik"],
      ["peserta didik", "siswa"]
    ) >= 0
      ? findColumnByHeader(
          columnHeaders,
          ["nik"],
          ["peserta didik", "siswa"]
        )
      : findColumnByHeader(
          columnHeaders,
          ["nik"]
        );

  const genderIndex =
    findColumnByHeader(
      columnHeaders,
      [
        "jenis kelamin",
        "jk",
      ]
    );

  const birthPlaceIndex =
    findColumnByHeader(
      columnHeaders,
      ["tempat lahir"]
    );

  const birthDateIndex =
    findColumnByHeader(
      columnHeaders,
      ["tanggal lahir"]
    );

  const religionIndex =
    findColumnByHeader(
      columnHeaders,
      ["agama"]
    );

  const addressIndex =
    findColumnByHeader(
      columnHeaders,
      ["alamat"]
    );

  const rtIndex =
    findColumnByHeader(
      columnHeaders,
      ["rt"]
    );

  const rwIndex =
    findColumnByHeader(
      columnHeaders,
      ["rw"]
    );

  const dusunIndex =
    findColumnByHeader(
      columnHeaders,
      ["dusun"]
    );

  const villageIndex =
    findColumnByHeader(
      columnHeaders,
      [
        "kelurahan",
        "desa",
        "desa kelurahan",
      ]
    );

  const districtIndex =
    findColumnByHeader(
      columnHeaders,
      ["kecamatan"]
    );

  const postalCodeIndex =
    findColumnByHeader(
      columnHeaders,
      [
        "kode pos",
        "kodepos",
      ]
    );

  const rombelIndex =
    findColumnByHeader(
      columnHeaders,
      [
        "rombel saat ini",
        "rombel",
        "rombongan belajar",
      ]
    );

  // ==========================================================
  // AYAH
  //
  // SANGAT PENTING:
  // Tidak ada alias "nama" atau "nik" umum.
  // ==========================================================

  const fatherNameIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["nama", "ayah"]
    );

  const fatherBirthYearIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["tahun lahir", "ayah"]
    );

  const fatherEducationIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["pendidikan", "ayah"]
    );

  const fatherJobIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["pekerjaan", "ayah"]
    );

  const fatherIncomeIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["penghasilan", "ayah"]
    );

  const fatherNikIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["nik", "ayah"]
    );

  // ==========================================================
  // IBU
  // ==========================================================

  const motherNameIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["nama", "ibu"]
    );

  const motherBirthYearIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["tahun lahir", "ibu"]
    );

  const motherEducationIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["pendidikan", "ibu"]
    );

  const motherJobIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["pekerjaan", "ibu"]
    );

  const motherIncomeIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["penghasilan", "ibu"]
    );

  const motherNikIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["nik", "ibu"]
    );

  // ==========================================================
  // WALI
  // ==========================================================

  const guardianNameIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["nama", "wali"]
    );

  const guardianBirthYearIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["tahun lahir", "wali"]
    );

  const guardianEducationIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["pendidikan", "wali"]
    );

  const guardianJobIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["pekerjaan", "wali"]
    );

  const guardianIncomeIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["penghasilan", "wali"]
    );

  const guardianNikIndex =
    findColumnByRequiredWords(
      columnHeaders,
      ["nik", "wali"]
    );

  // ==========================================================
  // VALIDASI
  // ==========================================================

  if (namaIndex < 0) {
    throw new Error(
      "Kolom Nama Peserta Didik tidak ditemukan. Pastikan file merupakan hasil download Dapodik."
    );
  }

  console.table({
    "Nama Siswa": namaIndex,
    NIPD: nipdIndex,
    NISN: nisnIndex,
    "NIK Siswa": nikIndex,

    "Nama Ayah": fatherNameIndex,
    "Tahun Lahir Ayah":
      fatherBirthYearIndex,
    "Pendidikan Ayah":
      fatherEducationIndex,
    "Pekerjaan Ayah":
      fatherJobIndex,
    "Penghasilan Ayah":
      fatherIncomeIndex,
    "NIK Ayah":
      fatherNikIndex,

    "Nama Ibu": motherNameIndex,
    "Tahun Lahir Ibu":
      motherBirthYearIndex,
    "Pendidikan Ibu":
      motherEducationIndex,
    "Pekerjaan Ibu":
      motherJobIndex,
    "Penghasilan Ibu":
      motherIncomeIndex,
    "NIK Ibu":
      motherNikIndex,

    "Nama Wali": guardianNameIndex,
    "Tahun Lahir Wali":
      guardianBirthYearIndex,
    "Pendidikan Wali":
      guardianEducationIndex,
    "Pekerjaan Wali":
      guardianJobIndex,
    "Penghasilan Wali":
      guardianIncomeIndex,
    "NIK Wali":
      guardianNikIndex,

    Rombel: rombelIndex,
  });

  // ==========================================================
  // BANGUN HEADER UNIK
  // ==========================================================

  const columnKeys: string[] = [];

  const usedKeys =
    new Set<string>();

  for (
    let column = 0;
    column <
    columnHeaders.length;
    column++
  ) {
    const base =
      headerToKey(
        columnHeaders[column] || [],
        column
      );

    columnKeys[column] =
      makeUniqueKey(
        base,
        usedKeys
      );
  }

  // ==========================================================
  // LOOP SISWA
  // ==========================================================

  const students: Student[] = [];

  for (
    let rowIndex = dataStartIndex;
    rowIndex < rows.length;
    rowIndex++
  ) {
    const row = rows[rowIndex];

    if (!Array.isArray(row)) {
      continue;
    }

    const name =
      getValue(
        row,
        namaIndex
      );

    if (!name) {
      continue;
    }

    const normalizedName =
      normalizeColumn(name);

    // Lewati baris header yang ikut terbaca
    if (
      normalizedName === "nama" ||
      normalizedName ===
        "nama peserta didik" ||
      normalizedName ===
        "nama siswa"
    ) {
      continue;
    }

    // ========================================================
    // CEK BARIS BENAR-BENAR DATA
    // ========================================================

    const nonEmptyValues =
      row.filter(
        (value) =>
          value !== undefined &&
          value !== null &&
          String(value).trim() !== ""
      );

    if (
      nonEmptyValues.length <
      2
    ) {
      continue;
    }

    // ========================================================
    // SEMUA DATA EXCEL
    // ========================================================

    const extraData:
      Record<string, string> = {};

    for (
      let column = 0;
      column <
      columnHeaders.length;
      column++
    ) {
      const key =
        columnKeys[column];

      if (!key) {
        continue;
      }

      let value =
        valueToString(
          row[column]
        );

      const normalizedKey =
        normalizeColumn(key);

      if (
        normalizedKey.includes(
          "tanggal"
        ) &&
        normalizedKey.includes(
          "lahir"
        )
      ) {
        value =
          formatDateValue(
            row[column]
          );
      }

      extraData[key] =
        value;
    }

    // ========================================================
    // DATA SISWA
    // ========================================================

    const student =
      createStudent({
        name,

        nipd:
          getValue(
            row,
            nipdIndex
          ),

        nisn:
          getValue(
            row,
            nisnIndex
          ),

        nik:
          getValue(
            row,
            nikIndex
          ),

        class:
          normalizeClass(
            getValue(
              row,
              rombelIndex
            )
          ) ||
          classFromFile,

        gender:
          getValue(
            row,
            genderIndex
          ),

        birthPlace:
          getValue(
            row,
            birthPlaceIndex
          ),

        birthDate:
          formatDateValue(
            row[
              birthDateIndex
            ]
          ),

        religion:
          getValue(
            row,
            religionIndex
          ),

        address:
          getValue(
            row,
            addressIndex
          ),

        rt:
          getValue(
            row,
            rtIndex
          ),

        rw:
          getValue(
            row,
            rwIndex
          ),

        dusun:
          getValue(
            row,
            dusunIndex
          ),

        village:
          getValue(
            row,
            villageIndex
          ),

        district:
          getValue(
            row,
            districtIndex
          ),

        postalCode:
          getValue(
            row,
            postalCodeIndex
          ),

        extraData,
      });

    // ========================================================
    // DATA AYAH
    // ========================================================

    student.fatherName =
      getValue(
        row,
        fatherNameIndex
      );

    student.fatherBirthYear =
      getValue(
        row,
        fatherBirthYearIndex
      );

    student.fatherEducation =
      getValue(
        row,
        fatherEducationIndex
      );

    student.fatherJob =
      getValue(
        row,
        fatherJobIndex
      );

    student.fatherIncome =
      getValue(
        row,
        fatherIncomeIndex
      );

    student.fatherNik =
      getValue(
        row,
        fatherNikIndex
      );

    // ========================================================
    // DATA IBU
    // ========================================================

    student.motherName =
      getValue(
        row,
        motherNameIndex
      );

    student.motherBirthYear =
      getValue(
        row,
        motherBirthYearIndex
      );

    student.motherEducation =
      getValue(
        row,
        motherEducationIndex
      );

    student.motherJob =
      getValue(
        row,
        motherJobIndex
      );

    student.motherIncome =
      getValue(
        row,
        motherIncomeIndex
      );

    student.motherNik =
      getValue(
        row,
        motherNikIndex
      );

    // ========================================================
    // DATA WALI
    // ========================================================

    student.guardianName =
      getValue(
        row,
        guardianNameIndex
      );

    student.guardianBirthYear =
      getValue(
        row,
        guardianBirthYearIndex
      );

    student.guardianEducation =
      getValue(
        row,
        guardianEducationIndex
      );

    student.guardianJob =
      getValue(
        row,
        guardianJobIndex
      );

    student.guardianIncome =
      getValue(
        row,
        guardianIncomeIndex
      );

    student.guardianNik =
      getValue(
        row,
        guardianNikIndex
      );

    // ========================================================
    // ORANG TUA UTAMA
    //
    // Prioritas:
    // IBU -> AYAH -> WALI
    // ========================================================

    student.parentName =
      student.motherName ||
      student.fatherName ||
      student.guardianName ||
      "";

    students.push(student);
  }

  if (!students.length) {
    throw new Error(
      `File berhasil dibaca, tetapi tidak ada data siswa yang ditemukan.

Header ditemukan pada baris: ${
        headerIndex + 1
      }

Data mulai pada baris: ${
        dataStartIndex + 1
      }

Pastikan file yang diupload merupakan file Excel Dapodik yang berisi data peserta didik.`
    );
  }

  console.log(
    "JUMLAH SISWA:",
    students.length
  );

  console.log(
    "CONTOH DATA:",
    students[0]
  );

  return students;
}

// ============================================================
// UNIQUE STUDENT KEY
// ============================================================

function getStudentKey(
  student: Student
): string {
  const nisn =
    student.nisn
      .trim()
      .toLowerCase();

  const nik =
    student.nik
      .trim()
      .toLowerCase();

  const name =
    normalizeColumn(
      student.name
    );

  const birthDate =
    normalizeColumn(
      student.birthDate
    );

  if (nisn) {
    return `nisn:${nisn}`;
  }

  if (nik) {
    return `nik:${nik}`;
  }

  return `nama:${name}|lahir:${birthDate}`;
}

// ============================================================
// MERGE EXTRA DATA
// ============================================================

function mergeExtraData(
  oldData: Record<string, string>,
  newData: Record<string, string>
): Record<string, string> {
  return {
    ...oldData,
    ...newData,
  };
}

// ============================================================
// MERGE STUDENT
// ============================================================

function mergeStudent(
  oldStudent: Student,
  newStudent: Student
): Student {
  return createStudent({
    ...oldStudent,

    id: oldStudent.id,

    name:
      newStudent.name ||
      oldStudent.name,

    nipd:
      newStudent.nipd ||
      oldStudent.nipd,

    nisn:
      newStudent.nisn ||
      oldStudent.nisn,

    nik:
      newStudent.nik ||
      oldStudent.nik,

    class:
      newStudent.class ||
      oldStudent.class,

    gender:
      newStudent.gender ||
      oldStudent.gender,

    birthPlace:
      newStudent.birthPlace ||
      oldStudent.birthPlace,

    birthDate:
      newStudent.birthDate ||
      oldStudent.birthDate,

    religion:
      newStudent.religion ||
      oldStudent.religion,

    address:
      newStudent.address ||
      oldStudent.address,

    rt:
      newStudent.rt ||
      oldStudent.rt,

    rw:
      newStudent.rw ||
      oldStudent.rw,

    dusun:
      newStudent.dusun ||
      oldStudent.dusun,

    village:
      newStudent.village ||
      oldStudent.village,

    district:
      newStudent.district ||
      oldStudent.district,

    postalCode:
      newStudent.postalCode ||
      oldStudent.postalCode,

    fatherName:
      newStudent.fatherName ||
      oldStudent.fatherName,

    fatherBirthYear:
      newStudent.fatherBirthYear ||
      oldStudent.fatherBirthYear,

    fatherEducation:
      newStudent.fatherEducation ||
      oldStudent.fatherEducation,

    fatherJob:
      newStudent.fatherJob ||
      oldStudent.fatherJob,

    fatherIncome:
      newStudent.fatherIncome ||
      oldStudent.fatherIncome,

    fatherNik:
      newStudent.fatherNik ||
      oldStudent.fatherNik,

    motherName:
      newStudent.motherName ||
      oldStudent.motherName,

    motherBirthYear:
      newStudent.motherBirthYear ||
      oldStudent.motherBirthYear,

    motherEducation:
      newStudent.motherEducation ||
      oldStudent.motherEducation,

    motherJob:
      newStudent.motherJob ||
      oldStudent.motherJob,

    motherIncome:
      newStudent.motherIncome ||
      oldStudent.motherIncome,

    motherNik:
      newStudent.motherNik ||
      oldStudent.motherNik,

    guardianName:
      newStudent.guardianName ||
      oldStudent.guardianName,

    guardianBirthYear:
      newStudent.guardianBirthYear ||
      oldStudent.guardianBirthYear,

    guardianEducation:
      newStudent.guardianEducation ||
      oldStudent.guardianEducation,

    guardianJob:
      newStudent.guardianJob ||
      oldStudent.guardianJob,

    guardianIncome:
      newStudent.guardianIncome ||
      oldStudent.guardianIncome,

    guardianNik:
      newStudent.guardianNik ||
      oldStudent.guardianNik,

    parentName:
      newStudent.motherName ||
      newStudent.fatherName ||
      newStudent.guardianName ||
      oldStudent.parentName,

    height:
      newStudent.height ||
      oldStudent.height,

    weight:
      newStudent.weight ||
      oldStudent.weight,

    status:
      oldStudent.status ||
      newStudent.status,

    notes:
      oldStudent.notes ||
      newStudent.notes,

    extraData:
      mergeExtraData(
        oldStudent.extraData || {},
        newStudent.extraData || {}
      ),
  });
}

// ============================================================
// MERGE SEMUA SISWA
// ============================================================

function mergeStudents(
  existing: Student[],
  imported: Student[]
): {
  students: Student[];
  added: number;
  updated: number;
} {
  const map =
    new Map<string, Student>();

  for (const student of existing) {
    map.set(
      getStudentKey(student),
      student
    );
  }

  let added = 0;
  let updated = 0;

  for (const student of imported) {
    const key =
      getStudentKey(student);

    const oldStudent =
      map.get(key);

    if (!oldStudent) {
      map.set(
        key,
        student
      );

      added++;
    } else {
      map.set(
        key,
        mergeStudent(
          oldStudent,
          student
        )
      );

      updated++;
    }
  }

  return {
    students:
      Array.from(
        map.values()
      ),
    added,
    updated,
  };
}

// ============================================================
// PAGE
// ============================================================

export default function DataSiswaPage() {
  const fileInputRef =
    useRef<HTMLInputElement | null>(
      null
    );

  // ==========================================================
  // LOCAL STORAGE
  // ==========================================================

  const [
    students,
    setStudents,
  ] = useState<Student[]>(() => {
    if (
      typeof window ===
      "undefined"
    ) {
      return [];
    }

    try {
      const saved =
        localStorage.getItem(
          "students"
        );

      if (!saved) {
        return [];
      }

      const parsed =
        JSON.parse(saved);

      if (
        !Array.isArray(parsed)
      ) {
        return [];
      }

      return parsed.map(
        (
          student: Partial<Student>
        ) =>
          createStudent(
            student
          )
      );
    } catch {
      return [];
    }
  });

  // ==========================================================
  // STATE
  // ==========================================================

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    classFilter,
    setClassFilter,
  ] = useState("SEMUA");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("SEMUA");

  const [
    selectedStudent,
    setSelectedStudent,
  ] =
    useState<Student | null>(
      null
    );

  const [
    error,
    setError,
  ] = useState("");

  const [
    success,
    setSuccess,
  ] = useState("");

  const [
    uploading,
    setUploading,
  ] = useState(false);

  // ==========================================================
  // SAVE
  // ==========================================================

  function saveStudents(
    data: Student[]
  ) {
    try {
      localStorage.setItem(
        "students",
        JSON.stringify(data)
      );

      setStudents(data);
    } catch {
      setError(
        "Data gagal disimpan. Local Storage browser mungkin penuh."
      );
    }
  }

  // ==========================================================
  // UPLOAD
  // ==========================================================

  async function handleUpload(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file =
      event.target.files?.[0];

    if (!file) {
      return;
    }

    setError("");
    setSuccess("");
    setUploading(true);

    try {
      const extension =
        file.name
          .split(".")
          .pop()
          ?.toLowerCase();

      if (
        extension !== "xlsx" &&
        extension !== "xls" &&
        extension !== "csv"
      ) {
        throw new Error(
          "Format file tidak didukung. Gunakan XLSX, XLS, atau CSV."
        );
      }

      const buffer =
        await file.arrayBuffer();

      const workbook =
        XLSX.read(buffer, {
          type: "array",
          cellDates: true,
          raw: false,
          cellNF: false,
          cellText: true,
        });

      if (
        !workbook.SheetNames.length
      ) {
        throw new Error(
          "File Excel tidak memiliki sheet."
        );
      }

      const sheetName =
        detectBestSheet(
          workbook
        );

      const worksheet =
        workbook.Sheets[
          sheetName
        ];

      if (!worksheet) {
        throw new Error(
          "Sheet data siswa tidak ditemukan."
        );
      }

      const importedStudents =
        parseDapodikSheet(
          worksheet,
          file.name
        );

      const result =
        mergeStudents(
          students,
          importedStudents
        );

      saveStudents(
        result.students
      );

      const detectedClasses =
        Array.from(
          new Set(
            importedStudents
              .map(
                (student) =>
                  student.class
              )
              .filter(Boolean)
          )
        );

      const classText =
        detectedClasses.length
          ? ` (${detectedClasses.join(
              ", "
            )})`
          : "";

      setSuccess(
        `Import berhasil${classText}. ${result.added} siswa baru ditambahkan dan ${result.updated} data diperbarui. Total ${result.students.length} siswa.`
      );

      setTimeout(() => {
        setSuccess("");
      }, 7000);
    } catch (err) {
      console.error(
        "IMPORT ERROR:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Gagal membaca file Excel."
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
  }

  // ==========================================================
  // KELAS
  // ==========================================================

  const classes =
    useMemo(() => {
      return Array.from(
        new Set(
          students
            .map(
              (student) =>
                student.class
            )
            .filter(Boolean)
        )
      ).sort((a, b) =>
        a.localeCompare(
          b,
          "id",
          {
            numeric: true,
          }
        )
      );
    }, [students]);

  // ==========================================================
  // FILTER
  // ==========================================================

  const filteredStudents =
    useMemo(() => {
      const keyword =
        search
          .toLowerCase()
          .trim();

      return students.filter(
        (student) => {
          const matchSearch =
            !keyword ||
            student.name
              .toLowerCase()
              .includes(keyword) ||
            student.nisn
              .toLowerCase()
              .includes(keyword) ||
            student.nik
              .toLowerCase()
              .includes(keyword) ||
            student.fatherName
              .toLowerCase()
              .includes(keyword) ||
            student.motherName
              .toLowerCase()
              .includes(keyword) ||
            student.guardianName
              .toLowerCase()
              .includes(keyword);

          const matchClass =
            classFilter ===
              "SEMUA" ||
            student.class ===
              classFilter;

          const matchStatus =
            statusFilter ===
              "SEMUA" ||
            student.status ===
              statusFilter;

          return (
            matchSearch &&
            matchClass &&
            matchStatus
          );
        }
      );
    }, [
      students,
      search,
      classFilter,
      statusFilter,
    ]);

  // ==========================================================
  // STATISTIK
  // ==========================================================

  const totalStudents =
    students.length;

  const checkedStudents =
    students.filter(
      (student) =>
        student.status !==
          "Belum Diperiksa" &&
        student.status !== ""
    ).length;

  const uncheckedStudents =
    students.filter(
      (student) =>
        student.status ===
        "Belum Diperiksa"
    ).length;

  const healthyStudents =
    students.filter(
      (student) =>
        student.status ===
        "Sehat"
    ).length;

  // ==========================================================
  // DELETE
  // ==========================================================

  function handleDelete(
    id: string
  ) {
    const confirmed =
      window.confirm(
        "Apakah Anda yakin ingin menghapus data siswa ini?"
      );

    if (!confirmed) {
      return;
    }

    const updated =
      students.filter(
        (student) =>
          student.id !== id
      );

    saveStudents(updated);

    setSelectedStudent(null);

    setSuccess(
      "Data siswa berhasil dihapus."
    );

    setTimeout(() => {
      setSuccess("");
    }, 3000);
  }

  // ==========================================================
  // DELETE ALL
  // ==========================================================

  function handleDeleteAll() {
    if (!students.length) {
      return;
    }

    const confirmed =
      window.confirm(
        `Anda akan menghapus seluruh ${students.length} data siswa. Tindakan ini tidak dapat dibatalkan. Lanjutkan?`
      );

    if (!confirmed) {
      return;
    }

    localStorage.removeItem(
      "students"
    );

    setStudents([]);

    setSelectedStudent(null);

    setSuccess(
      "Seluruh data siswa berhasil dihapus."
    );

    setTimeout(() => {
      setSuccess("");
    }, 3000);
  }

  // ==========================================================
  // EXPORT
  // ==========================================================

  function handleExport() {
    if (!students.length) {
      setError(
        "Belum ada data siswa."
      );

      return;
    }

    const exportData =
      students.map(
        (
          student,
          index
        ) => {
          const baseData:
            Record<
              string,
              string | number
            > = {
            No:
              index + 1,

            "Nama Peserta Didik":
              student.name,

            NIPD:
              student.nipd,

            NISN:
              student.nisn,

            NIK:
              student.nik,

            Kelas:
              student.class,

            "Jenis Kelamin":
              student.gender,

            "Tempat Lahir":
              student.birthPlace,

            "Tanggal Lahir":
              student.birthDate,

            Agama:
              student.religion,

            Alamat:
              student.address,

            RT:
              student.rt,

            RW:
              student.rw,

            Dusun:
              student.dusun,

            "Kelurahan / Desa":
              student.village,

            Kecamatan:
              student.district,

            "Kode Pos":
              student.postalCode,

            "Nama Ayah":
              student.fatherName,

            "Tahun Lahir Ayah":
              student.fatherBirthYear,

            "Pendidikan Ayah":
              student.fatherEducation,

            "Pekerjaan Ayah":
              student.fatherJob,

            "Penghasilan Ayah":
              student.fatherIncome,

            "NIK Ayah":
              student.fatherNik,

            "Nama Ibu":
              student.motherName,

            "Tahun Lahir Ibu":
              student.motherBirthYear,

            "Pendidikan Ibu":
              student.motherEducation,

            "Pekerjaan Ibu":
              student.motherJob,

            "Penghasilan Ibu":
              student.motherIncome,

            "NIK Ibu":
              student.motherNik,

            "Nama Wali":
              student.guardianName,

            "Tahun Lahir Wali":
              student.guardianBirthYear,

            "Pendidikan Wali":
              student.guardianEducation,

            "Pekerjaan Wali":
              student.guardianJob,

            "Penghasilan Wali":
              student.guardianIncome,

            "NIK Wali":
              student.guardianNik,

            "Tinggi Badan":
              student.height,

            "Berat Badan":
              student.weight,

            Status:
              student.status,

            Catatan:
              student.notes,
          };

          for (const [
            key,
            value,
          ] of Object.entries(
            student.extraData || {}
          )) {
            if (
              !Object.prototype.hasOwnProperty.call(
                baseData,
                key
              )
            ) {
              baseData[key] =
                value;
            }
          }

          return baseData;
        }
      );

    const worksheet =
      XLSX.utils.json_to_sheet(
        exportData
      );

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Data Siswa"
    );

    XLSX.writeFile(
      workbook,
      "data-siswa-upt-spf-sd-negeri-104215-sudirejo.xlsx"
    );
  }

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <DashboardLayout role="ADMIN">
      <div className="space-y-6">
        {/* HEADER */}

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#0f766e]">
              ADMINISTRASI SISWA
            </p>

            <h1 className="mt-1 text-3xl font-bold text-gray-900">
              Data Siswa
            </h1>

            <p className="mt-2 text-gray-500">
              Kelola data peserta didik UPT SPF SD Negeri 104215 Sudirejo.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={
                handleExport
              }
              disabled={
                !students.length
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-[#0f766e] hover:text-[#0f766e] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Download
                size={18}
              />

              Export
            </button>

            <button
              type="button"
              onClick={() =>
                fileInputRef.current?.click()
              }
              disabled={
                uploading
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0f766e]/20 transition hover:bg-[#0b5f59] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {uploading ? (
                <>
                  <RefreshCw
                    size={18}
                    className="animate-spin"
                  />

                  Membaca File...
                </>
              ) : (
                <>
                  <Upload
                    size={18}
                  />

                  Upload Dapodik
                </>
              )}
            </button>

            <input
              ref={
                fileInputRef
              }
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={
                handleUpload
              }
              className="hidden"
            />
          </div>
        </div>

        {/* INFO */}

        <div className="rounded-2xl border border-[#ccfbf1] bg-[#f0fdfa] p-5">
          <div className="flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0f766e] shadow-sm">
              <FileSpreadsheet
                size={22}
              />
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                Upload Data Kelas Bertahap
              </h3>

              <p className="mt-1 text-sm text-gray-600">
                Upload file Dapodik kelas 1 sampai kelas 6 secara bertahap. Data kelas yang sudah ada tidak akan dihapus.
              </p>

              <p className="mt-2 text-xs font-medium text-[#0f766e]">
                Seluruh kolom Excel yang berhasil dibaca akan disimpan ke data siswa.
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Jika file tidak mempunyai kolom kelas, gunakan nama file seperti{" "}
                <strong>
                  Data Kelas 1.xlsx
                </strong>
                .
              </p>
            </div>
          </div>
        </div>

        {/* ERROR */}

        {error && (
          <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3">
            <div className="flex items-start gap-3">
              <AlertCircle
                size={20}
                className="mt-0.5 shrink-0 text-red-500"
              />

              <div className="flex-1">
                <p className="text-sm font-semibold text-red-700">
                  Import gagal
                </p>

                <p className="mt-1 whitespace-pre-line text-sm text-red-600">
                  {error}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setError("")
                }
                className="text-red-400 hover:text-red-600"
              >
                <X
                  size={18}
                />
              </button>
            </div>
          </div>
        )}

        {/* SUCCESS */}

        {success && (
          <div className="rounded-xl border border-green-100 bg-green-50 px-4 py-3">
            <div className="flex items-center gap-3">
              <CheckCircle2
                size={20}
                className="text-green-600"
              />

              <p className="text-sm font-semibold text-green-700">
                {success}
              </p>
            </div>
          </div>
        )}

        {/* STATISTIK */}

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Total Siswa"
            value={
              totalStudents
            }
            icon={
              <Users
                size={22}
              />
            }
            iconClass="bg-blue-50 text-blue-600"
          />

          <StatCard
            label="Sudah Diperiksa"
            value={
              checkedStudents
            }
            icon={
              <UserCheck
                size={22}
              />
            }
            iconClass="bg-emerald-50 text-emerald-600"
          />

          <StatCard
            label="Belum Diperiksa"
            value={
              uncheckedStudents
            }
            icon={
              <UserX
                size={22}
              />
            }
            iconClass="bg-amber-50 text-amber-600"
          />

          <StatCard
            label="Status Sehat"
            value={
              healthyStudents
            }
            icon={
              <CheckCircle2
                size={22}
              />
            }
            iconClass="bg-teal-50 text-[#0f766e]"
          />
        </div>

        {/* FILTER */}

        <div className="rounded-2xl border border-gray-100 bg-white p-5">
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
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
                    event.target.value
                  )
                }
                placeholder="Cari nama, NISN, NIK, atau orang tua..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-[#0f766e] focus:ring-2 focus:ring-[#0f766e]/10"
              />
            </div>

            <select
              value={
                classFilter
              }
              onChange={(
                event
              ) =>
                setClassFilter(
                  event.target.value
                )
              }
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#0f766e]"
            >
              <option value="SEMUA">
                Semua Kelas
              </option>

              {classes.map(
                (
                  className
                ) => (
                  <option
                    key={
                      className
                    }
                    value={
                      className
                    }
                  >
                    {className}
                  </option>
                )
              )}
            </select>

            <select
              value={
                statusFilter
              }
              onChange={(
                event
              ) =>
                setStatusFilter(
                  event.target.value
                )
              }
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#0f766e]"
            >
              <option value="SEMUA">
                Semua Status
              </option>

              <option value="Belum Diperiksa">
                Belum Diperiksa
              </option>

              <option value="Sehat">
                Sehat
              </option>

              <option value="Perlu Pantauan">
                Perlu Pantauan
              </option>

              <option value="Perlu Tindakan">
                Perlu Tindakan
              </option>
            </select>
          </div>
        </div>

        {/* TABLE */}

        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
          <div className="flex flex-col gap-3 border-b border-gray-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Daftar Siswa
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Menampilkan{" "}
                <span className="font-semibold text-gray-700">
                  {
                    filteredStudents.length
                  }
                </span>{" "}
                dari{" "}
                <span className="font-semibold text-gray-700">
                  {
                    students.length
                  }
                </span>{" "}
                siswa
              </p>
            </div>

            {students.length >
              0 && (
              <button
                type="button"
                onClick={
                  handleDeleteAll
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-50"
              >
                <Trash2
                  size={17}
                />

                Hapus Semua
              </button>
            )}
          </div>

          {filteredStudents.length >
          0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="border-b border-gray-100 bg-gray-50">
                  <tr>
                    <TableHead>
                      No
                    </TableHead>

                    <TableHead>
                      Siswa
                    </TableHead>

                    <TableHead>
                      NISN
                    </TableHead>

                    <TableHead>
                      Kelas
                    </TableHead>

                    <TableHead>
                      Jenis Kelamin
                    </TableHead>

                    <TableHead>
                      Orang Tua
                    </TableHead>

                    <TableHead>
                      Status
                    </TableHead>

                    <TableHead align="right">
                      Aksi
                    </TableHead>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredStudents.map(
                    (
                      student,
                      index
                    ) => {
                      const statusClass =
                        student.status ===
                        "Sehat"
                          ? "bg-emerald-50 text-emerald-600"
                          : student.status ===
                            "Perlu Pantauan"
                          ? "bg-amber-50 text-amber-600"
                          : student.status ===
                            "Perlu Tindakan"
                          ? "bg-red-50 text-red-600"
                          : "bg-gray-100 text-gray-500";

                      return (
                        <tr
                          key={
                            student.id
                          }
                          className="transition hover:bg-gray-50"
                        >
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {
                              index +
                              1
                            }
                          </td>

                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0fdfa] text-sm font-bold text-[#0f766e]">
                                {student.name
                                  .charAt(
                                    0
                                  )
                                  .toUpperCase()}
                              </div>

                              <div>
                                <p className="text-sm font-semibold text-gray-800">
                                  {
                                    student.name
                                  }
                                </p>

                                <p className="mt-0.5 text-xs text-gray-400">
                                  NIK:{" "}
                                  {
                                    student.nik ||
                                    "-"
                                  }
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-6 py-4 text-sm text-gray-600">
                            {
                              student.nisn ||
                              "-"
                            }
                          </td>

                          <td className="px-6 py-4">
                            <span className="inline-flex rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
                              {
                                student.class ||
                                "-"
                              }
                            </span>
                          </td>

                          <td className="px-6 py-4 text-sm text-gray-600">
                            {
                              student.gender ||
                              "-"
                            }
                          </td>

                          <td className="px-6 py-4 text-sm text-gray-600">
                            {
                              student.parentName ||
                              "-"
                            }
                          </td>

                          <td className="px-6 py-4">
                            <span
                              className={
                                "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold " +
                                statusClass
                              }
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-current" />

                              {
                                student.status
                              }
                            </span>
                          </td>

                          <td className="px-6 py-4">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setSelectedStudent(
                                    student
                                  )
                                }
                                className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-500 transition hover:bg-[#f0fdfa] hover:text-[#0f766e]"
                                title="Lihat detail"
                              >
                                <Eye
                                  size={
                                    17
                                  }
                                />
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  handleDelete(
                                    student.id
                                  )
                                }
                                className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                                title="Hapus"
                              >
                                <Trash2
                                  size={
                                    17
                                  }
                                />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    }
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="px-6 py-20 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-50 text-gray-400">
                <Users
                  size={30}
                />
              </div>

              <h3 className="mt-5 font-bold text-gray-900">
                {students.length ===
                0
                  ? "Belum Ada Data Siswa"
                  : "Data Tidak Ditemukan"}
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
                {students.length ===
                0
                  ? "Upload file Excel hasil download Dapodik untuk memasukkan data siswa."
                  : "Tidak ada siswa yang sesuai dengan pencarian atau filter."}
              </p>

              {students.length ===
                0 && (
                <button
                  type="button"
                  onClick={() =>
                    fileInputRef.current?.click()
                  }
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0f766e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0b5f59]"
                >
                  <Upload
                    size={18}
                  />

                  Upload Data Dapodik
                </button>
              )}
            </div>
          )}
        </div>

        {/* ======================================================
            DETAIL MODAL
        ====================================================== */}

        {selectedStudent && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
            onClick={() =>
              setSelectedStudent(
                null
              )
            }
          >
            <div
              className="max-h-[90vh] w-full max-w-7xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
              onClick={(
                event
              ) =>
                event.stopPropagation()
              }
            >
              {/* HEADER */}

              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#0f766e]">
                    Detail Siswa
                  </p>

                  <h2 className="mt-1 text-xl font-bold text-gray-900">
                    {
                      selectedStudent.name
                    }
                  </h2>

                  <p className="mt-1 text-sm text-gray-400">
                    {
                      selectedStudent.class ||
                      "-"
                    }
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedStudent(
                      null
                    )
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-500 hover:bg-gray-100"
                >
                  <X
                    size={20}
                  />
                </button>
              </div>

              {/* BODY */}

              <div className="space-y-8 p-6">
                <DetailSection
                  title="Data Peserta Didik"
                >
                  <DetailItem
                    label="Nama Peserta Didik"
                    value={
                      selectedStudent.name
                    }
                  />

                  <DetailItem
                    label="NIPD"
                    value={
                      selectedStudent.nipd
                    }
                  />

                  <DetailItem
                    label="NISN"
                    value={
                      selectedStudent.nisn
                    }
                  />

                  <DetailItem
                    label="NIK"
                    value={
                      selectedStudent.nik
                    }
                  />

                  <DetailItem
                    label="Kelas / Rombel"
                    value={
                      selectedStudent.class
                    }
                  />

                  <DetailItem
                    label="Jenis Kelamin"
                    value={
                      selectedStudent.gender
                    }
                  />

                  <DetailItem
                    label="Tempat Lahir"
                    value={
                      selectedStudent.birthPlace
                    }
                  />

                  <DetailItem
                    label="Tanggal Lahir"
                    value={
                      selectedStudent.birthDate
                    }
                  />

                  <DetailItem
                    label="Agama"
                    value={
                      selectedStudent.religion
                    }
                  />

                  <DetailItem
                    label="Tinggi Badan"
                    value={
                      selectedStudent.height
                    }
                  />

                  <DetailItem
                    label="Berat Badan"
                    value={
                      selectedStudent.weight
                    }
                  />

                  <DetailItem
                    label="Status"
                    value={
                      selectedStudent.status
                    }
                  />

                  <DetailItem
                    label="Catatan"
                    value={
                      selectedStudent.notes
                    }
                  />
                </DetailSection>

                <DetailSection
                  title="Alamat"
                >
                  <DetailItem
                    label="Alamat"
                    value={
                      selectedStudent.address
                    }
                  />

                  <DetailItem
                    label="RT"
                    value={
                      selectedStudent.rt
                    }
                  />

                  <DetailItem
                    label="RW"
                    value={
                      selectedStudent.rw
                    }
                  />

                  <DetailItem
                    label="Dusun"
                    value={
                      selectedStudent.dusun
                    }
                  />

                  <DetailItem
                    label="Kelurahan / Desa"
                    value={
                      selectedStudent.village
                    }
                  />

                  <DetailItem
                    label="Kecamatan"
                    value={
                      selectedStudent.district
                    }
                  />

                  <DetailItem
                    label="Kode Pos"
                    value={
                      selectedStudent.postalCode
                    }
                  />
                </DetailSection>

                {/* ==================================================
                    DATA AYAH
                ================================================== */}

                <DetailSection
                  title="Data Ayah Kandung"
                >
                  <DetailItem
                    label="Nama Ayah"
                    value={
                      selectedStudent.fatherName
                    }
                  />

                  <DetailItem
                    label="Tahun Lahir Ayah"
                    value={
                      selectedStudent.fatherBirthYear
                    }
                  />

                  <DetailItem
                    label="Pendidikan Ayah"
                    value={
                      selectedStudent.fatherEducation
                    }
                  />

                  <DetailItem
                    label="Pekerjaan Ayah"
                    value={
                      selectedStudent.fatherJob
                    }
                  />

                  <DetailItem
                    label="Penghasilan Ayah"
                    value={
                      selectedStudent.fatherIncome
                    }
                  />

                  <DetailItem
                    label="NIK Ayah"
                    value={
                      selectedStudent.fatherNik
                    }
                  />
                </DetailSection>

                {/* ==================================================
                    DATA IBU
                ================================================== */}

                <DetailSection
                  title="Data Ibu Kandung"
                >
                  <DetailItem
                    label="Nama Ibu"
                    value={
                      selectedStudent.motherName
                    }
                  />

                  <DetailItem
                    label="Tahun Lahir Ibu"
                    value={
                      selectedStudent.motherBirthYear
                    }
                  />

                  <DetailItem
                    label="Pendidikan Ibu"
                    value={
                      selectedStudent.motherEducation
                    }
                  />

                  <DetailItem
                    label="Pekerjaan Ibu"
                    value={
                      selectedStudent.motherJob
                    }
                  />

                  <DetailItem
                    label="Penghasilan Ibu"
                    value={
                      selectedStudent.motherIncome
                    }
                  />

                  <DetailItem
                    label="NIK Ibu"
                    value={
                      selectedStudent.motherNik
                    }
                  />
                </DetailSection>

                {/* ==================================================
                    DATA WALI
                ================================================== */}

                <DetailSection
                  title="Data Wali"
                >
                  <DetailItem
                    label="Nama Wali"
                    value={
                      selectedStudent.guardianName
                    }
                  />

                  <DetailItem
                    label="Tahun Lahir Wali"
                    value={
                      selectedStudent.guardianBirthYear
                    }
                  />

                  <DetailItem
                    label="Pendidikan Wali"
                    value={
                      selectedStudent.guardianEducation
                    }
                  />

                  <DetailItem
                    label="Pekerjaan Wali"
                    value={
                      selectedStudent.guardianJob
                    }
                  />

                  <DetailItem
                    label="Penghasilan Wali"
                    value={
                      selectedStudent.guardianIncome
                    }
                  />

                  <DetailItem
                    label="NIK Wali"
                    value={
                      selectedStudent.guardianNik
                    }
                  />
                </DetailSection>

                {/* ==================================================
                    SEMUA KOLOM EXCEL
                ================================================== */}

                {Object.keys(
                  selectedStudent.extraData ||
                    {}
                ).length > 0 && (
                  <DetailSection
                    title="Data Lengkap Dari Excel Dapodik"
                  >
                    {Object.entries(
                      selectedStudent.extraData ||
                        {}
                    ).map(
                      ([
                        key,
                        value,
                      ]) => (
                        <DetailItem
                          key={
                            key
                          }
                          label={
                            key
                          }
                          value={
                            value
                          }
                        />
                      )
                    )}
                  </DetailSection>
                )}
              </div>

              {/* FOOTER */}

              <div className="flex justify-end gap-3 border-t border-gray-100 px-6 py-5">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedStudent(
                      null
                    )
                  }
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Tutup
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleDelete(
                      selectedStudent.id
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-100"
                >
                  <Trash2
                    size={17}
                  />

                  Hapus Data
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

// ============================================================
// STAT CARD
// ============================================================

function StatCard({
  label,
  value,
  icon,
  iconClass,
}: {
  label: string;
  value: number;
  icon: ReactNode;
  iconClass: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5">
      <div>
        <p className="text-sm font-medium text-gray-500">
          {label}
        </p>

        <p className="mt-2 text-3xl font-bold text-gray-900">
          {value}
        </p>
      </div>

      <div
        className={
          "flex h-11 w-11 items-center justify-center rounded-xl " +
          iconClass
        }
      >
        {icon}
      </div>
    </div>
  );
}

// ============================================================
// TABLE HEAD
// ============================================================

function TableHead({
  children,
  align = "left",
}: {
  children: ReactNode;
  align?: "left" | "right";
}) {
  return (
    <th
      className={
        "px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-400 " +
        (align === "right"
          ? "text-right"
          : "text-left")
      }
    >
      {children}
    </th>
  );
}

// ============================================================
// DETAIL SECTION
// ============================================================

function DetailSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-gray-100 bg-gray-50/50 p-5">
      <div className="border-b border-gray-200 pb-4">
        <h3 className="text-base font-bold text-gray-900">
          {title}
        </h3>
      </div>

      <div className="grid gap-x-8 gap-y-6 pt-5 sm:grid-cols-2 lg:grid-cols-3">
        {children}
      </div>
    </section>
  );
}

// ============================================================
// DETAIL ITEM
// ============================================================

function DetailItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
        {label}
      </p>

      <p className="mt-2 break-words text-sm font-semibold text-gray-800">
        {value || "-"}
      </p>
    </div>
  );
}