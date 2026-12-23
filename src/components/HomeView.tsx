import Link from "next/link";
import { ArrowRight, BarChart3, Trophy, Users } from "lucide-react";
import { STUDENTS, getIstimewaAchievers, getOverallStats, getSubjectStats } from "@/lib/tka";
import { CategoryBadge } from "./CategoryBadge";

interface HomeViewProps {
  onNavigateTab: (tab: "leaderboard" | "stats" | "peserta" | "info") => void;
}

export function HomeView({ onNavigateTab }: HomeViewProps) {
  const overall = getOverallStats(STUDENTS);
  const subjects = getSubjectStats(STUDENTS);
  const istimewaList = getIstimewaAchievers(STUDENTS);

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      {/* Intro Banner */}
      <section className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#262626] border border-[#2c2c2c] text-[11px] font-semibold text-[#d4d4d8]">
              Setrum Labs &bull; XII TM A
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#f4f4f5] tracking-tight">
              Pusat Informasi &amp; Rekap Nilai TKA
            </h2>
            <p className="text-xs sm:text-sm text-[#a1a1aa] max-w-2xl leading-relaxed">
              Ringkasan hasil Tes Kemampuan Akademik (TKA) kelas XII TM A yang mencakup peringkat
              peserta, statistik mata pelajaran, dan rincian capaian nilai masing-masing murid.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigateTab("leaderboard")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#f4f4f5] text-[#111111] text-xs font-bold hover:bg-white transition-colors"
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>Leaderboard</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab("stats")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#111111] border border-[#2c2c2c] text-[#f4f4f5] text-xs font-semibold hover:bg-[#222222] transition-colors"
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Statistik</span>
            </button>
          </div>
        </div>
      </section>

      {/* Ringkasan Angka */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[#a1a1aa]">Total Peserta</div>
          <div className="text-2xl font-bold text-[#f4f4f5] tabular-nums mt-1">
            {overall.totalStudents} Murid
          </div>
          <div className="text-[11px] text-[#71717a] mt-1">Kelas XII TM A</div>
        </div>

        <div className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[#a1a1aa]">Rata-rata Kelas</div>
          <div className="text-2xl font-bold text-[#f4f4f5] tabular-nums mt-1">
            {overall.classAvg.toFixed(2)}
          </div>
          <div className="text-[11px] text-[#71717a] mt-1 tabular-nums">
            Median {overall.medianAvg.toFixed(2)}
          </div>
        </div>

        <div className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[#a1a1aa]">Mata Pelajaran</div>
          <div className="text-2xl font-bold text-[#f4f4f5] tabular-nums mt-1">
            {subjects.length} Mapel
          </div>
          <div className="text-[11px] text-[#71717a] mt-1 tabular-nums">
            {overall.totalSubjectEntries} entri nilai
          </div>
        </div>

        <div className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[#a1a1aa]">Predikat Istimewa</div>
          <div className="text-2xl font-bold text-[#f4f4f5] tabular-nums mt-1">
            {istimewaList.length} Nilai
          </div>
          <div className="text-[11px] text-[#71717a] mt-1">Capaian tertinggi</div>
        </div>
      </section>

      {/* Highlight Tertinggi & Akses Cepat */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {overall.topStudent && (
          <Link
            href={`/details/${overall.topStudent.slug}`}
            className="rounded-xl bg-[#181818] border border-[#2c2c2c] hover:border-[#3f3f46] hover:bg-[#222222] p-4 transition-colors flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#a1a1aa]">
                Peringkat #1 Tertinggi
              </div>
              <div className="text-base font-bold text-[#f4f4f5] mt-1 truncate">
                {overall.topStudent.nama}
              </div>
              <div className="text-xs text-[#a1a1aa] mt-0.5 tabular-nums">
                Rata-rata {overall.topStudent.avg.toFixed(2)} &bull; {overall.topStudent.istimewaCount} Istimewa
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#a1a1aa] shrink-0" />
          </Link>
        )}

        <button
          type="button"
          onClick={() => onNavigateTab("peserta")}
          className="text-left rounded-xl bg-[#181818] border border-[#2c2c2c] hover:border-[#3f3f46] hover:bg-[#222222] p-4 transition-colors flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#a1a1aa]">
              Direktori Peserta
            </div>
            <div className="text-base font-bold text-[#f4f4f5] mt-1">
              Lihat Daftar Semua Murid
            </div>
            <div className="text-xs text-[#a1a1aa] mt-0.5">
              Cari nama, filter kategori, dan buka rincian nilai per peserta
            </div>
          </div>
          <Users className="w-4 h-4 text-[#a1a1aa] shrink-0" />
        </button>
      </section>

      {/* Informasi Penting & Keterangan Kategori */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-5">
          <h3 className="text-sm font-bold text-[#f4f4f5] mb-3">Informasi Penting</h3>
          <ul className="space-y-2 text-[13px] text-[#a1a1aa] list-disc pl-5 leading-relaxed">
            <li>
              Hasil TKA yang ditampilkan bukan Sertifikat Hasil Tes Kemampuan Akademik (SHTKA) resmi.
            </li>
            <li>
              Simbol <code className="px-1.5 py-0.5 rounded bg-[#262626] text-[#f4f4f5]">(-)</code>{" "}
              menunjukkan peserta tidak mengikuti pelaksanaan TKA pada mata pelajaran tersebut.
            </li>
            <li>
              Simbol <code className="px-1.5 py-0.5 rounded bg-[#262626] text-[#f4f4f5]">(--)</code>{" "}
              menunjukkan peserta berhasil login tetapi tidak mengerjakan soal.
            </li>
          </ul>
        </div>

        <div className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-5">
          <h3 className="text-sm font-bold text-[#f4f4f5] mb-3">Keterangan Kategori Nilai</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#a1a1aa]">
            <div className="rounded-lg bg-[#111111] border border-[#2c2c2c] p-3 flex items-center justify-between gap-2">
              <span>Capaian tertinggi</span>
              <CategoryBadge kategori="Istimewa" />
            </div>
            <div className="rounded-lg bg-[#111111] border border-[#2c2c2c] p-3 flex items-center justify-between gap-2">
              <span>Di atas standar</span>
              <CategoryBadge kategori="Baik" />
            </div>
            <div className="rounded-lg bg-[#111111] border border-[#2c2c2c] p-3 flex items-center justify-between gap-2">
              <span>Memenuhi standar</span>
              <CategoryBadge kategori="Memadai" />
            </div>
            <div className="rounded-lg bg-[#111111] border border-[#2c2c2c] p-3 flex items-center justify-between gap-2">
              <span>Perlu evaluasi</span>
              <CategoryBadge kategori="Kurang" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
