import Link from "next/link";
import { Unbounded } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import { STUDENTS, getIstimewaAchievers, getOverallStats, getSubjectStats } from "@/lib/tka";

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["600", "700"],
});

interface HomeViewProps {
  onNavigateTab: (tab: "leaderboard" | "stats" | "peserta" | "info") => void;
}

const HOME_REVEAL_STYLES = `
  @keyframes homeTextReveal {
    0% {
      opacity: 0;
      transform: translate3d(0, 14px, 0);
      filter: blur(4px);
    }
    100% {
      opacity: 1;
      transform: translate3d(0, 0, 0);
      filter: blur(0);
    }
  }

  .home-reveal {
    opacity: 0;
    will-change: transform, opacity, filter;
    animation: homeTextReveal 680ms cubic-bezier(0.22, 1, 0.36, 1) var(--reveal-delay, 0ms) both;
  }

  @media (prefers-reduced-motion: reduce) {
    .home-reveal {
      opacity: 1;
      filter: none;
      transform: none;
      animation: none;
    }
  }
`;

export function HomeView({ onNavigateTab }: HomeViewProps) {
  const overall = getOverallStats(STUDENTS);
  const subjects = getSubjectStats(STUDENTS);
  const istimewaList = getIstimewaAchievers(STUDENTS);

  return (
    <div className="max-w-2xl mx-auto px-2 py-6 sm:py-10 space-y-7">
      <style>{HOME_REVEAL_STYLES}</style>

      <header className="space-y-2.5">
        <h1
          style={{ "--reveal-delay": "40ms" } as React.CSSProperties}
          className={`home-reveal ${unbounded.className} text-2xl sm:text-3xl font-semibold tracking-tight text-[#f5f7fa]`}
        >
          Selamat datang,
        </h1>
        <p
          style={{ "--reveal-delay": "130ms" } as React.CSSProperties}
          className="home-reveal text-sm leading-relaxed text-[#8e96a4]"
        >
          Ringkasan terstruktur hasil Tes Kemampuan Akademik kelas XII TM A, mencakup peringkat peserta, sebaran nilai per mata pelajaran, dan rincian capaian individu.
        </p>
      </header>

      <p
        style={{ "--reveal-delay": "220ms" } as React.CSSProperties}
        className="home-reveal text-xs sm:text-[13px] leading-relaxed text-[#d4d4d8] tabular-nums"
      >
        Rekapitulasi mencakup{" "}
        <strong className="text-[#f5f7fa] font-medium">{overall.totalStudents}</strong> peserta
        aktif, rata-rata kelas{" "}
        <strong className="text-[#f5f7fa] font-medium">{overall.classAvg.toFixed(2)}</strong>{" "}
        (median {overall.medianAvg.toFixed(2)}), serta{" "}
        <strong className="text-[#f5f7fa] font-medium">{subjects.length}</strong> mata pelajaran (
        {overall.totalSubjectEntries} entri) dengan{" "}
        <strong className="text-[#f5f7fa] font-medium">5</strong> perolehan predikat Istimewa.
        {overall.topStudent && (
          <>
            {" "}
            Capaian tertinggi sementara tercatat atas nama{" "}
            <Link
              href={`/details/${overall.topStudent.slug}`}
              className="text-[#f5f7fa] underline underline-offset-4 hover:opacity-80"
            >
              {overall.topStudent.nama}
            </Link>{" "}
            dengan rata-rata{" "}
            <span className="font-bold underline">
              {overall.topStudent.avg.toFixed(2)}
            </span>
          </>
        )}
      </p>

      <nav
        style={{ "--reveal-delay": "310ms" } as React.CSSProperties}
        className="home-reveal flex flex-wrap items-center gap-x-5 gap-y-2 text-xs"
      >
        <button
          type="button"
          onClick={() => onNavigateTab("leaderboard")}
          className="inline-flex items-center gap-1 text-[#f5f7fa] hover:underline underline-offset-4 cursor-pointer"
        >
          <span>Leaderboard</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#71717a]" />
        </button>
        <button
          type="button"
          onClick={() => onNavigateTab("stats")}
          className="inline-flex items-center gap-1 text-[#a1a1aa] hover:text-[#f5f7fa] transition-colors cursor-pointer"
        >
          <span>Statistik</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#71717a]" />
        </button>
        <button
          type="button"
          onClick={() => onNavigateTab("peserta")}
          className="inline-flex items-center gap-1 text-[#a1a1aa] hover:text-[#f5f7fa] transition-colors cursor-pointer"
        >
          <span>Direktori Peserta</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#71717a]" />
        </button>
      </nav>

      <p
        style={{ "--reveal-delay": "390ms" } as React.CSSProperties}
        className="home-reveal text-xs leading-relaxed text-[#71717a]"
      >
        Catatan: Rekap ini bukan Sertifikat Hasil Tes Kemampuan Akademik (SHTKA) resmi. Tanda{" "}
        <span className="text-[#d4d4d8]">(-)</span> berarti tidak mengikuti mapel terkait, dan{" "}
        <span className="text-[#d4d4d8]">(--)</span> berarti login tanpa mengerjakan soal. Predikat
        terbagi atas Istimewa, Baik, Memadai, dan Kurang.
      </p>

      <footer
        style={{ "--reveal-delay": "470ms" } as React.CSSProperties}
        className="home-reveal pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[11px] text-[#71717a] tabular-nums"
      >
        <span>
          Developed by{" "}
          <a
            href="https://instagram.com/mhmdikhsxn"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#d4d4d8] hover:text-[#f5f7fa] underline underline-offset-4 transition-colors"
          >
            @mhmdikhsxn
          </a>
        </span>
        <span>&copy; 2027 SXN Studio. All rights reserved.</span>
      </footer>
    </div>
  );
}