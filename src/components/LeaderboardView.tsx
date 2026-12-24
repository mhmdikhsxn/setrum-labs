"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Unbounded } from "next/font/google";
import { ChevronLeft, Crown, Info, Search } from "lucide-react";
import { STUDENTS, getOverallStats, type Student } from "@/lib/tka";
import { CategoryBadge } from "./CategoryBadge";
import { PodiumRibbon } from "./PodiumRibbon";
import { StageBackdrop } from "./StageBackdrop";

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["600", "700"],
});

type RankMetric = "avg" | "maxNilai" | "istimewa";

interface LeaderboardViewProps {
  onNavigateTab?: (tab: "stats" | "info" | "peserta" | "home") => void;
}

const PODIUM_STYLES = `
  @keyframes podiumShimmerSmooth {
    0% {
      transform: translate3d(-180%, 0, 0) skewX(-18deg);
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    42% {
      transform: translate3d(280%, 0, 0) skewX(-18deg);
      opacity: 1;
    }
    52%,
    100% {
      transform: translate3d(280%, 0, 0) skewX(-18deg);
      opacity: 0;
    }
  }

  .shimmer-sweep-smooth {
    position: absolute;
    top: -20%;
    bottom: -20%;
    left: 0;
    width: 65%;
    background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.05) 30%,
      rgba(255, 255, 255, 0.22) 50%,
      rgba(255, 255, 255, 0.05) 70%,
      rgba(255, 255, 255, 0) 100%
    );
    filter: blur(6px);
    pointer-events: none;
    will-change: transform, opacity;
    animation: podiumShimmerSmooth 4.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }

  @keyframes aviationBlinkLeft {
    0%,
    100% {
      opacity: 0.14;
    }
    3% {
      opacity: 0.95;
    }
    6% {
      opacity: 0.2;
    }
    10% {
      opacity: 0.88;
    }
    15%,
    48% {
      opacity: 0.16;
    }
    52%,
    90% {
      opacity: 0.14;
    }
  }

  @keyframes aviationBlinkRight {
    0%,
    45% {
      opacity: 0.14;
    }
    49% {
      opacity: 0.95;
    }
    52% {
      opacity: 0.2;
    }
    56% {
      opacity: 0.88;
    }
    61%,
    100% {
      opacity: 0.16;
    }
  }

  .aviation-orange-beacon {
    background:
      radial-gradient(
        circle at 12% 48%,
        rgba(234, 88, 12, 0.38) 0%,
        rgba(251, 146, 60, 0.16) 34%,
        transparent 68%
      ),
      radial-gradient(
        circle at 24% 62%,
        rgba(234, 88, 12, 0.18) 0%,
        transparent 52%
      );
    mix-blend-mode: screen;
    pointer-events: none;
    will-change: opacity;
    animation: aviationBlinkLeft 3.2s ease-in-out infinite;
  }

  .aviation-orange-beacon-right {
    background:
      radial-gradient(
        circle at 88% 48%,
        rgba(234, 88, 12, 0.38) 0%,
        rgba(251, 146, 60, 0.16) 34%,
        transparent 68%
      ),
      radial-gradient(
        circle at 76% 62%,
        rgba(234, 88, 12, 0.18) 0%,
        transparent 52%
      );
    mix-blend-mode: screen;
    pointer-events: none;
    will-change: opacity;
    animation: aviationBlinkRight 3.2s ease-in-out infinite;
  }

  @keyframes slowRowReveal {
    0% {
      opacity: 0;
      transform: translate3d(0, 14px, 0);
      filter: blur(3px);
    }
    100% {
      opacity: 1;
      transform: translate3d(0, 0, 0);
      filter: blur(0);
    }
  }

  .animate-list-slow {
    opacity: 0;
    will-change: transform, opacity, filter;
    animation: slowRowReveal 620ms cubic-bezier(0.22, 1, 0.36, 1) var(--row-delay, 0ms) both;
  }

  @keyframes podiumStageEnter {
    0% {
      opacity: 0;
      transform: translate3d(0, 18px, 0) scale(0.985);
    }
    100% {
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
    }
  }

  .animate-podium-stage {
    animation: podiumStageEnter 680ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @media (prefers-reduced-motion: reduce) {
    .shimmer-sweep-smooth {
      animation: none;
      opacity: 0;
    }
    .aviation-orange-beacon,
    .aviation-orange-beacon-right {
      animation: none;
      opacity: 0.25;
    }
    .animate-list-slow,
    .animate-podium-stage {
      opacity: 1;
      transform: none;
      filter: none;
      animation: none;
    }
  }
`;

