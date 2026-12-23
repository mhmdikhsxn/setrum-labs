import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { STUDENTS, getStudentBySlug } from "@/lib/tka";
import { CategoryBadge } from "@/components/CategoryBadge";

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
    <div className="min-h-screen bg-[#111111] text-[#f4f4f5] pb-12">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-[#2c2c2c] bg-[#111111]/95 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#a1a1aa] hover:text-[#f4f4f5] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Kembali ke Setrum Labs</span>
          </Link>
          <span className="text-xs text-[#a1a1aa] tabular-nums">
            Peringkat #{student.rank} dari {STUDENTS.length}
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-5 space-y-4">
        {/* Identity Card */}
        <section className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#a1a1aa]">
              Identitas Peserta
            </span>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-[#262626] border border-[#2c2c2c] text-[#d4d4d8] text-[11px] font-semibold tabular-nums">
                Peringkat #{student.rank}
              </span>
              {student.istimewaCount > 0 && (
                <CategoryBadge kategori="Istimewa" label={`${student.istimewaCount} Istimewa`} />
              )}
            </div>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold text-[#f4f4f5] pb-3.5 mb-3.5 border-b border-[#2c2c2c]">
            {student.nama}
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div>
              <div className="text-[11px] text-[#a1a1aa]">NISN</div>
              <div className="font-semibold text-[#f4f4f5] tabular-nums">{student.nisn}</div>
            </div>
            <div>
              <div className="text-[11px] text-[#a1a1aa]">Tanggal Lahir</div>
              <div className="font-semibold text-[#f4f4f5]">{student.tgl_lahir}</div>
            </div>
          </div>
        </section>

        {/* Stats Row */}
        <section className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-4">
            <div className="text-[11px] uppercase tracking-wider text-[#a1a1aa]">Rata-rata</div>
            <div className="text-xl sm:text-2xl font-bold text-[#f4f4f5] tabular-nums mt-1">
              {student.avg.toFixed(2)}
            </div>
          </div>
          <div className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-4">
            <div className="text-[11px] uppercase tracking-wider text-[#a1a1aa]">Tertinggi</div>
            <div className="text-xl sm:text-2xl font-bold text-[#f4f4f5] tabular-nums mt-1">
              {student.maxNilai.toFixed(2)}
            </div>
          </div>
          <div className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-4">
            <div className="text-[11px] uppercase tracking-wider text-[#a1a1aa]">Terendah</div>
            <div className="text-xl sm:text-2xl font-bold text-[#a1a1aa] tabular-nums mt-1">
              {student.minNilai.toFixed(2)}
            </div>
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
        <section className="rounded-xl bg-[#181818] border border-[#2c2c2c] overflow-hidden">
          <div className="px-4 py-3.5 border-b border-[#2c2c2c]">
            <h2 className="text-sm font-bold text-[#f4f4f5]">Hasil Tes</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[13px] min-w-[420px]">
              <thead>
                <tr className="border-b border-[#2c2c2c] bg-[#141414] text-[#a1a1aa] text-[11px] uppercase tracking-wider">
                  <th className="py-2.5 px-4 text-left w-12">No</th>
                  <th className="py-2.5 px-4 text-left">Mata Pelajaran</th>
                  <th className="py-2.5 px-4 text-right w-28">Nilai Akhir</th>
                  <th className="py-2.5 px-4 text-right w-32">Kategori</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2c2c2c]">
                {student.items.map((item) => (
                  <tr key={item.no} className="hover:bg-[#222222]">
                    <td className="py-3 px-4 text-[#a1a1aa] tabular-nums">{item.no}</td>
                    <td className="py-3 px-4 font-medium text-[#f4f4f5]">{item.mapel}</td>
                    <td className="py-3 px-4 text-right font-semibold text-[#f4f4f5] tabular-nums">
                      {item.nilai.toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <CategoryBadge kategori={item.kategori} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Info Box */}
        <section className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-4 text-xs text-[#a1a1aa] leading-relaxed">
          <div className="font-bold text-[#f4f4f5] mb-1.5">Informasi</div>
          <ul className="list-disc pl-5 space-y-1">
            <li>Hasil TKA yang ditampilkan bukan Sertifikat Hasil Tes Kemampuan Akademik (SHTKA).</li>
            <li>Simbol (-) menunjukkan peserta tidak mengikuti pelaksanaan TKA pada mata pelajaran tersebut.</li>
            <li>Simbol (--) menunjukkan peserta berhasil login tetapi tidak mengerjakan soal.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
