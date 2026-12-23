import rawStudents from "@/data/students.json";

export type CategoryKey = "istimewa" | "baik" | "memadai" | "kurang";

export interface SubjectItem {
  no: string;
  mapel: string;
  nilai: number;
  kategori: string;
}

export interface StudentRaw {
  nama: string;
  nisn: string;
  tgl_lahir: string;
  status: string;
  avg: number;
  items: SubjectItem[];
}

export interface Student extends StudentRaw {
  key: string;
  slug: string;
  initials: string;
  shortName: string;
  rank: number;
  istimewaCount: number;
  baikCount: number;
  memadaiCount: number;
  kurangCount: number;
  maxNilai: number;
  minNilai: number;
  bestMapel: string;
}

export interface SubjectStat {
  mapel: string;
  shortName: string;
  count: number;
  percentage: number;
  avg: number;
  max: number;
  maxStudent: string;
  min: number;
  minStudent: string;
  categories: Record<CategoryKey, number>;
}

export interface IstimewaEntry {
  studentKey: string;
  nama: string;
  nisn: string;
  avg: number;
  rank: number;
  mapel: string;
  nilai: number;
}

export interface ScoreBucket {
  label: string;
  count: number;
  min: number;
  max: number;
}

export function getCategoryKey(kat: string): CategoryKey {
  const k = String(kat || "").trim().toLowerCase();
  if (k.includes("istimewa")) return "istimewa";
  if (k.includes("baik")) return "baik";
  if (k.includes("memadai")) return "memadai";
  return "kurang";
}

export function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function titleCase(word: string): string {
  const lower = word.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

/**
 * Nama ringkas untuk podium / kartu sempit.
 * "MUHAMMAD IKHSAN" -> "M. Ikhsan"
 * "REYHAN RIZKI ALBARKAH" -> "Reyhan R.A"
 * "FUAD SAIFUDDIN" -> "Fuad S"
 */
export function getShortName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return titleCase(parts[0]);

  const first = parts[0].toLowerCase();
  if (first === "muhammad" || first === "mohammad" || first === "mochamad" || first === "mochammad") {
    return `M. ${titleCase(parts[1])}`;
  }

  const restInitials = parts
    .slice(1)
    .map((p) => p.charAt(0).toUpperCase())
    .join(".");

  return `${titleCase(parts[0])} ${restInitials}`;
}

export function formatShortMapel(mapel: string): string {
  const map: Record<string, string> = {
    "Bahasa Indonesia": "B. Indonesia",
    "Bahasa Inggris": "B. Inggris",
    "Matematika": "Matematika",
    "Teknik Elektronika": "T. Elektronika",
    "Bahasa Indonesia Tingkat Lanjut": "B. Indo Lanjut",
    "Sosiologi": "Sosiologi",
    "Pendidikan Pancasila dan Kewarganegaraan": "PPKn",
    "Geografi": "Geografi",
    "Sejarah": "Sejarah",
    "Matematika Tingkat Lanjut": "Mat. Lanjut",
    "Bahasa Inggris Tingkat Lanjut": "B. Ing Lanjut",
    "Projek Kreatif dan Kewirausahaan": "PKK",
    "Ekonomi": "Ekonomi",
  };
  return map[mapel] ?? mapel;
}

const typedRaw = rawStudents as StudentRaw[];

const sortedByAvg = [...typedRaw].sort(
  (a, b) => b.avg - a.avg || a.nama.localeCompare(b.nama, "id")
);

export const STUDENTS: Student[] = sortedByAvg.map((s, idx) => {
  const counts: Record<CategoryKey, number> = {
    istimewa: 0,
    baik: 0,
    memadai: 0,
    kurang: 0,
  };
  let maxNilai = -Infinity;
  let minNilai = Infinity;
  let bestMapel = "-";

  for (const item of s.items) {
    counts[getCategoryKey(item.kategori)]++;
    if (item.nilai > maxNilai) {
      maxNilai = item.nilai;
      bestMapel = item.mapel;
    }
    if (item.nilai < minNilai) {
      minNilai = item.nilai;
    }
  }

  return {
    ...s,
    key: `${idx}__${s.nama}`,
    slug: toSlug(s.nama),
    initials: getInitials(s.nama),
    shortName: getShortName(s.nama),
    rank: idx + 1,
    istimewaCount: counts.istimewa,
    baikCount: counts.baik,
    memadaiCount: counts.memadai,
    kurangCount: counts.kurang,
    maxNilai: maxNilai === -Infinity ? 0 : maxNilai,
    minNilai: minNilai === Infinity ? 0 : minNilai,
    bestMapel,
  };
});

