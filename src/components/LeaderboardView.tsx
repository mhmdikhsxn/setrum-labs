"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, Crown, Info, Search } from "lucide-react";
import { STUDENTS, getOverallStats, type Student } from "@/lib/tka";
import { CategoryBadge } from "./CategoryBadge";

type RankMetric = "avg" | "maxNilai" | "istimewa";

interface LeaderboardViewProps {
  onNavigateTab?: (tab: "stats" | "info" | "peserta") => void;
}

export function LeaderboardView({ onNavigateTab }: LeaderboardViewProps) {
  const router = useRouter();
  const [metric, setMetric] = useState<RankMetric>("avg");
  const [search, setSearch] = useState("");
  const overall = useMemo(() => getOverallStats(STUDENTS), []);

  const ranked = useMemo(() => {
    const copy = [...STUDENTS];
    copy.sort((a, b) => {
      if (metric === "maxNilai") {
        return b.maxNilai - a.maxNilai || b.avg - a.avg || a.nama.localeCompare(b.nama, "id");
      }
      if (metric === "istimewa") {
        return b.istimewaCount - a.istimewaCount || b.avg - a.avg || a.nama.localeCompare(b.nama, "id");
      }
      return b.avg - a.avg || a.nama.localeCompare(b.nama, "id");
    });
    return copy;
  }, [metric]);

  const top3 = ranked.slice(0, 3);
  const rest = ranked.slice(3);

  const filteredTable = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return ranked;
    return ranked.filter(
      (s) => s.nama.toLowerCase().includes(q) || s.nisn.toLowerCase().includes(q)
    );
  }, [ranked, search]);

  const formatScore = (s: Student) => {
    if (metric === "maxNilai") return s.maxNilai.toFixed(2);
    if (metric === "istimewa") return `${s.istimewaCount} Mapel`;
    return s.avg.toFixed(2);
  };

  const first = top3[0];
  const second = top3[1];
  const third = top3[2];

  return (
    <div className="space-y-4">
      {/* Info Tertinggi (Desktop only, so mobile opens straight into the reference Leaderboard) */}
      <div className="hidden md:grid grid-cols-2 gap-3">
        {overall.topStudent && (
          <Link
            href={`/details/${overall.topStudent.slug}`}
            className="block text-left rounded-xl bg-[#181818] border border-[#2c2c2c] hover:border-[#3f3f46] hover:bg-[#1e1e1e] p-4 transition-colors"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#a1a1aa]">
                  Rata-rata Tertinggi (#1)
                </div>
                <div className="text-base font-bold text-[#f4f4f5] mt-1 truncate">
                  {overall.topStudent.nama}
                </div>
                <div className="text-xs text-[#a1a1aa] mt-0.5">
                  {overall.topStudent.istimewaCount} Istimewa &bull; {overall.topStudent.baikCount} Baik
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-2xl font-bold text-[#f4f4f5] tabular-nums">
                  {overall.topStudent.avg.toFixed(2)}
                </div>
                <div className="text-[11px] text-[#a1a1aa]">Rata-rata</div>
              </div>
            </div>
          </Link>
        )}

        {overall.highestSubjectScore && (
          <div className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#a1a1aa]">
                  Nilai Mapel Tertinggi
                </div>
                <div className="text-base font-bold text-[#f4f4f5] mt-1 truncate">
                  {overall.highestSubjectScore.nama}
                </div>
                <div className="text-xs text-[#a1a1aa] mt-0.5 truncate">
                  {overall.highestSubjectScore.mapel}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-2xl font-bold text-[#f4f4f5] tabular-nums">
                  {overall.highestSubjectScore.nilai.toFixed(2)}
                </div>
                <div className="text-[11px] text-[#a1a1aa]">Skor Tunggal</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MOBILE LEADERBOARD (Navbar hidden; matches uploaded reference with rotating sunburst rays & 3D podium) */}
      <section className="md:hidden bg-[#111111] overflow-hidden">
        {/* Top Stage with Rotating Sunburst Light Rays */}
        <div className="relative overflow-hidden bg-[#111111] pt-4 pb-0">
          {/* Rotating Sunburst Rays */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{
              maskImage:
                "radial-gradient(circle at 50% 44%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 48%, transparent 78%)",
              WebkitMaskImage:
                "radial-gradient(circle at 50% 44%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 48%, transparent 78%)",
            }}
          >
            <div
              className="animate-spin-rays absolute left-1/2 top-[44%] w-[720px] h-[720px]"
              style={{
                background:
                  "repeating-conic-gradient(from 0deg, rgba(255,255,255,0.085) 0deg 9deg, transparent 9deg 22.5deg)",
              }}
            />
          </div>

          {/* Mobile Header (< button, Centered Title + Subtitle, Info button) */}
          <div className="relative z-10 flex items-center justify-between px-4">
            <button
              type="button"
              onClick={() => onNavigateTab?.("peserta")}
              aria-label="Lihat daftar peserta"
              className="w-9 h-9 rounded-full bg-[#1e1e22]/90 border border-white/10 flex items-center justify-center text-[#f4f4f5] active:scale-95 transition-transform"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="text-center">
              <h2 className="text-lg font-bold text-white tracking-tight leading-none">
                Leaderboard
              </h2>
              <p className="text-[11px] text-[#a1a1aa] mt-1">
                Setrum Labs &bull; {STUDENTS.length} Peserta
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigateTab?.("info")}
              aria-label="Informasi TKA"
              className="w-9 h-9 rounded-full bg-[#1e1e22]/90 border border-white/10 flex items-center justify-center text-[#f4f4f5] active:scale-95 transition-transform"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>

          {/* Metric Filter Pills */}
          <div className="relative z-10 flex justify-center mt-3.5 px-4">
            <div className="inline-flex items-center gap-1 rounded-full bg-[#181818]/90 border border-[#2c2c2c] p-0.5">
              {(
                [
                  { id: "avg", label: "Rata-rata" },
                  { id: "maxNilai", label: "Tertinggi" },
                  { id: "istimewa", label: "Istimewa" },
                ] as const
              ).map((tab) => {
                const active = metric === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMetric(tab.id)}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                      active
                        ? "bg-[#f4f4f5] text-[#111111]"
                        : "text-[#a1a1aa] hover:text-[#f4f4f5]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D Podium Blocks (Rank 2 Left, Rank 1 Center, Rank 3 Right) */}
          {first && second && third && (
            <div
              key={metric}
              className="relative z-10 grid grid-cols-3 items-end gap-2 px-4 pt-6"
            >
              {/* Rank 2 - Left */}
              <Link
                href={`/details/${second.slug}`}
                className="animate-podium-2 group flex flex-col items-center focus:outline-none"
              >
                <div className="w-13 h-13 rounded-full bg-[#222226] border-2 border-[#71717a] flex items-center justify-center text-xs font-bold text-[#f4f4f5] shadow-md group-active:scale-95 transition-transform">
                  {second.initials}
                </div>
                <div className="text-[11px] font-semibold text-[#f4f4f5] text-center line-clamp-1 mt-1.5 px-1">
                  {second.nama}
                </div>
                <div className="mt-1 mb-2 px-2.5 py-0.5 rounded-full bg-[#26262a] border border-white/10 text-[10px] font-bold text-[#e4e4e7] tabular-nums">
                  {formatScore(second)}
                </div>

                {/* 3D Block 2 */}
                <div className="w-full">
                  <div
                    className="h-3.5 w-full bg-[#2e2e33] border-t border-white/15"
                    style={{ clipPath: "polygon(8% 0%, 92% 0%, 100% 100%, 0% 100%)" }}
                  />
                  <div className="h-24 w-full bg-gradient-to-b from-[#232327] to-[#17171a] border-x border-white/10 flex items-center justify-center">
                    <span className="text-4xl font-extrabold text-[#a1a1aa]/70 tabular-nums select-none">
                      2
                    </span>
                  </div>
                </div>
              </Link>

              {/* Rank 1 - Center */}
              <Link
                href={`/details/${first.slug}`}
                className="animate-podium-1 group relative flex flex-col items-center focus:outline-none"
              >
                <div className="relative z-20 flex flex-col items-center">
                  <Crown className="animate-crown-loop w-5 h-5 text-[#f4f4f5] -mb-0.5 drop-shadow-[0_2px_10px_rgba(255,255,255,0.5)] group-hover:scale-125 group-active:rotate-12 transition-transform" />
                  <div className="relative">
                    {/* Glitch ghost behind #1 circle */}
                    <span
                      aria-hidden="true"
                      className="animate-glitch-shift pointer-events-none absolute inset-0 rounded-full border border-white/60 bg-white/20"
                    />
                    <div className="relative w-16 h-16 rounded-full bg-[#f4f4f5] border-2 border-white flex items-center justify-center text-sm font-extrabold text-[#111111] shadow-[0_0_24px_rgba(255,255,255,0.28)] group-active:scale-95 transition-transform">
                      {first.initials}
                    </div>
                  </div>
                </div>
                <div className="relative z-10 text-xs font-bold text-white text-center line-clamp-1 mt-1.5 px-1">
                  {first.nama}
                </div>
                <div className="relative z-10 mt-1 mb-2 px-3 py-0.5 rounded-full bg-[#f4f4f5] text-[#111111] text-[11px] font-extrabold tabular-nums shadow">
                  {formatScore(first)}
                </div>

                {/* 3D Block 1 with Glitch Background */}
                <div className="w-full relative">
                  <div
                    className="h-4 w-full bg-[#52525b] border-t border-white/30"
                    style={{ clipPath: "polygon(7% 0%, 93% 0%, 100% 100%, 0% 100%)" }}
                  />
                  <div className="relative overflow-hidden h-32 w-full bg-gradient-to-b from-[#3b3b40] via-[#27272b] to-[#19191c] border-x border-white/20 flex items-center justify-center shadow-[0_-6px_28px_rgba(255,255,255,0.08)]">
                    {/* Glitch slice & scanline layers */}
                    <div
                      aria-hidden="true"
                      className="animate-glitch-scan pointer-events-none absolute inset-0 bg-gradient-to-r from-white/15 via-white/5 to-white/20"
                    />
                    <div
                      aria-hidden="true"
                      className="animate-glitch-shift pointer-events-none absolute inset-0 flex items-center justify-center"
                    >
                      <span className="text-5xl font-extrabold text-white/30 tabular-nums select-none translate-x-[2px]">
                        1
                      </span>
                    </div>
                    <span className="relative z-10 text-5xl font-extrabold text-white/95 tabular-nums select-none">
                      1
                    </span>
                  </div>
                </div>
              </Link>

              {/* Rank 3 - Right */}
              <Link
                href={`/details/${third.slug}`}
                className="animate-podium-3 group flex flex-col items-center focus:outline-none"
              >
                <div className="w-13 h-13 rounded-full bg-[#1d1d21] border-2 border-[#52525b] flex items-center justify-center text-xs font-bold text-[#d4d4d8] shadow-md group-active:scale-95 transition-transform">
                  {third.initials}
                </div>
                <div className="text-[11px] font-semibold text-[#f4f4f5] text-center line-clamp-1 mt-1.5 px-1">
                  {third.nama}
                </div>
                <div className="mt-1 mb-2 px-2.5 py-0.5 rounded-full bg-[#222226] border border-white/10 text-[10px] font-bold text-[#d4d4d8] tabular-nums">
                  {formatScore(third)}
                </div>

                {/* 3D Block 3 */}
                <div className="w-full">
                  <div
                    className="h-3.5 w-full bg-[#27272b] border-t border-white/10"
                    style={{ clipPath: "polygon(8% 0%, 92% 0%, 100% 100%, 0% 100%)" }}
                  />
                  <div className="h-20 w-full bg-gradient-to-b from-[#1e1e22] to-[#161618] border-x border-white/10 flex items-center justify-center">
                    <span className="text-4xl font-extrabold text-[#71717a]/80 tabular-nums select-none">
                      3
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          )}
        </div>

        {/* Rank 4+ List */}
        <div className="relative z-20 bg-[#181818] border-t border-[#2c2c2c] rounded-t-2xl px-4 py-2 divide-y divide-[#2c2c2c]">
          {rest.map((s, idx) => {
            const pos = idx + 4;
            return (
              <Link
                key={s.key}
                href={`/details/${s.slug}`}
                style={{ animationDelay: `${Math.min(idx * 25, 350)}ms` }}
                className="animate-list-in w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-[#222222] rounded-lg px-1.5 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-5 text-xs font-bold text-[#a1a1aa] tabular-nums shrink-0 text-center">
                    {pos}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[#111111] border border-[#2c2c2c] flex items-center justify-center text-[11px] font-bold text-[#d4d4d8] shrink-0">
                    {s.initials}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-[#f4f4f5] truncate">{s.nama}</div>
                    <div className="text-[11px] text-[#71717a] truncate">{s.bestMapel}</div>
                  </div>
                </div>
                <div className="text-xs font-semibold text-[#d4d4d8] tabular-nums shrink-0">
                  {formatScore(s)}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* DESKTOP LEADERBOARD */}
      <section className="hidden md:block space-y-4">
        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#181818] border border-[#2c2c2c] px-4 py-3">
          <div>
            <h2 className="text-sm font-bold text-[#f4f4f5]">Peringkat Nilai TKA</h2>
            <p className="text-xs text-[#a1a1aa]">
              {STUDENTS.length} peserta diurutkan otomatis
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            {(
              [
                { id: "avg", label: "Rata-rata" },
                { id: "maxNilai", label: "Nilai Tertinggi" },
                { id: "istimewa", label: "Jumlah Istimewa" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMetric(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  metric === tab.id
                    ? "bg-[#f4f4f5] border-[#f4f4f5] text-[#111111]"
                    : "bg-[#111111] border-[#2c2c2c] text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-[#222222]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop 3-Column Pedestal Podium */}
        {first && second && third && (
          <div className="rounded-xl bg-[#181818] border border-[#2c2c2c] px-6 pt-8 pb-6">
            <div className="grid grid-cols-3 items-end gap-5 max-w-4xl mx-auto">
              {/* Rank 2 - Left */}
              <Link
                href={`/details/${second.slug}`}
                className="group text-center flex flex-col items-center focus:outline-none"
              >
                <div className="w-12 h-12 rounded-lg bg-[#222222] border border-[#3f3f46] flex items-center justify-center text-sm font-bold text-[#f4f4f5] mb-2.5 group-hover:bg-[#2a2a2a] transition-colors">
                  {second.initials}
                </div>
                <div className="text-sm font-semibold text-[#f4f4f5] line-clamp-1 px-2">
                  {second.nama}
                </div>
                <div className="w-full mt-3 rounded-t-xl bg-[#141414] border border-[#2c2c2c] border-b-0 p-4 min-h-[155px] flex flex-col items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#262626] border border-[#3f3f46] text-[#d4d4d8] text-[11px] font-bold tabular-nums">
                    #2
                  </span>
                  <div>
                    <div className="text-2xl font-bold text-[#f4f4f5] tabular-nums">
                      {formatScore(second)}
                    </div>
                    <div className="text-[11px] text-[#a1a1aa] mt-0.5 tabular-nums">
                      Tertinggi {second.maxNilai.toFixed(2)}
                    </div>
                  </div>
                  <div className="text-[11px] text-[#a1a1aa] truncate max-w-full">
                    {second.bestMapel}
                  </div>
                </div>
              </Link>

              {/* Rank 1 - Center */}
              <Link
                href={`/details/${first.slug}`}
                className="group text-center flex flex-col items-center focus:outline-none"
              >
                <Crown className="animate-crown-loop w-5 h-5 text-[#f4f4f5] mb-1 group-hover:scale-125 transition-transform" />
                <div className="w-14 h-14 rounded-lg bg-[#f4f4f5] border border-white flex items-center justify-center text-base font-bold text-[#111111] mb-2.5 group-hover:bg-white transition-colors">
                  {first.initials}
                </div>
                <div className="text-sm font-bold text-white line-clamp-1 px-2">
                  {first.nama}
                </div>
                <div className="relative overflow-hidden w-full mt-3 rounded-t-xl bg-[#1e1e1e] border border-[#52525b] border-b-0 p-5 min-h-[195px] flex flex-col items-center justify-between">
                  <div
                    aria-hidden="true"
                    className="animate-glitch-scan pointer-events-none absolute inset-0 bg-white/10"
                  />
                  <span className="relative z-10 px-3 py-0.5 rounded-md bg-[#f4f4f5] text-[#111111] text-[11px] font-bold tabular-nums">
                    #1 TERTINGGI
                  </span>
                  <div className="relative z-10">
                    <div className="text-3xl font-bold text-white tabular-nums">
                      {formatScore(first)}
                    </div>
                    <div className="text-xs text-[#d4d4d8] mt-0.5 tabular-nums">
                      Tertinggi {first.maxNilai.toFixed(2)}
                    </div>
                  </div>
                  <div className="relative z-10 text-xs text-[#a1a1aa] truncate max-w-full">
                    {first.bestMapel}
                  </div>
                </div>
              </Link>

              {/* Rank 3 - Right */}
              <Link
                href={`/details/${third.slug}`}
                className="group text-center flex flex-col items-center focus:outline-none"
              >
                <div className="w-12 h-12 rounded-lg bg-[#222222] border border-[#3f3f46] flex items-center justify-center text-sm font-bold text-[#d4d4d8] mb-2.5 group-hover:bg-[#2a2a2a] transition-colors">
                  {third.initials}
                </div>
                <div className="text-sm font-semibold text-[#f4f4f5] line-clamp-1 px-2">
                  {third.nama}
                </div>
                <div className="w-full mt-3 rounded-t-xl bg-[#141414] border border-[#2c2c2c] border-b-0 p-4 min-h-[140px] flex flex-col items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#262626] border border-[#2c2c2c] text-[#a1a1aa] text-[11px] font-bold tabular-nums">
                    #3
                  </span>
                  <div>
                    <div className="text-2xl font-bold text-[#f4f4f5] tabular-nums">
                      {formatScore(third)}
                    </div>
                    <div className="text-[11px] text-[#a1a1aa] mt-0.5 tabular-nums">
                      Tertinggi {third.maxNilai.toFixed(2)}
                    </div>
                  </div>
                  <div className="text-[11px] text-[#a1a1aa] truncate max-w-full">
                    {third.bestMapel}
                  </div>
                </div>
              </Link>
            </div>

            <div className="mt-5 pt-4 border-t border-[#2c2c2c] flex justify-center">
              <div className="text-xs text-[#a1a1aa] tabular-nums">
                Rata-rata kelas <strong className="text-[#f4f4f5]">{overall.classAvg.toFixed(2)}</strong>
                <span className="mx-2 text-[#52525b]">&bull;</span>
                Median <strong className="text-[#f4f4f5]">{overall.medianAvg.toFixed(2)}</strong>
              </div>
            </div>
          </div>
        )}

        {/* Full Leaderboard Table */}
        <div className="rounded-xl bg-[#181818] border border-[#2c2c2c] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#2c2c2c]">
            <h3 className="text-sm font-bold text-[#f4f4f5]">Peringkat Lengkap</h3>
            <div className="relative w-64">
              <Search className="w-3.5 h-3.5 text-[#71717a] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama atau NISN..."
                className="w-full rounded-lg bg-[#111111] border border-[#2c2c2c] pl-8 pr-3 py-1.5 text-xs text-[#f4f4f5] placeholder:text-[#71717a] focus:outline-none focus:border-[#52525b]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b border-[#2c2c2c] bg-[#141414] text-[#a1a1aa] text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-4 text-left w-20">Peringkat</th>
                  <th className="py-3 px-4 text-left">Peserta</th>
                  <th className="py-3 px-4 text-left">Mapel Terbaik</th>
                  <th className="py-3 px-4 text-left">Kategori</th>
                  <th className="py-3 px-4 text-right">Tertinggi</th>
                  <th className="py-3 px-4 text-right">Rata-rata</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2c2c2c]">
                {filteredTable.map((s) => {
                  const displayRank = ranked.findIndex((x) => x.key === s.key) + 1;
                  return (
                    <tr
                      key={s.key}
                      onClick={() => router.push(`/details/${s.slug}`)}
                      className="hover:bg-[#222222] cursor-pointer transition-colors"
                    >
                      <td className="py-3 px-4 font-bold tabular-nums text-[#a1a1aa]">
                        #{String(displayRank).padStart(2, "0")}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-[#f4f4f5]">{s.nama}</div>
                        <div className="text-[11px] text-[#a1a1aa] tabular-nums">NISN {s.nisn}</div>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#d4d4d8]">{s.bestMapel}</td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1.5">
                          {s.istimewaCount > 0 && (
                            <CategoryBadge kategori="Istimewa" label={`${s.istimewaCount} Istimewa`} />
                          )}
                          {s.baikCount > 0 && (
                            <CategoryBadge kategori="Baik" label={`${s.baikCount} Baik`} />
                          )}
                          {s.kurangCount > 0 && (
                            <CategoryBadge kategori="Kurang" label={`${s.kurangCount} Kurang`} />
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right text-[#d4d4d8] tabular-nums font-medium">
                        {s.maxNilai.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-[#f4f4f5] tabular-nums">
                        {s.avg.toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
