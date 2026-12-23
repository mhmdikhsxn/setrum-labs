"use client";

import { useState } from "react";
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

  return (
    <div className="min-h-screen flex flex-col bg-[#111111] pb-24 md:pb-8">
      {/* Top Navbar (hidden on mobile when Leaderboard tab is active) */}
      <header
        className={`sticky top-0 z-30 border-b border-[#2c2c2c] bg-[#111111]/95 backdrop-blur-md ${
          activeTab === "leaderboard" ? "hidden md:block" : "block"
        }`}
      >
        <div className="max-w-[1340px] mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-2.5">
            <h1 className="text-base font-bold text-[#f4f4f5] tracking-tight">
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
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    isActive
                      ? "bg-[#262626] text-[#f4f4f5] border-[#3f3f46]"
                      : "bg-transparent text-[#a1a1aa] border-transparent hover:text-[#f4f4f5] hover:bg-[#181818]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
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
        {activeTab === "home" && (
          <HomeView onNavigateTab={(t) => setActiveTab(t)} />
        )}
        {activeTab === "leaderboard" && (
          <LeaderboardView onNavigateTab={(t) => setActiveTab(t)} />
        )}
        {activeTab === "stats" && <StatsView />}
        {activeTab === "peserta" && <PesertaView />}
        {activeTab === "info" && <InfoView />}
      </main>

      {/* Mobile Floating Capsule Bottom Tab Bar */}
      <nav
        className="md:hidden fixed bottom-4 inset-x-3 z-30 mx-auto max-w-md rounded-full border border-[#2c2c2c] bg-[#181818]/90 backdrop-blur-xl p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
        aria-label="Navigasi utama"
      >
        <div className="grid grid-cols-5 gap-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center py-2 rounded-full text-[10px] font-semibold transition-all ${
                  isActive
                    ? "text-[#111111] bg-[#f4f4f5] shadow-sm"
                    : "text-[#a1a1aa] hover:text-[#f4f4f5]"
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span>{tab.mobileLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