export function getStudentBySlug(slug: string): Student | undefined {
  return STUDENTS.find((s) => s.slug === slug);
}

export function getSubjectStats(students: Student[] = STUDENTS): SubjectStat[] {
  const map = new Map<
    string,
    {
      sum: number;
      count: number;
      max: number;
      maxStudent: string;
      min: number;
      minStudent: string;
      categories: Record<CategoryKey, number>;
    }
  >();

  for (const s of students) {
    for (const item of s.items) {
      const cur = map.get(item.mapel) ?? {
        sum: 0,
        count: 0,
        max: -Infinity,
        maxStudent: "",
        min: Infinity,
        minStudent: "",
        categories: { istimewa: 0, baik: 0, memadai: 0, kurang: 0 },
      };
      cur.sum += item.nilai;
      cur.count += 1;
      cur.categories[getCategoryKey(item.kategori)] += 1;
      if (item.nilai > cur.max) {
        cur.max = item.nilai;
        cur.maxStudent = s.nama;
      }
      if (item.nilai < cur.min) {
        cur.min = item.nilai;
        cur.minStudent = s.nama;
      }
      map.set(item.mapel, cur);
    }
  }

  const totalStudents = students.length || 1;
  return Array.from(map.entries())
    .map(([mapel, d]) => ({
      mapel,
      shortName: formatShortMapel(mapel),
      count: d.count,
      percentage: Math.round((d.count / totalStudents) * 100),
      avg: d.sum / d.count,
      max: d.max,
      maxStudent: d.maxStudent,
      min: d.min,
      minStudent: d.minStudent,
      categories: d.categories,
    }))
    .sort((a, b) => b.count - a.count || b.avg - a.avg);
}

export function getIstimewaAchievers(students: Student[] = STUDENTS): IstimewaEntry[] {
  const entries: IstimewaEntry[] = [];
  for (const s of students) {
    for (const item of s.items) {
      if (getCategoryKey(item.kategori) === "istimewa") {
        entries.push({
          studentKey: s.key,
          nama: s.nama,
          nisn: s.nisn,
          avg: s.avg,
          rank: s.rank,
          mapel: item.mapel,
          nilai: item.nilai,
        });
      }
    }
  }
  return entries.sort((a, b) => b.nilai - a.nilai || a.rank - b.rank);
}

export function getOverallStats(students: Student[] = STUDENTS) {
  const totalStudents = students.length;
  const avgs = students.map((s) => s.avg).sort((a, b) => a - b);
  const classAvg = avgs.reduce((acc, v) => acc + v, 0) / (totalStudents || 1);
  const medianAvg =
    totalStudents === 0
      ? 0
      : totalStudents % 2 === 1
      ? avgs[Math.floor(totalStudents / 2)]
      : (avgs[totalStudents / 2 - 1] + avgs[totalStudents / 2]) / 2;

  const categories: Record<CategoryKey, number> = {
    istimewa: 0,
    baik: 0,
    memadai: 0,
    kurang: 0,
  };

  let totalSubjectEntries = 0;
  let highestSubjectScore: { nama: string; mapel: string; nilai: number } | null = null;

  for (const s of students) {
    for (const item of s.items) {
      totalSubjectEntries++;
      categories[getCategoryKey(item.kategori)]++;
      if (!highestSubjectScore || item.nilai > highestSubjectScore.nilai) {
        highestSubjectScore = { nama: s.nama, mapel: item.mapel, nilai: item.nilai };
      }
    }
  }

  const buckets: ScoreBucket[] = [
    { label: "< 520", min: 0, max: 520, count: 0 },
    { label: "520–559", min: 520, max: 560, count: 0 },
    { label: "560–599", min: 560, max: 600, count: 0 },
    { label: "600–639", min: 600, max: 640, count: 0 },
    { label: "≥ 640", min: 640, max: 1000, count: 0 },
  ];

  for (const s of students) {
    const b = buckets.find((x) => s.avg >= x.min && s.avg < x.max);
    if (b) b.count++;
  }

  return {
    totalStudents,
    classAvg,
    medianAvg,
    topStudent: students[0] ?? null,
    bottomStudent: students[students.length - 1] ?? null,
    highestSubjectScore,
    totalSubjectEntries,
    categories,
    buckets,
  };
}
