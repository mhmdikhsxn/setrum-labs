"use client";

import { useEffect, useState } from "react";
import { BarChart3, Home, Info, Trophy, Users } from "lucide-react";
import { Unbounded } from "next/font/google";
import { HomeView } from "@/components/HomeView";
import { LeaderboardView } from "@/components/LeaderboardView";
import { StatsView } from "@/components/StatsView";
import { PesertaView } from "@/components/PesertaView";
import { InfoView } from "@/components/InfoView";

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["600", "700"],
});

type AppTab = "home" | "leaderboard" | "stats" | "peserta" | "info";

const TABS: { id: AppTab; label: string; mobileLabel: string; icon: typeof Trophy }[] = [
  { id: "home", label: "Home", mobileLabel: "Home", icon: Home },
  { id: "leaderboard", label: "Leaderboard", mobileLabel: "Rank", icon: Trophy },
  { id: "stats", label: "Statistik", mobileLabel: "Stats", icon: BarChart3 },
  { id: "peserta", label: "Peserta", mobileLabel: "Users", icon: Users },
  { id: "info", label: "Info", mobileLabel: "Information", icon: Info },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<AppTab>("home");
  const [prevIndex, setPrevIndex] = useState(0);
  const [isMoving, setIsMoving] = useState(false);

  const activeIndex = Math.max(
    0,
    TABS.findIndex((t) => t.id === activeTab)
  );
  const movingRight = activeIndex >= prevIndex;

  const handleTabChange = (nextTab: AppTab) => {
    if (nextTab === activeTab) return;
    setPrevIndex(activeIndex);
    setActiveTab(nextTab);
    setIsMoving(true);
  };

  useEffect(() => {
    if (!isMoving) return;
    const t = setTimeout(() => setIsMoving(false), 420);
    return () => clearTimeout(t);
  }, [isMoving]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [activeTab]);

  return (
    <div className="min-h-screen flex flex-col bg-[#07080b] pb-24 md:pb-8">
      {/* Top Navbar (centered on mobile, hidden on mobile when Leaderboard tab is active) */}
      <header
        className={`sticky top-0 z-30 border-b border-white/10 bg-[#07080b]/95 backdrop-blur-md ${
          activeTab === "leaderboard" ? "hidden md:block" : "block"
        }`}
      >
        <div className="max-w-[1180px] mx-auto px-4 h-14 flex items-center justify-center md:justify-between gap-4">
          <div className="flex items-center">
            <h1
              className={`${unbounded.className} text-base font-bold text-[#f5f7fa] tracking-tight`}
            >
              Setrum Labs
            </h1>
          </div>

          {/* Desktop Navigation (Home leftmost) */}
          <nav className="hidden md:flex items-center gap-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    isActive
                      ? "bg-[#151922] text-[#f5f7fa] border-white/15"
                      : "bg-transparent text-[#9aa3b2] border-transparent hover:text-[#f5f7fa] hover:bg-[#1b1b1b]"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "animate-icon-pop" : ""}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop CTA pill (konten.com-style) */}
          <a
            href="https://instagram.com/mhmdikhsxn"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center px-4 py-1.5 rounded-full border border-white/25 bg-white/5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#f5f7fa] hover:bg-[#f5f7fa] hover:text-[#07080b] hover:border-[#f5f7fa] transition-colors"
          >
            @mhmdikhsxn
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`flex-1 max-w-[1180px] w-full mx-auto ${
          activeTab === "leaderboard" ? "px-0 py-0 md:px-4 md:py-4" : "px-4 py-4"
        }`}
      >
        <div key={activeTab} className="animate-tab-enter">
          {activeTab === "home" && (
            <HomeView onNavigateTab={(t) => handleTabChange(t)} />
          )}
          {activeTab === "leaderboard" && (
            <LeaderboardView onNavigateTab={(t) => handleTabChange(t)} />
          )}
          {activeTab === "stats" && <StatsView />}
          {activeTab === "peserta" && <PesertaView />}
          {activeTab === "info" && <InfoView />}
        </div>
      </main>

      {/* Desktop Footer (konten.com-style credit) */}
      <footer className="hidden md:block border-t border-white/5">
        <div className="max-w-[1180px] mx-auto px-4 py-6 flex items-center justify-between gap-3 text-xs text-[#9aa3b2]">
          <span>Setrum Labs &bull; Rekap Nilai TKA XII TM A</span>
          <a
            href="https://instagram.com/mhmdikhsxn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-[#1b1b1b] text-[#f5f7fa] font-semibold hover:border-white/30 hover:bg-[#151922] transition-colors"
          >
            <span>Created by @mhmdikhsxn</span>
            <span aria-hidden="true">&nearr;</span>
          </a>
        </div>
      </footer>

      {/* Mobile Floating Capsule Bottom Tab Bar with Sliding Indicator */}
      <nav
        className="md:hidden fixed bottom-4 inset-x-3 z-30 mx-auto max-w-md rounded-full border border-white/10 bg-[#1b1b1b]/90 backdrop-blur-xl p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
        aria-label="Navigasi utama"
      >
        <div className="relative grid grid-cols-5">
          {/* Magnetic / Gooey Sliding Active Capsule */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 rounded-full bg-[#f2f2f2] shadow-sm ${
              isMoving ? "scale-y-[0.88]" : "scale-y-100"
            }`}
            style={{
              left: `${activeIndex * 20}%`,
              right: `${(TABS.length - 1 - activeIndex) * 20}%`,
              transition: movingRight
                ? "right 280ms cubic-bezier(0.22, 1, 0.36, 1), left 460ms cubic-bezier(0.34, 1.35, 0.64, 1) 75ms, transform 240ms ease"
                : "left 280ms cubic-bezier(0.22, 1, 0.36, 1), right 460ms cubic-bezier(0.34, 1.35, 0.64, 1) 75ms, transform 240ms ease",
            }}
          />

          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`relative z-10 flex flex-col items-center justify-center py-2 rounded-full text-[10px] font-semibold transition-colors duration-200 ${
                  isActive ? "text-[#1b1b1b]" : "text-[#9aa3b2] hover:text-[#f5f7fa]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 mb-0.5 transition-transform duration-200 ${
                    isActive ? "animate-icon-pop" : ""
                  }`}
                />
                <span>{tab.mobileLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}