export function LeaderboardView({ onNavigateTab }: LeaderboardViewProps) {
  const router = useRouter();
  const [metric, setMetric] = useState<RankMetric>("avg");
  const [search, setSearch] = useState("");
  const [scrollY, setScrollY] = useState(0);
  const overall = useMemo(() => getOverallStats(STUDENTS), []);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (window.innerWidth >= 768) return;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setScrollY(window.scrollY || 0);
        rafId = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollProgress = Math.min(Math.max(scrollY / 220, 0), 1);
  const rank1ParallaxY = -scrollProgress * 18;
  const rank1Scale = 1 + scrollProgress * 0.04;
  const sideParallaxY = scrollProgress * 12;
  const sideOpacity = 1 - scrollProgress * 0.45;
  const sideBlur = scrollProgress * 2.5;
  const raysParallaxY = scrollProgress * 14;
  const raysOpacity = 1 - scrollProgress * 0.5;

  const ranked = useMemo(() => {
    const base =
      metric === "istimewa"
        ? STUDENTS.filter((s) => s.istimewaCount > 0)
        : [...STUDENTS];
    const copy = [...base];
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

  const renderMobileStylePodium = (mode: "mobile" | "desktop" = "mobile") => {
    if (!first || !second || !third) return null;

    const isDesktop = mode === "desktop";

    return (
      <div
        key={`podium-${metric}`}
        className={`animate-podium-stage relative z-10 grid grid-cols-3 items-end ${
          isDesktop ? "gap-3 px-4 pt-4 pb-2" : "gap-2 px-4 pt-6"
        }`}
      >
        {/* Rank 2 - Left */}
        <div
          className="will-change-transform"
          style={
            isDesktop
              ? undefined
              : {
                  transform: `translate3d(0, ${sideParallaxY}px, 0)`,
                  opacity: sideOpacity,
                  filter: `blur(${sideBlur}px)`,
                }
          }
        >
          <Link
            href={`/details/${second.slug}`}
            className="animate-podium-2 group relative flex flex-col items-center focus:outline-none"
          >
            <PodiumRibbon variant="silver" className="-top-1" />
            <div className="w-13 h-13 rounded-full bg-[#232428] border-2 border-[#52525b] flex items-center justify-center text-xs font-bold text-[#f4f4f5] shadow-md group-hover:scale-105 group-active:scale-95 transition-transform mt-4">
              {second.initials}
            </div>
            <div className="text-[11px] font-semibold text-[#f5f7fa] text-center line-clamp-1 mt-1.5 px-1">
              {second.shortName}
            </div>
            <div className="mt-1 mb-2 px-2.5 py-0.5 rounded-full bg-[#222327] border border-white/10 text-[10px] font-bold text-[#e4e4e7] tabular-nums">
              {formatScore(second)}
            </div>

            <div className="w-full">
              <div
                className="h-3.5 w-full bg-[#2d2e33] border-t border-white/15"
                style={{ clipPath: "polygon(8% 0%, 92% 0%, 100% 100%, 0% 100%)" }}
              />
              <div
                className={`${
                  isDesktop ? "h-32" : "h-24"
                } w-full bg-gradient-to-b from-[#212226] to-[#111215] border-x border-white/10 flex items-center justify-center transition-all`}
              >
                <span className="text-4xl font-extrabold text-[#52525b]/80 tabular-nums select-none">
                  2
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* Rank 1 - Center */}
        <div
          className="will-change-transform origin-bottom"
          style={
            isDesktop
              ? undefined
              : {
                  transform: `translate3d(0, ${rank1ParallaxY}px, 0) scale(${rank1Scale})`,
                  opacity: Math.min(1, 1 - scrollProgress * 0.25),
                }
          }
        >
          <Link
            href={`/details/${first.slug}`}
            className="animate-podium-1 group relative flex flex-col items-center focus:outline-none"
          >
            <PodiumRibbon variant="gold" className="-top-2" />
            <div className="relative z-20 flex flex-col items-center mt-2">
              <Crown className="animate-crown-loop w-5 h-5 text-[#fbbf24] -mb-0.5 drop-shadow-[0_2px_10px_rgba(251,191,36,0.6)] group-hover:scale-125 group-active:rotate-12 transition-transform" />
              <div className="relative">
                <div className="relative w-16 h-16 rounded-full bg-[#f5f7fa] border-2 border-white flex items-center justify-center text-sm font-extrabold text-[#07080b] shadow-[0_0_28px_rgba(255,255,255,0.28)] group-hover:scale-105 group-active:scale-95 transition-transform">
                  {first.initials}
                </div>
              </div>
            </div>
            <div className="relative z-10 text-xs font-bold text-white text-center line-clamp-1 mt-1.5 px-1">
              {first.shortName}
            </div>
            <div className="relative z-10 mt-1 mb-2 px-3 py-0.5 rounded-full bg-[#f5f7fa] text-[#07080b] text-[11px] font-extrabold tabular-nums shadow">
              {formatScore(first)}
            </div>

            <div className="w-full relative">
              <div
                className="h-4 w-full bg-[#47484f] border-t border-white/30"
                style={{ clipPath: "polygon(7% 0%, 93% 0%, 100% 100%, 0% 100%)" }}
              />
              <div
                className={`relative overflow-hidden ${
                  isDesktop ? "h-44" : "h-32"
                } w-full bg-gradient-to-b from-[#323338] via-[#232428] to-[#15161a] border-x border-white/20 flex items-center justify-center shadow-[0_-6px_28px_rgba(255,255,255,0.08)] transition-all`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
                />
                <div aria-hidden="true" className="shimmer-sweep-smooth" />
                <span className="relative z-10 text-5xl font-extrabold text-white/95 tabular-nums select-none">
                  1
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* Rank 3 - Right */}
        <div
          className="will-change-transform"
          style={
            isDesktop
              ? undefined
              : {
                  transform: `translate3d(0, ${sideParallaxY}px, 0)`,
                  opacity: sideOpacity,
                  filter: `blur(${sideBlur}px)`,
                }
          }
        >
          <Link
            href={`/details/${third.slug}`}
            className="animate-podium-3 group relative flex flex-col items-center focus:outline-none"
          >
            <PodiumRibbon variant="bronze" className="-top-1" />
            <div className="w-13 h-13 rounded-full bg-[#1d1d21] border-2 border-[#52525b] flex items-center justify-center text-xs font-bold text-[#d4d4d8] shadow-md group-hover:scale-105 group-active:scale-95 transition-transform mt-4">
              {third.initials}
            </div>
            <div className="text-[11px] font-semibold text-[#f5f7fa] text-center line-clamp-1 mt-1.5 px-1">
              {third.shortName}
            </div>
            <div className="mt-1 mb-2 px-2.5 py-0.5 rounded-full bg-[#222226] border border-white/10 text-[10px] font-bold text-[#d4d4d8] tabular-nums">
              {formatScore(third)}
            </div>

            <div className="w-full">
              <div
                className="h-3.5 w-full bg-[#27272b] border-t border-white/10"
                style={{ clipPath: "polygon(8% 0%, 92% 0%, 100% 100%, 0% 100%)" }}
              />
              <div
                className={`${
                  isDesktop ? "h-28" : "h-20"
                } w-full bg-gradient-to-b from-[#1e1e22] to-[#161618] border-x border-white/10 flex items-center justify-center transition-all`}
              >
                <span className="text-4xl font-extrabold text-[#71717a]/80 tabular-nums select-none">
                  3
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <style>{PODIUM_STYLES}</style>

      {/* MOBILE LEADERBOARD (Sticky Podium Parallax + List scrolls over) */}
      <section className="md:hidden bg-[#07080b] overflow-x-clip min-h-[calc(100dvh-6rem)] flex flex-col">
        {/* Sticky Top Stage with Rotating Sunburst Light Rays & Aviation Beacon */}
        <div className="sticky top-0 z-10 overflow-hidden bg-[#07080b] pt-4 pb-0 shrink-0">
          <StageBackdrop />

          {/* Aviation Orange Beacon (zigzag kiri-kanan) */}
          <div aria-hidden="true" className="aviation-orange-beacon absolute inset-0 z-[1]" />
          <div aria-hidden="true" className="aviation-orange-beacon-right absolute inset-0 z-[1]" />

          {/* Rotating Sunburst Rays (scroll-reactive wrapper) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] overflow-hidden will-change-transform"
            style={{
              transform: `translate3d(0, ${raysParallaxY}px, 0)`,
              opacity: raysOpacity,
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
              onClick={() => onNavigateTab?.("home")}
              aria-label="Kembali ke beranda"
              className="w-9 h-9 rounded-full bg-[#151922]/90 border border-white/10 flex items-center justify-center text-[#f5f7fa] active:scale-95 transition-transform"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="text-center">
              <h2
                className={`${unbounded.className} text-lg font-bold text-white tracking-tight leading-none`}
              >
                Leaderboard TKA
              </h2>
              <p className="text-[11px] text-[#9aa3b2] mt-1">
                XII TM A &bull; {ranked.length} Peserta
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigateTab?.("info")}
              aria-label="Informasi TKA"
              className="w-9 h-9 rounded-full bg-[#151922]/90 border border-white/10 flex items-center justify-center text-[#f5f7fa] active:scale-95 transition-transform"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>

          {/* Metric Filter Pills */}
          <div className="relative z-10 flex justify-center mt-3.5 px-4">
            <div className="inline-flex items-center gap-1 rounded-full bg-[#1b1b1b]/90 border border-white/10 p-0.5">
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
                        ? "bg-[#f5f7fa] text-[#07080b]"
                        : "text-[#9aa3b2] hover:text-[#f5f7fa]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {renderMobileStylePodium("mobile")}
        </div>

        {/* Rank 4+ List (background abu #1b1b1b tetap penuh sampai bawah, tidak terpotong) */}
        <div
          key={`mobile-list-${metric}`}
          className="relative z-20 flex-1 min-h-[52vh] bg-[#1b1b1b] border-t border-white/10 rounded-t-2xl px-4 pt-2 pb-28 divide-y divide-white/5 shadow-[0_-12px_32px_rgba(0,0,0,0.65)]"
        >
          {rest.map((s, idx) => {
            const pos = idx + 4;
            return (
              <Link
                key={s.key}
                href={`/details/${s.slug}`}
                style={{ "--row-delay": `${180 + idx * 85}ms` } as React.CSSProperties}
                className="animate-list-slow w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-[#151922] rounded-lg px-1.5 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-5 text-xs font-bold text-[#9aa3b2] tabular-nums shrink-0 text-center">
                    {pos}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-[#f5f7fa] truncate">{s.nama}</div>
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

      {/* DESKTOP LEADERBOARD (List di kiri, Podium stage ala mobile sticky di kanan) */}
      <section className="hidden md:block space-y-4">
      {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-none py-3 shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-[#f5f7fa] tracking-tight">
              Peringkat Nilai TKA
            </h2>
            <p className="text-xs text-[#9aa3b2] tabular-nums">
              {ranked.length} peserta diurutkan otomatis
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Urutan peringkat"
            className="inline-flex items-center gap-1 rounded-full bg-[#07080b] border border-white/[0.08] p-1"
          >
            {(
              [
                { id: "avg", label: "Rata-rata" },
                { id: "maxNilai", label: "Nilai Tertinggi" },
                { id: "istimewa", label: "Jumlah Istimewa" },
              ] as const
            ).map((tab) => {
              const active = metric === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMetric(tab.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#f5f7fa] text-[#07080b] shadow-sm"
                      : "text-[#9aa3b2] hover:text-[#f5f7fa] hover:bg-white/[0.05]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Grid: Left List, Right Sticky Mobile-Style Podium Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left: Full Leaderboard Table */}
          <div className="lg:col-span-7 rounded-2xl bg-[#101114] border border-white/10 overflow-hidden shadow-[0_14px_36px_rgba(0,0,0,0.45)]">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 border-b border-white/10 bg-[#0d0e11]">
              <div className="flex items-center gap-2.5">
                <h3 className="text-sm font-bold text-[#f5f7fa] tracking-tight">
                  Peringkat Lengkap
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-medium text-[#9aa3b2] tabular-nums">
                  {filteredTable.length}
                </span>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-[#71717a] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari nama atau NISN..."
                  className="w-full rounded-lg bg-[#07080b] border border-white/10 pl-8 pr-3 py-1.5 text-xs text-[#f5f7fa] placeholder:text-[#71717a] focus:outline-none focus:border-white/25 transition-colors"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-[13px] border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-[#090a0d] text-[#8e96a4] text-[11px]  font-normal tracking-wide">
                    <th className="py-2.5 px-4 text-left w-20">#</th>
                    <th className="py-2.5 px-4 text-left">Peserta & Mapel Terbaik</th>
                    <th className="py-2.5 px-4 text-left">Kategori</th>
                    <th className="py-2.5 px-4 text-right">Tertinggi</th>
                    <th className="py-2.5 px-4 text-right">AVG</th>
                  </tr>
                </thead>
                <tbody
                  key={`desktop-list-${metric}`}
                  className="divide-y divide-white/[0.06] bg-[#101114]"
                >
                  {filteredTable.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-10 px-4 text-center text-xs text-[#9aa3b2]"
                      >
                        Tidak ada peserta yang cocok dengan pencarian &ldquo;{search}&rdquo;.
                      </td>
                    </tr>
                  ) : (
                    filteredTable.map((s, idx) => {
                      const displayRank = ranked.findIndex((x) => x.key === s.key) + 1;

                      return (
                        <tr
                          key={s.key}
                          onClick={() => router.push(`/details/${s.slug}`)}
                          style={
                            {
                              "--row-delay": `${Math.min(idx * 65, 1400)}ms`,
                            } as React.CSSProperties
                          }
                          className="animate-list-slow group hover:bg-[#17191f] cursor-pointer transition-colors"
                        >
                          <td className="py-3 px-4 font-bold tabular-nums whitespace-nowrap">
                            <span
                              className={`inline-flex items-center justify-center px-2 py-0.5 rounded-md text-xs ${
                                displayRank === 1
                                  ? "bg-[#fbbf24]/15 text-[#fbbf24] border border-[#fbbf24]/30"
                                  : displayRank === 2
                                    ? "bg-[#e4e4e7]/10 text-[#e4e4e7] border border-white/15"
                                    : displayRank === 3
                                      ? "bg-[#d97706]/15 text-[#fb923c] border border-[#fb923c]/25"
                                      : "text-[#9aa3b2]"
                              }`}
                            >
                              #{String(displayRank).padStart(2, "0")}
                            </span>
                          </td>
                          <td className="py-3 px-4 min-w-[180px]">
                            <div className="font-semibold text-[#f5f7fa] group-hover:text-white transition-colors">
                              {s.nama}
                            </div>
                            <div className="text-[11px] text-[#8e96a4] truncate mt-0.5">
                              {s.bestMapel}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex flex-wrap gap-1.5">
                              {s.istimewaCount > 0 && (
                                <CategoryBadge
                                  kategori="Istimewa"
                                  label={`${s.istimewaCount} Istimewa`}
                                />
                              )}
                              {s.baikCount > 0 && (
                                <CategoryBadge kategori="Baik" label={`${s.baikCount} Baik`} />
                              )}
                              {s.kurangCount > 0 && (
                                <CategoryBadge
                                  kategori="Kurang"
                                  label={`${s.kurangCount} Kurang`}
                                />
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right text-[#d4d4d8] tabular-nums font-medium whitespace-nowrap">
                            {s.maxNilai.toFixed(2)}
                          </td>
                          <td className="py-3 px-4 text-right font-bold text-[#f5f7fa] tabular-nums whitespace-nowrap">
                            {s.avg.toFixed(2)}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: Sticky Mobile-Style Stage & 3D Podium */}
          {first && second && third && (
            <div className="lg:col-span-5 lg:sticky lg:top-[72px] lg:min-h-[calc(100dvh-5.5rem)] lg:max-h-[calc(100dvh-5.5rem)] self-start flex flex-col relative overflow-hidden rounded-2xl bg-[#07080b] border border-white/10 pt-5 pb-0 shadow-[0_18px_48px_rgba(0,0,0,0.55)]">
              <StageBackdrop />

              {/* Aviation Orange Beacon (zigzag kiri-kanan) */}
              <div aria-hidden="true" className="aviation-orange-beacon absolute inset-0 z-[1]" />
              <div aria-hidden="true" className="aviation-orange-beacon-right absolute inset-0 z-[1]" />

              {/* Rotating Sunburst Rays */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
                style={{
                  maskImage:
                    "radial-gradient(circle at 50% 48%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 48%, transparent 78%)",
                  WebkitMaskImage:
                    "radial-gradient(circle at 50% 48%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 48%, transparent 78%)",
                }}
              >
                <div
                  className="animate-spin-rays absolute left-1/2 top-[48%] w-[720px] h-[720px]"
                  style={{
                    background:
                      "repeating-conic-gradient(from 0deg, rgba(255,255,255,0.085) 0deg 9deg, transparent 9deg 22.5deg)",
                  }}
                />
              </div>

              <div className="relative z-10 text-center px-4 shrink-0">
               
                <h3
                  className={`${unbounded.className} mt-1 text-2xl font-bold text-white tracking-tight`}
                >
                  Leaderboard TKA
                </h3>
                <p className="text-[14px] text-[#9aa3b2] mt-0.5">
                  XII TM A &bull; {ranked.length} Peserta
                </p>
              </div>

              <div className="relative z-10 flex-1 flex items-center justify-center w-full">
                <div className="w-full">{renderMobileStylePodium("desktop")}</div>
              </div>

              <div className="relative z-20 shrink-0 mt-4 bg-[#0d0e11]/95 px-4 py-3 text-center">
                {/* Concave curve keluar ke atas (kiri) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="pointer-events-none absolute -top-6 left-0 w-6 h-6 text-[#0d0e11]/95"
                >
                  <path
                    d="M0 24 L0 0 Q0 24 24 24 Z"
                    fill="currentColor"
                  />
                </svg>

                {/* Concave curve keluar ke atas (kanan) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="pointer-events-none absolute -top-6 right-0 w-6 h-6 text-[#0d0e11]/95 -scale-x-100"
                >
                  <path
                    d="M0 24 L0 0 Q0 24 24 24 Z"
                    fill="currentColor"
                  />
                </svg>

                <div className="text-xs text-[#9aa3b2] tabular-nums">
                  Rata-rata kelas <strong className="text-[#f5f7fa]">{overall.classAvg.toFixed(2)}</strong>
                  <span className="mx-2 text-[#52525b]">&bull;</span>
                  Median <strong className="text-[#f5f7fa]">{overall.medianAvg.toFixed(2)}</strong>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}