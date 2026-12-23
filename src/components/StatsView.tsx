"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pin, X } from "lucide-react";
import {
  STUDENTS,
  getIstimewaAchievers,
  getOverallStats,
  getSubjectStats,
  type CategoryKey,
} from "@/lib/tka";
import { CategoryBadge } from "./CategoryBadge";

const CATEGORIES: {
  key: CategoryKey;
  label: string;
  color: string;
  hex: string;
}[] = [
  { key: "istimewa", label: "Istimewa", color: "bg-[#f5f7fa]", hex: "#f5f7fa" },
  { key: "baik", label: "Baik", color: "bg-[#22c55e]", hex: "#22c55e" },
  { key: "memadai", label: "Memadai", color: "bg-[#eab308]", hex: "#eab308" },
  { key: "kurang", label: "Kurang", color: "bg-[#ef4444]", hex: "#ef4444" },
];

export function StatsView() {
  const [mode, setMode] = useState<"range" | "share" | "avg">("range");
  const [pinnedSubject, setPinnedSubject] = useState<string | null>(null);
  const [hoverSubject, setHoverSubject] = useState<string | null>(null);
  const [activeCat, setActiveCat] = useState<CategoryKey | null>(null);
  const [activeBucket, setActiveBucket] = useState<string | null>(null);

  const overall = useMemo(() => getOverallStats(STUDENTS), []);
  const subjects = useMemo(() => getSubjectStats(STUDENTS), []);
  const istimewa = useMemo(() => getIstimewaAchievers(STUDENTS), []);

  const inspected = useMemo(() => {
    const key = hoverSubject ?? pinnedSubject ?? subjects[0]?.mapel;
    return subjects.find((s) => s.mapel === key) ?? subjects[0];
  }, [subjects, hoverSubject, pinnedSubject]);

  const orderedSubjects = useMemo(() => {
    const arr = [...subjects];
    if (mode === "avg") return arr.sort((a, b) => b.avg - a.avg);
    if (mode === "share") return arr.sort((a, b) => b.count - a.count);
    return arr;
  }, [subjects, mode]);

  const bounds = useMemo(() => {
    const min =
      Math.floor(Math.min(...subjects.map((s) => s.min), 0) / 10) * 10;
    const max =
      Math.ceil(Math.max(...subjects.map((s) => s.max), 100) / 10) * 10;
    return { min, max, span: Math.max(max - min, 1) };
  }, [subjects]);

  const bucketStudents = useMemo(() => {
    if (!activeBucket) return [];
    const b = overall.buckets.find((x) => x.label === activeBucket);
    if (!b) return [];
    return STUDENTS.filter((s) => s.avg >= b.min && s.avg < b.max);
  }, [activeBucket, overall.buckets]);

  const totalEntries = overall.totalSubjectEntries || 1;
  const maxBucket = Math.max(...overall.buckets.map((b) => b.count), 1);
  const uniqueStudents = useMemo(
    () => new Set(istimewa.map((i) => i.studentKey)).size,
    [istimewa],
  );

  // Donut geometry
  const r = 46;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const segments = CATEGORIES.map((cat) => {
    const val = overall.categories[cat.key];
    const len = (val / totalEntries) * c;
    const seg = {
      ...cat,
      val,
      len,
      offset,
      pct: ((val / totalEntries) * 100).toFixed(1),
    };
    offset += len;
    return seg;
  });

  const canvasClass =
    "rounded-2xl bg-[#1b1b1b] bg-[linear-gradient(180deg,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0.25)_100%)] border border-white/[0.07]";

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
  <div className={`${canvasClass} p-4 space-y-2`}>
    <div className="flex items-center justify-between">
      <span className="text-[11px] text-[#71717a]">Mean Kelas</span>
      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-[#a1a1aa] tabular-nums">
        XII TM A
      </span>
    </div>
    <div className="text-2xl font-semibold text-[#f5f7fa] tabular-nums">
      {overall.classAvg.toFixed(2)}
    </div>
    <div className="text-[11px] text-[#8e96a4] tabular-nums">
      Median {overall.medianAvg.toFixed(2)}
    </div>
  </div>

  <div className={`${canvasClass} p-4 space-y-2`}>
    <div className="flex items-center justify-between">
      <span className="text-[11px] text-[#71717a]">Mapel Terdata</span>
      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-[#a1a1aa] tabular-nums">
        {overall.totalStudents} siswa
      </span>
    </div>
    <div className="text-2xl font-semibold text-[#f5f7fa] tabular-nums">{subjects.length}</div>
    <div className="text-[11px] text-[#8e96a4] tabular-nums">
      {overall.totalSubjectEntries} entri nilai
    </div>
  </div>

  <div className={`${canvasClass} p-4 space-y-2`}>
    <div className="flex items-center justify-between">
      <span className="text-[11px] text-[#71717a]">Istimewa</span>
      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-[#a1a1aa] tabular-nums">
        {((istimewa.length / totalEntries) * 100).toFixed(1)}%
      </span>
    </div>
    <div className="text-2xl font-semibold text-[#f5f7fa] tabular-nums">{uniqueStudents}</div>
    <div className="text-[11px] text-[#8e96a4] tabular-nums">{uniqueStudents} peraih</div>
  </div>

  <div className={`${canvasClass} p-4 space-y-2`}>
    <div className="flex items-center justify-between">
      <span className="text-[11px] text-[#71717a]">Top Average</span>
      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-[#a1a1aa] tabular-nums">
        Δ {((overall.topStudent?.avg ?? 0) - (overall.bottomStudent?.avg ?? 0)).toFixed(1)}
      </span>
    </div>
    <div className="text-2xl font-semibold text-[#f5f7fa] tabular-nums">
      {overall.topStudent?.avg.toFixed(2)}
    </div>
    <div className="text-[11px] text-[#8e96a4] tabular-nums">
      Low {overall.bottomStudent?.avg.toFixed(2)}
    </div>
  </div>
</div>

      {/* 2. Editorial Split Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
        {/* Left: Subject Bullet & Range Matrix */}
        <section className={`${canvasClass} lg:col-span-8`}>
          <div className="px-5 py-3.5 border-b border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <h2 className="text-sm font-medium text-[#f5f7fa]">
                Mata Pelajaran
              </h2>
              {activeCat && (
                <button
                  type="button"
                  onClick={() => setActiveCat(null)}
                  className="inline-flex items-center gap-1 text-[11px] text-[#a1a1aa] hover:text-white cursor-pointer"
                >
                  <X className="w-3 h-3" />
                  {activeCat}
                </button>
              )}
            </div>

            <div className="flex items-center gap-4 text-[11px]">
              {(
                [
                  { id: "range", label: "Rentang" },
                  { id: "share", label: "Komposisi" },
                  { id: "avg", label: "Rata-rata" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setMode(t.id)}
                  className={`pb-0.5 transition-colors cursor-pointer ${
                    mode === t.id
                      ? "text-[#f5f7fa] border-b border-[#f5f7fa] font-medium"
                      : "text-[#71717a] hover:text-[#d4d4d8]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-white/[0.05]">
            {orderedSubjects.map((s) => {
              const isPinned = pinnedSubject === s.mapel;
              const isHover = inspected?.mapel === s.mapel;
              const minPct = ((s.min - bounds.min) / bounds.span) * 100;
              const maxPct = ((s.max - bounds.min) / bounds.span) * 100;
              const avgPct = ((s.avg - bounds.min) / bounds.span) * 100;
              const subTotal = s.count || 1;

              return (
                <button
                  key={s.mapel}
                  type="button"
                  onMouseEnter={() => setHoverSubject(s.mapel)}
                  onMouseLeave={() => setHoverSubject(null)}
                  onClick={() => setPinnedSubject(isPinned ? null : s.mapel)}
                  className={`w-full px-5 py-3 text-left grid grid-cols-12 items-center gap-3 transition-colors cursor-pointer ${
                    isPinned
                      ? "bg-white/[0.06]"
                      : isHover
                        ? "bg-white/[0.025]"
                        : ""
                  }`}
                >
                  <div className="col-span-5 sm:col-span-4 flex items-center gap-2 min-w-0">
                    {isPinned && (
                      <Pin className="w-3 h-3 text-[#f5f7fa] shrink-0" />
                    )}
                    <span className="text-xs text-[#f5f7fa] truncate">
                      {s.mapel}
                    </span>
                  </div>

                  <div className="col-span-5 sm:col-span-6">
                    {mode === "range" && (
                      <div className="relative h-1.5 w-full rounded-full bg-white/[0.07]">
                        <div
                          className="absolute top-0 h-full rounded-full bg-white/30"
                          style={{
                            left: `${Math.max(0, minPct)}%`,
                            width: `${Math.max(2, maxPct - minPct)}%`,
                          }}
                        />
                        <div
                          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#f5f7fa] ring-2 ring-[#141414]"
                          style={{
                            left: `${Math.max(0, Math.min(100, avgPct))}%`,
                          }}
                        />
                      </div>
                    )}

                    {mode === "share" && (
                      <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden flex">
                        {CATEGORIES.map((cat) => {
                          const cnt = s.categories[cat.key];
                          if (!cnt) return null;
                          const dim = activeCat && activeCat !== cat.key;
                          return (
                            <span
                              key={cat.key}
                              className={`h-full ${cat.color} ${dim ? "opacity-15" : "opacity-90"}`}
                              style={{ width: `${(cnt / subTotal) * 100}%` }}
                            />
                          );
                        })}
                      </div>
                    )}

                    {mode === "avg" && (
                      <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
                        <div
                          className="h-full bg-[#f5f7fa]/85 rounded-full"
                          style={{
                            width: `${Math.min(100, (s.avg / bounds.max) * 100)}%`,
                          }}
                        />
                      </div>
                    )}
                  </div>

                  <div className="col-span-2 text-right text-xs tabular-nums text-[#d4d4d8]">
                    {s.avg.toFixed(1)}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Inline Single-Row Inspector */}
          {inspected && (
            <div className="px-5 py-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs bg-black/25">
              <div className="flex items-center gap-2 min-w-0">
                {pinnedSubject && (
                  <span className="text-[10px] uppercase tracking-wider text-[#71717a]">
                    Pinned
                  </span>
                )}
                <span className="font-medium text-[#f5f7fa] truncate">
                  {inspected.mapel}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 tabular-nums text-[11px] text-[#a1a1aa]">
                <span>
                  Max{" "}
                  <strong className="text-[#f5f7fa]">
                    {inspected.max.toFixed(1)}
                  </strong>{" "}
                  ({inspected.maxStudent})
                </span>
                <span>
                  Min{" "}
                  <strong className="text-[#d4d4d8]">
                    {inspected.min.toFixed(1)}
                  </strong>
                </span>
                <span>{inspected.count} siswa</span>
              </div>
            </div>
          )}
        </section>

        {/* Right: Minimal Donut + Horizontal Histogram */}
        <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-[72px]">
          <section className={`${canvasClass} p-5 space-y-4`}>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-[#f5f7fa]">Predikat</h2>
              {activeCat && (
                <button
                  type="button"
                  onClick={() => setActiveCat(null)}
                  className="text-[11px] text-[#a1a1aa] hover:text-white cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="flex items-center gap-5">
              <div className="relative w-28 h-28 shrink-0">
                <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                  <circle
                    cx="60"
                    cy="60"
                    r={r}
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="9"
                  />
                  {segments.map((seg) => {
                    const selected = activeCat === seg.key;
                    const dim = activeCat && !selected;
                    return (
                      <circle
                        key={seg.key}
                        cx="60"
                        cy="60"
                        r={r}
                        fill="none"
                        stroke={seg.hex}
                        strokeWidth={selected ? 12 : 9}
                        strokeDasharray={`${seg.len} ${c}`}
                        strokeDashoffset={-seg.offset}
                        className={`transition-all cursor-pointer ${dim ? "opacity-20" : "opacity-95"}`}
                        onClick={() => setActiveCat(selected ? null : seg.key)}
                      />
                    );
                  })}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-base font-semibold text-[#f5f7fa] tabular-nums">
                    {activeCat
                      ? overall.categories[activeCat]
                      : overall.totalSubjectEntries}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider text-[#71717a]">
                    {activeCat ?? "Total"}
                  </span>
                </div>
              </div>

              <div className="flex-1 space-y-2">
                {segments.map((seg) => (
                  <button
                    key={seg.key}
                    type="button"
                    onClick={() =>
                      setActiveCat(activeCat === seg.key ? null : seg.key)
                    }
                    className={`w-full flex items-center justify-between text-xs cursor-pointer ${
                      activeCat && activeCat !== seg.key
                        ? "opacity-40"
                        : "opacity-100"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-[#d4d4d8]">
                      <span className={`w-2 h-2 rounded-full ${seg.color}`} />
                      {seg.label}{" "}
                      <span className="text-[#52525b]">({seg.pct}%)</span>
                    </span>
                    <span className="tabular-nums text-[#a1a1aa]">
                      <strong className="text-[#f5f7fa] font-medium">
                        {seg.val}
                      </strong>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section
            className={`${canvasClass} p-5 h-full flex flex-col space-y-3`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-[#f5f7fa]">
                Distribusi Rata-rata
              </h2>
            </div>

            {(() => {
              const buckets = overall.buckets;
              const maxVal = Math.max(...buckets.map((b) => b.count), 1);
              const w = Math.max(280, buckets.length * 64);
              const h = 112;
              const padX = 18;
              const padTop = 18;
              const baseY = h - 14;
              const plotH = baseY - padTop;
              const pts = buckets.map((b, i) => ({
                ...b,
                x:
                  buckets.length === 1
                    ? w / 2
                    : padX + (i / (buckets.length - 1)) * (w - padX * 2),
                y: padTop + (1 - b.count / maxVal) * plotH,
              }));
              const line = pts
                .map((p, i) =>
                  i === 0
                    ? `M ${p.x} ${p.y}`
                    : `C ${(pts[i - 1].x + p.x) / 2} ${pts[i - 1].y}, ${(pts[i - 1].x + p.x) / 2} ${p.y}, ${p.x} ${p.y}`,
                )
                .join(" ");
              const area = pts.length
                ? `${line} L ${pts[pts.length - 1].x} ${baseY} L ${pts[0].x} ${baseY} Z`
                : "";
              return (
                <div className="space-y-2">
                  <svg
                    viewBox={`0 0 ${w} ${h}`}
                    className="w-full h-28 overflow-visible"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="opt1Grad" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="0%"
                          stopColor="#f5f7fa"
                          stopOpacity="0.26"
                        />
                        <stop
                          offset="100%"
                          stopColor="#f5f7fa"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>
                    <path d={area} fill="url(#opt1Grad)" />
                    <path
                      d={line}
                      fill="none"
                      stroke="#f5f7fa"
                      strokeWidth="1.75"
                      vectorEffect="non-scaling-stroke"
                    />
                    {pts.map((p) => (
                      <g
                        key={p.label}
                        onClick={() =>
                          setActiveBucket(
                            activeBucket === p.label ? null : p.label,
                          )
                        }
                        className="cursor-pointer"
                      >
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r={activeBucket === p.label ? 4.5 : 3}
                          fill="#1b1b1b"
                          stroke="#f5f7fa"
                          strokeWidth="1.5"
                          vectorEffect="non-scaling-stroke"
                        />
                        <text
                          x={p.x}
                          y={Math.max(10, p.y - 7)}
                          textAnchor="middle"
                          className="fill-[#e4e4e7] text-[10px] tabular-nums"
                        >
                          {p.count}
                        </text>
                      </g>
                    ))}
                  </svg>
                  <div
                    className="grid gap-1 text-[10px] text-[#8e96a4] tabular-nums"
                    style={{
                      gridTemplateColumns: `repeat(${Math.max(buckets.length, 1)}, minmax(0, 1fr))`,
                    }}
                  >
                    {buckets.map((b) => (
                      <button
                        key={b.label}
                        type="button"
                        onClick={() =>
                          setActiveBucket(
                            activeBucket === b.label ? null : b.label,
                          )
                        }
                        className={`truncate py-0.5 rounded cursor-pointer ${activeBucket === b.label ? "text-[#f5f7fa] bg-white/[0.08]" : ""}`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}

            <div className="pt-2 border-t border-white/[0.06] divide-y divide-white/[0.05]">
              {(activeBucket ? bucketStudents : STUDENTS).map((s) => (
                <Link
                  key={s.key}
                  href={`/details/${s.slug}`}
                  className="flex items-center justify-between py-1.5 text-xs hover:text-white text-[#d4d4d8]"
                >
                  <span className="truncate">{s.nama}</span>
                  <span className="tabular-nums text-[#8e96a4] ml-2">
                    {s.avg.toFixed(2)}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>

   <div className="space-y-2.5 pt-5">
  <div className="text-center">
    <h2 className="text-sm font-medium text-[#f5f7fa]">
      Perolehan Nilai Istimewa
    </h2>
    <p className="text-[11px] text-[#71717a]">
      Siswa yang menembus ambang predikat tertinggi.
    </p>
  </div>

  <section className={`${canvasClass} rounded-2xl overflow-hidden`}>
    {(() => {
      const studentByKey = new Map(STUDENTS.map((s) => [s.key, s]));
      return (
        <div className="overflow-x-auto bg-[#151515]">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-white/[0.06] bg-black/30 text-[10px] uppercase tracking-widest text-[#71717a]">
                <th className="py-2 px-4 text-left font-medium">Nama</th>
                <th className="py-2 px-4 text-left font-medium">Mapel</th>
                <th className="py-2 px-5 text-right font-medium">Skor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {istimewa.map((entry, i) => {
                const student = studentByKey.get(entry.studentKey);
                return (
                  <tr
                    key={`${entry.studentKey}-${entry.mapel}-${i}`}
                    className="hover:bg-white/[0.03] transition-colors"
                  >
                    <td className="py-2.5 px-4 font-medium text-[#f5f7fa]">
                      <Link
                        href={student ? `/details/${student.slug}` : "#"}
                        className="hover:underline"
                      >
                        {entry.nama}
                      </Link>
                    </td>
                    <td className="py-2.5 px-4 text-[#8e96a4]">
                      {entry.mapel}
                    </td>
                    <td className="py-2.5 px-5 text-right font-semibold text-[#f5f7fa] tabular-nums">
                      {entry.nilai.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
    })()}
  </section>
</div>

     {/* 4. Clean Data Table */}
<div className="space-y-2.5 pt-5">
  <div className="text-center">
    <h2 className="text-sm font-medium text-[#f5f7fa]">
      Rekap Mata Pelajaran
    </h2>
    <p className="text-[11px] text-[#71717a]">
      Ringkasan rata-rata, rentang nilai, dan sebaran predikat per mapel.
    </p>
  </div>

  <section className={`${canvasClass} overflow-hidden rounded-2xl`}>
    {/* Mobile Ledger View */}
    <div className="md:hidden divide-y divide-white/[0.06] bg-[#151515]">
      {subjects.map((sub) => (
        <div
          key={sub.mapel}
          className="px-4 py-3.5 hover:bg-white/[0.025] transition-colors space-y-2"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-medium text-[#f5f7fa] truncate">
                {sub.mapel}
              </div>
              <div className="text-[11px] text-[#71717a] tabular-nums mt-0.5">
                {sub.count} siswa ({sub.percentage}%) · Min {sub.min.toFixed(1)} · Max{" "}
                <span className="text-[#d4d4d8]">{sub.max.toFixed(1)}</span>
              </div>
            </div>

            <div className="text-right shrink-0 tabular-nums">
              <div className="text-sm font-semibold text-[#f5f7fa] leading-none">
                {sub.avg.toFixed(2)}
              </div>
              <div className="text-[10px] text-[#71717a] mt-1">Rata-rata</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {sub.categories.istimewa > 0 && (
              <CategoryBadge
                kategori="Istimewa"
                label={`${sub.categories.istimewa} Istimewa`}
              />
            )}
            <CategoryBadge
              kategori="Baik"
              label={`${sub.categories.baik} Baik`}
            />
          </div>
        </div>
      ))}
    </div>

    {/* Desktop Table View */}
    <div className="hidden md:block overflow-x-auto bg-[#151515]">
      <table className="w-full text-xs min-w-[680px]">
        <thead>
          <tr className="border-b border-white/[0.06] text-[#71717a] text-[10px] uppercase tracking-wider">
            <th className="py-3 px-5 text-left font-medium">Mapel</th>
            <th className="py-3 px-4 text-right font-medium">Siswa</th>
            <th className="py-3 px-4 text-right font-medium">Rata-rata</th>
            <th className="py-3 px-4 text-right font-medium">Max</th>
            <th className="py-3 px-4 text-right font-medium">Min</th>
            <th className="py-3 px-5 text-right font-medium">Predikat</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.05]">
          {subjects.map((sub) => (
            <tr key={sub.mapel} className="hover:bg-white/[0.025]">
              <td className="py-3 px-5 font-medium text-[#f5f7fa]">
                {sub.mapel}
              </td>
              <td className="py-3 px-4 text-right tabular-nums text-[#a1a1aa]">
                {sub.count}{" "}
                <span className="text-[#52525b]">({sub.percentage}%)</span>
              </td>
              <td className="py-3 px-4 text-right tabular-nums font-semibold text-[#f5f7fa]">
                {sub.avg.toFixed(2)}
              </td>
              <td className="py-3 px-4 text-right tabular-nums text-[#d4d4d8]">
                {sub.max.toFixed(2)}
              </td>
              <td className="py-3 px-4 text-right tabular-nums text-[#8e96a4]">
                {sub.min.toFixed(2)}
              </td>
              <td className="py-3 px-5 text-right">
                <div className="inline-flex items-center gap-1.5">
                  {sub.categories.istimewa > 0 && (
                    <CategoryBadge
                      kategori="Istimewa"
                      label={`${sub.categories.istimewa} Ist`}
                    />
                  )}
                  <CategoryBadge
                    kategori="Baik"
                    label={`${sub.categories.baik} Baik`}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
</div>
    </div>
  );
}
