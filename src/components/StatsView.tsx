"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  STUDENTS,
  getIstimewaAchievers,
  getOverallStats,
  getSubjectStats,
  type CategoryKey,
} from "@/lib/tka";
import { CategoryBadge } from "./CategoryBadge";

const CATEGORY_META: { key: CategoryKey; label: string; color: string; stroke: string }[] = [
  { key: "istimewa", label: "Istimewa", color: "bg-[#f4f4f5]", stroke: "#f4f4f5" },
  { key: "baik", label: "Baik", color: "bg-[#4ade80]", stroke: "#4ade80" },
  { key: "memadai", label: "Memadai", color: "bg-[#facc15]", stroke: "#facc15" },
  { key: "kurang", label: "Kurang", color: "bg-[#f87171]", stroke: "#f87171" },
];

export function StatsView() {
  const [chartMode, setChartMode] = useState<"stacked" | "count" | "avg">("stacked");
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedCat, setSelectedCat] = useState<CategoryKey | null>(null);
  const [selectedBucket, setSelectedBucket] = useState<string | null>(null);

  const overall = useMemo(() => getOverallStats(STUDENTS), []);
  const subjectStats = useMemo(() => getSubjectStats(STUDENTS), []);
  const istimewaList = useMemo(() => getIstimewaAchievers(STUDENTS), []);

  const activeSubjectObj = useMemo(() => {
    const target = selectedSubject ?? subjectStats[0]?.mapel;
    return subjectStats.find((s) => s.mapel === target) ?? subjectStats[0];
  }, [subjectStats, selectedSubject]);

  const sortedSubjectsForChart = useMemo(() => {
    const copy = [...subjectStats];
    if (chartMode === "avg") {
      copy.sort((a, b) => b.avg - a.avg || b.count - a.count);
    } else {
      copy.sort((a, b) => b.count - a.count || b.avg - a.avg);
    }
    return copy;
  }, [subjectStats, chartMode]);

  const bucketStudents = useMemo(() => {
    if (!selectedBucket) return [];
    const b = overall.buckets.find((x) => x.label === selectedBucket);
    if (!b) return [];
    return STUDENTS.filter((s) => s.avg >= b.min && s.avg < b.max);
  }, [selectedBucket, overall.buckets]);

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const totalEntries = overall.totalSubjectEntries || 1;
  let cumulativeOffset = 0;

  const donutSegments = CATEGORY_META.map((cat) => {
    const value = overall.categories[cat.key];
    const ratio = value / totalEntries;
    const dashLength = ratio * circumference;
    const dashOffset = -cumulativeOffset;
    cumulativeOffset += dashLength;
    return {
      ...cat,
      value,
      percent: (ratio * 100).toFixed(1),
      dashLength,
      dashOffset,
    };
  });

  const maxBucketCount = Math.max(...overall.buckets.map((b) => b.count), 1);

  return (
    <div className="space-y-4">
      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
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
          <div className="text-[11px] uppercase tracking-wider text-[#a1a1aa]">Total Mapel</div>
          <div className="text-2xl font-bold text-[#f4f4f5] tabular-nums mt-1">
            {subjectStats.length} Mapel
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
          <div className="text-[11px] text-[#71717a] mt-1 tabular-nums">
            {new Set(istimewaList.map((i) => i.studentKey)).size} peserta berbeda
          </div>
        </div>

        <div className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[#a1a1aa]">Rentang Rata-rata</div>
          <div className="text-2xl font-bold text-[#f4f4f5] tabular-nums mt-1">
            {overall.topStudent?.avg.toFixed(1)}
          </div>
          <div className="text-[11px] text-[#71717a] mt-1 tabular-nums">
            Terendah {overall.bottomStudent?.avg.toFixed(1)}
          </div>
        </div>
      </div>

      {/* Interactive Stacked Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Chart 1: Interactive Stacked Subject Chart (7 cols) */}
        <section className="lg:col-span-7 rounded-xl bg-[#181818] border border-[#2c2c2c] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-[#f4f4f5]">
                Grafik Interaktif Mata Pelajaran
              </h2>
              <p className="text-xs text-[#a1a1aa] mt-0.5">
                Klik salah satu mapel untuk melihat detail &amp; peraih tertingginya
              </p>
            </div>

            <div className="inline-flex rounded-lg bg-[#111111] border border-[#2c2c2c] p-0.5">
              {(
                [
                  { id: "stacked", label: "Stacked" },
                  { id: "count", label: "Terbanyak" },
                  { id: "avg", label: "Rata-rata" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setChartMode(m.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                    chartMode === m.id
                      ? "bg-[#2a2a2a] text-[#f4f4f5]"
                      : "text-[#a1a1aa] hover:text-[#f4f4f5]"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stacked Legend */}
          {chartMode === "stacked" && (
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#a1a1aa]">
              {CATEGORY_META.map((c) => (
                <div key={c.key} className="inline-flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-sm ${c.color}`} />
                  <span>{c.label}</span>
                </div>
              ))}
            </div>
          )}

          {/* Bars */}
          <div className="space-y-2">
            {sortedSubjectsForChart.map((sub) => {
              const isSelected = activeSubjectObj?.mapel === sub.mapel;
              const totalSub = sub.count || 1;
              const widthScale = (sub.count / (overall.totalStudents || 1)) * 100;

              return (
                <button
                  key={sub.mapel}
                  type="button"
                  onClick={() => setSelectedSubject(sub.mapel)}
                  className={`w-full text-left rounded-lg p-2 transition-colors border ${
                    isSelected
                      ? "bg-[#222222] border-[#52525b]"
                      : "bg-transparent border-transparent hover:bg-[#1e1e1e]"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1.5 gap-2">
                    <span className="font-semibold text-[#f4f4f5] truncate">{sub.mapel}</span>
                    <span className="text-[#a1a1aa] tabular-nums shrink-0">
                      {chartMode === "avg" ? (
                        <>
                          Avg <strong className="text-[#f4f4f5]">{sub.avg.toFixed(2)}</strong> &bull;{" "}
                          {sub.count} siswa
                        </>
                      ) : (
                        <>
                          <strong className="text-[#f4f4f5]">{sub.count}</strong>/{overall.totalStudents} siswa (
                          {sub.percentage}%)
                        </>
                      )}
                    </span>
                  </div>

                  {chartMode === "stacked" ? (
                    <div className="h-3 w-full rounded-md bg-[#111111] border border-[#2c2c2c] overflow-hidden flex">
                      <div
                        className="h-full flex transition-all duration-500"
                        style={{ width: `${Math.max(4, widthScale)}%` }}
                      >
                        {CATEGORY_META.map((cat) => {
                          const catCount = sub.categories[cat.key];
                          if (!catCount) return null;
                          const pct = (catCount / totalSub) * 100;
                          const dimmed = selectedCat && selectedCat !== cat.key;
                          return (
                            <div
                              key={cat.key}
                              title={`${cat.label}: ${catCount}`}
                              className={`h-full transition-opacity ${cat.color} ${
                                dimmed ? "opacity-20" : "opacity-90"
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="h-2.5 w-full rounded-md bg-[#111111] border border-[#2c2c2c] overflow-hidden">
                      <div
                        className="h-full rounded-md bg-[#e4e4e7] transition-all duration-500"
                        style={{
                          width: `${
                            chartMode === "count"
                              ? Math.max(3, widthScale)
                              : Math.max(3, Math.min(100, (sub.avg / 800) * 100))
                          }%`,
                        }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Interactive Subject Inspector */}
          {activeSubjectObj && (
            <div className="rounded-lg bg-[#111111] border border-[#2c2c2c] p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#a1a1aa]">
                    Detail Mapel Terpilih
                  </div>
                  <div className="text-sm font-bold text-[#f4f4f5]">{activeSubjectObj.mapel}</div>
                </div>
                <div className="text-right tabular-nums">
                  <div className="text-sm font-bold text-[#f4f4f5]">
                    Avg {activeSubjectObj.avg.toFixed(2)}
                  </div>
                  <div className="text-[11px] text-[#a1a1aa]">
                    {activeSubjectObj.count} peserta ({activeSubjectObj.percentage}%)
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-md bg-[#181818] border border-[#2c2c2c] p-2.5">
                  <div className="text-[#a1a1aa]">Tertinggi: {activeSubjectObj.max.toFixed(2)}</div>
                  <div className="font-semibold text-[#f4f4f5] truncate mt-0.5">
                    {activeSubjectObj.maxStudent}
                  </div>
                </div>
                <div className="rounded-md bg-[#181818] border border-[#2c2c2c] p-2.5">
                  <div className="text-[#a1a1aa]">Terendah: {activeSubjectObj.min.toFixed(2)}</div>
                  <div className="font-semibold text-[#d4d4d8] truncate mt-0.5">
                    {activeSubjectObj.minStudent}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Right Column: Interactive Donut + Interactive Histogram (5 cols, sticky on desktop) */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-[72px] lg:self-start">
          {/* Chart 2: Interactive Category Distribution Donut */}
          <section className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-4 sm:p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-bold text-[#f4f4f5]">Distribusi Kategori Nilai</h2>
                <p className="text-[11px] text-[#a1a1aa]">Klik kategori untuk menyorot di grafik</p>
              </div>
              {selectedCat && (
                <button
                  type="button"
                  onClick={() => setSelectedCat(null)}
                  className="text-[11px] text-[#a1a1aa] hover:text-[#f4f4f5] underline"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-5">
              <div className="relative w-32 h-32 shrink-0">
                <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#262626"
                    strokeWidth="15"
                  />
                  {donutSegments.map((seg) => {
                    const isActive = selectedCat === seg.key;
                    const dimmed = selectedCat && !isActive;
                    return (
                      <circle
                        key={seg.key}
                        cx="70"
                        cy="70"
                        r={radius}
                        fill="none"
                        stroke={seg.stroke}
                        strokeWidth={isActive ? "19" : "15"}
                        strokeDasharray={`${seg.dashLength} ${circumference}`}
                        strokeDashoffset={seg.dashOffset}
                        className={`transition-all duration-200 cursor-pointer ${
                          dimmed ? "opacity-25" : "opacity-100"
                        }`}
                        onClick={() => setSelectedCat(isActive ? null : seg.key)}
                      />
                    );
                  })}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                  <div className="text-lg font-bold text-[#f4f4f5] tabular-nums">
                    {selectedCat ? overall.categories[selectedCat] : overall.totalSubjectEntries}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-[#a1a1aa]">
                    {selectedCat ?? "Total"}
                  </div>
                </div>
              </div>

              <div className="w-full space-y-2">
                {donutSegments.map((seg) => {
                  const isActive = selectedCat === seg.key;
                  return (
                    <button
                      key={seg.key}
                      type="button"
                      onClick={() => setSelectedCat(isActive ? null : seg.key)}
                      className={`w-full flex items-center justify-between text-xs px-2.5 py-1.5 rounded-lg border transition-colors ${
                        isActive
                          ? "bg-[#262626] border-[#52525b]"
                          : "bg-[#111111] border-[#2c2c2c] hover:bg-[#222222]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${seg.color}`} />
                        <span className="font-medium text-[#e4e4e7]">{seg.label}</span>
                      </div>
                      <div className="tabular-nums text-[#a1a1aa]">
                        <strong className="text-[#f4f4f5]">{seg.value}</strong> ({seg.percent}%)
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Chart 3: Interactive Score Distribution Histogram */}
          <section className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-[#f4f4f5]">Sebaran Rata-rata Peserta</h2>
                <p className="text-xs text-[#a1a1aa] mt-0.5">
                  Klik batang grafik untuk melihat daftar pesertanya
                </p>
              </div>
              {selectedBucket && (
                <button
                  type="button"
                  onClick={() => setSelectedBucket(null)}
                  className="text-[11px] text-[#a1a1aa] hover:text-[#f4f4f5] underline"
                >
                  Tutup
                </button>
              )}
            </div>

            <div>
              <div className="grid grid-cols-5 gap-2.5 items-end h-36 border-b border-[#2c2c2c] pb-2 px-1">
                {overall.buckets.map((bucket) => {
                  const heightPct = Math.max(8, (bucket.count / maxBucketCount) * 100);
                  const isSelected = selectedBucket === bucket.label;
                  return (
                    <button
                      key={bucket.label}
                      type="button"
                      onClick={() => setSelectedBucket(isSelected ? null : bucket.label)}
                      className="flex flex-col items-center justify-end h-full gap-1.5 group focus:outline-none"
                    >
                      <span className="text-xs font-bold tabular-nums text-[#d4d4d8]">
                        {bucket.count}
                      </span>
                      <div
                        className={`w-full max-w-[40px] rounded-t-md transition-colors ${
                          isSelected
                            ? "bg-[#f4f4f5]"
                            : "bg-[#71717a] group-hover:bg-[#a1a1aa]"
                        }`}
                        style={{ height: `${heightPct}%` }}
                      />
                    </button>
                  );
                })}
              </div>
              <div className="grid grid-cols-5 gap-2.5 pt-2 px-1 text-center">
                {overall.buckets.map((bucket) => (
                  <span key={bucket.label} className="text-[11px] text-[#a1a1aa] tabular-nums">
                    {bucket.label}
                  </span>
                ))}
              </div>
            </div>

            {selectedBucket && (
              <div className="rounded-lg bg-[#111111] border border-[#2c2c2c] p-3 space-y-1.5 max-h-44 overflow-y-auto">
                <div className="text-[11px] font-semibold text-[#a1a1aa]">
                  Peserta rentang {selectedBucket} ({bucketStudents.length} murid):
                </div>
                {bucketStudents.map((s) => (
                  <Link
                    key={s.key}
                    href={`/details/${s.slug}`}
                    className="flex items-center justify-between text-xs py-1 px-2 rounded hover:bg-[#222222] transition-colors"
                  >
                    <span className="text-[#f4f4f5] font-medium truncate">{s.nama}</span>
                    <span className="text-[#a1a1aa] tabular-nums shrink-0 ml-2">
                      {s.avg.toFixed(2)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Peraih Kategori Istimewa */}
      <section className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-sm font-bold text-[#f4f4f5]">Daftar Peraih Predikat Istimewa</h2>
            <p className="text-xs text-[#a1a1aa] mt-0.5">
              Peserta dengan capaian kategori Istimewa pada mata pelajaran TKA
            </p>
          </div>
          <CategoryBadge kategori="Istimewa" label={`${istimewaList.length} Pencapaian`} size="md" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {istimewaList.map((entry, idx) => {
            const studentObj = STUDENTS.find((s) => s.key === entry.studentKey);
            return (
              <Link
                key={`${entry.studentKey}-${entry.mapel}-${idx}`}
                href={`/details/${studentObj?.slug ?? ""}`}
                className="text-left rounded-lg bg-[#111111] border border-[#2c2c2c] hover:bg-[#222222] hover:border-[#3f3f46] p-3.5 transition-colors block"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#a1a1aa] tabular-nums mb-0.5">
                      Peringkat #{entry.rank}
                    </div>
                    <div className="text-sm font-bold text-[#f4f4f5] truncate">{entry.nama}</div>
                    <div className="text-xs text-[#a1a1aa] mt-0.5 truncate">{entry.mapel}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-base font-bold text-[#f4f4f5] tabular-nums">
                      {entry.nilai.toFixed(2)}
                    </div>
                    <CategoryBadge kategori="Istimewa" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Rangkuman Lengkap Mata Pelajaran */}
      <section className="rounded-xl bg-[#181818] border border-[#2c2c2c] overflow-hidden">
        <div className="px-4 py-3.5 border-b border-[#2c2c2c]">
          <h2 className="text-sm font-bold text-[#f4f4f5]">Rangkuman per Mata Pelajaran</h2>
          <p className="text-xs text-[#a1a1aa] mt-0.5">
            Jumlah peserta, rata-rata, nilai tertinggi &amp; terendah tiap mata pelajaran
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[13px] min-w-[720px]">
            <thead>
              <tr className="border-b border-[#2c2c2c] bg-[#141414] text-[#a1a1aa] text-[11px] uppercase tracking-wider">
                <th className="py-3 px-4 text-left">Mata Pelajaran</th>
                <th className="py-3 px-4 text-right">Peserta</th>
                <th className="py-3 px-4 text-right">Rata-rata</th>
                <th className="py-3 px-4 text-right">Tertinggi</th>
                <th className="py-3 px-4 text-right">Terendah</th>
                <th className="py-3 px-4 text-right">Istimewa / Baik</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2c2c2c]">
              {subjectStats.map((sub) => (
                <tr key={sub.mapel} className="hover:bg-[#222222]">
                  <td className="py-3 px-4 font-semibold text-[#f4f4f5]">{sub.mapel}</td>
                  <td className="py-3 px-4 text-right tabular-nums text-[#d4d4d8]">
                    {sub.count} <span className="text-[#71717a]">({sub.percentage}%)</span>
                  </td>
                  <td className="py-3 px-4 text-right tabular-nums font-bold text-[#f4f4f5]">
                    {sub.avg.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-right tabular-nums">
                    <div className="font-semibold text-[#f4f4f5]">{sub.max.toFixed(2)}</div>
                    <div className="text-[11px] text-[#71717a] truncate max-w-[160px] ml-auto">
                      {sub.maxStudent}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right tabular-nums">
                    <div className="font-semibold text-[#a1a1aa]">{sub.min.toFixed(2)}</div>
                    <div className="text-[11px] text-[#71717a] truncate max-w-[160px] ml-auto">
                      {sub.minStudent}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      {sub.categories.istimewa > 0 && (
                        <CategoryBadge kategori="Istimewa" label={`${sub.categories.istimewa} Ist`} />
                      )}
                      <CategoryBadge kategori="Baik" label={`${sub.categories.baik} Baik`} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
