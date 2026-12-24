import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Unbounded } from "next/font/google";
import { ChevronLeft } from "lucide-react";
import { STUDENTS, getStudentBySlug } from "@/lib/tka";
import { CategoryBadge } from "@/components/CategoryBadge";

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const canvasClass =
  "rounded-2xl bg-[#1b1b1b] bg-[linear-gradient(180deg,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0.25)_100%)] border border-white/[0.07]";

function maskNisn(nisn: string): string {
  const clean = nisn.trim();
  if (!clean) return "••••";
  if (clean.length <= 4) return "*".repeat(clean.length);
  return `${clean.slice(0, 2)}${"*".repeat(clean.length - 4)}${clean.slice(-2)}`;
}

interface DetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return STUDENTS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: DetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const student = getStudentBySlug(slug);
  if (!student) {
    return { title: "Peserta Tidak Ditemukan — Setrum Labs" };
  }
  return {
    title: `${student.nama} — Setrum Labs`,
    description: `Detail nilai TKA untuk ${student.nama} (Peringkat #${student.rank}, Rata-rata ${student.avg.toFixed(2)})`,
  };
}

export default async function DetailPage({ params }: DetailPageProps) {
  const { slug } = await params;
  const student = getStudentBySlug(slug);

  if (!student) {
    notFound();
  }

  return (
    <div className="min-h-screen w-full bg-[#07080b] text-[#f5f7fa] pb-12">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 w-full border-b border-white/[0.07] bg-[#07080b]/95 backdrop-blur-md">
        <div className="w-full max-w-[600px] mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8e96a4] hover:text-[#f5f7fa] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
          <span className="text-xs text-[#71717a] tabular-nums">
            Rank {student.rank} / {STUDENTS.length}
          </span>
        </div>
      </header>

      <main className="w-full max-w-[600px] mx-auto px-4 py-5 space-y-3">
        {/* Identity Card */}
        <section className="rounded-2xl pt-6 bg-none bg-[linear-gradient(180deg,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0.25)_100%)] sm:p-6">
          <div className="text-center pb-6 mb-6 md:-mb-2 border-b border-white/[0.06]">
            <h1
              className={`${unbounded.className} text-lg sm:text-2xl font-semibold tracking-tight text-[#f5f7fa]`}
            >
              {student.nama}
            </h1>

            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-[#141414] border border-white/[0.07] text-[#d4d4d8] text-[11px] font-medium tabular-nums">
                Peringkat #{student.rank}
              </span>
              {student.istimewaCount > 0 && (
                <CategoryBadge kategori="Istimewa" label={`${student.istimewaCount} Istimewa`} />
              )}
            </div>
          </div>
        </section>

        {/* Stats Row */}
        <section className="grid grid-cols-3 gap-3 text-center">
          <div className={`${canvasClass} px-4 py-4`}>
            <div className="text-xl sm:text-2xl font-semibold text-[#f5f7fa] tabular-nums mt-1">
              {student.avg.toFixed(2)}
            </div>
            <div className="text-[11px] text-[#71717a]">Rata-rata</div>
          </div>
          <div className={`${canvasClass} px-4 py-4`}>
            <div className="text-xl sm:text-2xl font-semibold text-[#f5f7fa] tabular-nums mt-1">
              {student.maxNilai.toFixed(2)}
            </div>
            <div className="text-[11px] text-[#71717a]">Tertinggi</div>
          </div>
          <div className={`${canvasClass} px-4 py-4`}>
            <div className="text-xl sm:text-2xl font-semibold text-[#8e96a4] tabular-nums mt-1">
              {student.minNilai.toFixed(2)}
            </div>
            <div className="text-[11px] text-[#71717a]">Terendah</div>
          </div>
        </section>

        {/* Category Summary */}
        <section className="flex flex-wrap justify-center gap-2 py-1">
          <CategoryBadge kategori="Istimewa" label={`Istimewa: ${student.istimewaCount}`} size="md" />
          <CategoryBadge kategori="Baik" label={`Baik: ${student.baikCount}`} size="md" />
          <CategoryBadge kategori="Memadai" label={`Memadai: ${student.memadaiCount}`} size="md" />
          <CategoryBadge kategori="Kurang" label={`Kurang: ${student.kurangCount}`} size="md" />
        </section>

        {/* Results Table */}
        <section className={`${canvasClass} overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full text-[13px] md:min-w-[420px]">
              <thead>
                <tr className="border-b border-white/[0.06] bg-[#141414] text-[#71717a] text-[11px] uppercase tracking-wider">
                  <th className="py-2.5 px-3 md:px-4 text-left w-11 md:w-12">No</th>
                  <th className="py-2.5 px-3 md:px-4 text-left">
                    <span className="md:hidden">Mapel & Nilai Akhir</span>
                    <span className="hidden md:inline">Mata Pelajaran</span>
                  </th>
                  <th className="hidden md:table-cell py-2.5 px-4 text-right w-28">
                    Nilai Akhir
                  </th>
                  <th className="py-2.5 px-3 md:px-4 text-right w-24 md:w-32">Kategori</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {student.items.map((item) => (
                  <tr key={item.no} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 px-3 md:px-4 text-[#71717a] tabular-nums align-top md:align-middle">
                      {item.no}
                    </td>
                    <td className="py-3 px-3 md:px-4">
                      <div className="font-medium text-[#f5f7fa]">{item.mapel}</div>
                      <div className="md:hidden text-xs font-semibold text-[#a1a1aa] tabular-nums mt-0.5">
                        {item.nilai.toFixed(2)}
                      </div>
                    </td>
                    <td className="hidden md:table-cell py-3 px-4 text-right font-semibold text-[#f5f7fa] tabular-nums">
                      {item.nilai.toFixed(2)}
                    </td>
                    <td className="py-3 px-3 md:px-4 text-right align-top md:align-middle">
                      <CategoryBadge kategori={item.kategori} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Info Box */}
        <section className="pt-10 text-xs text-[#8e96a4] leading-relaxed">
          <div className="text-[11px] font-medium uppercase tracking-wider text-[#a1a1aa] mb-2">
            Informasi
          </div>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              Hasil TKA yang ditampilkan bukan Sertifikat Hasil Tes Kemampuan Akademik (SHTKA).
            </li>
            <li>
              Simbol (-) menunjukkan peserta tidak mengikuti pelaksanaan TKA pada mata pelajaran
              tersebut.
            </li>
            <li>
              Simbol (--) menunjukkan peserta berhasil login tetapi tidak mengerjakan soal.
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}