"use client";

import { useEffect, useState } from "react";
import { BarChart3, Home, Info, Trophy, Users } from "lucide-react";
import { STUDENTS } from "@/lib/tka";
import { HomeView } from "@/components/HomeView";
import { LeaderboardView } from "@/components/LeaderboardView";
import { StatsView } from "@/components/StatsView";
import { PesertaView } from "@/components/PesertaView";
import { InfoView } from "@/components/InfoView";

type AppTab = "home" | "leaderboard" | "stats" | "peserta" | "info";

const TABS: { id: AppTab; label: string; mobileLabel: string; icon: typeof Trophy }[] = [
  { id: "home", label: "Home", mobileLabel: "Home", icon: Home },
  { id: "leaderboard", label: "Leaderboard", mobileLabel: "Rank", icon: Trophy },
  { id: "stats", label: "Statistik", mobileLabel: "Stats", icon: BarChart3 },
  { id: "peserta", label: "Peserta", mobileLabel: "Peserta", icon: Users },
  { id: "info", label: "Info", mobileLabel: "Info", icon: Info },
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
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [activeTab]);

  return (
    <div className="min-h-screen flex flex-col bg-[#111111] pb-24 md:pb-8">
      {/* Top Navbar (centered on mobile, hidden on mobile when Leaderboard tab is active) */}
      <header
        className={`sticky top-0 z-30 border-b border-[#2c2c2c] bg-[#111111]/95 backdrop-blur-md ${
          activeTab === "leaderboard" ? "hidden md:block" : "block"
        }`}
      >
        <div className="max-w-[1340px] mx-auto px-4 h-14 flex items-center justify-center md:justify-between gap-4">
          <div className="flex items-baseline gap-2.5">
            <h1 className="text-base font-bold text-[#f4f4f5] tracking-tight">
              Setrum Labs
            </h1>
            <span className="text-xs text-[#a1a1aa] tabular-nums">{STUDENTS.length} murid</span>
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
                      ? "bg-[#262626] text-[#f4f4f5] border-[#3f3f46]"
                      : "bg-transparent text-[#a1a1aa] border-transparent hover:text-[#f4f4f5] hover:bg-[#181818]"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "animate-icon-pop" : ""}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`flex-1 max-w-[1340px] w-full mx-auto ${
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

      {/* Mobile Floating Capsule Bottom Tab Bar with Sliding Indicator */}
      <nav
        className="md:hidden fixed bottom-4 inset-x-3 z-30 mx-auto max-w-md rounded-full border border-[#2c2c2c] bg-[#181818]/90 backdrop-blur-xl p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
        aria-label="Navigasi utama"
      >
        <div className="relative grid grid-cols-5">
          {/* Magnetic / Gooey Sliding Active Capsule */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 rounded-full bg-[#f4f4f5] shadow-sm ${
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
                  isActive ? "text-[#111111]" : "text-[#a1a1aa] hover:text-[#f4f4f5]"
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
