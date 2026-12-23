"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { STUDENTS, getCategoryKey } from "@/lib/tka";

type SortMode = "rank" | "az" | "za" | "avg-desc" | "avg-asc";

const canvasClass =
  "rounded-2xl bg-[#1b1b1b] bg-[linear-gradient(180deg,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0.25)_100%)] border border-white/[0.07]";

export function PesertaView() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [sortMode, setSortMode] = useState<SortMode>("az");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = STUDENTS.filter((s) => {
      const matchSearch = !q || s.nama.toLowerCase().includes(q) || s.nisn.toLowerCase().includes(q);
      const matchCat = categoryFilter === "ALL" || s.items.some((it) => getCategoryKey(it.kategori) === categoryFilter);
      return matchSearch && matchCat;
    });
    list.sort((a, b) => {
      if (sortMode === "rank") return a.rank - b.rank;
      if (sortMode === "az") return a.nama.localeCompare(b.nama, "id");
      if (sortMode === "za") return b.nama.localeCompare(a.nama, "id");
      if (sortMode === "avg-asc") return a.avg - b.avg || a.nama.localeCompare(b.nama, "id");
      return b.avg - a.avg || a.nama.localeCompare(b.nama, "id");
    });
    return list;
  }, [search, categoryFilter, sortMode]);

  return (
    <div className="max-w-5xl mx-auto">
      <section className={`${canvasClass} overflow-hidden flex flex-col max-h-[calc(100dvh-5rem)]`}>
        <div className="p-4 border-b border-white/[0.06] space-y-2 shrink-0 bg-none">
          <div className="relative w-full">
            <Search className="w-3.5 h-3.5 text-[#71717a] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama peserta..."
              className="w-full rounded-lg bg-[#141414] border border-white/[0.08] pl-9 pr-3 py-2 text-xs text-[#f5f7fa] focus:outline-none focus:border-white/25"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter kategori nilai"
              className="w-full rounded-lg bg-[#141414] border border-white/[0.08] px-3 py-2 text-xs text-[#f5f7fa] focus:outline-none focus:border-white/25"
            >
              <option value="ALL">Kategori: Semua</option>
              <option value="istimewa">Istimewa</option>
              <option value="baik">Baik</option>
              <option value="memadai">Memadai</option>
              <option value="kurang">Kurang</option>
            </select>

            <select
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              aria-label="Urutan murid"
              className="w-full rounded-lg bg-[#141414] border border-white/[0.08] px-3 py-2 text-xs text-[#f5f7fa] focus:outline-none focus:border-white/25"
            >
              <option value="az">A - Z</option>
              <option value="za">Z - A</option>
              <option value="avg-desc">Terbesar</option>
              <option value="avg-asc">Terkecil</option>
              <option value="rank">Peringkat</option>
            </select>
          </div>
        </div>

        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 bg-none overflow-y-auto flex-1 min-h-0">
          {filtered.map((s) => (
            <Link key={s.key} href={`/details/${s.slug}`} className="p-3.5 rounded-xl bg-[#1b1b1b] border border-white/[0.07] hover:border-white/20 flex flex-col justify-between gap-2 transition-colors">
           
              <div className="text-xs font-semibold text-[#f5f7fa] truncate">{s.nama}</div>
              <div className="flex items-center justify-between text-[11px] pt-1 border-t border-white/[0.05]">
                <span className="text-[#8e96a4]">Rata-rata</span>
                <span className="font-semibold text-[#f5f7fa] tabular-nums">{s.avg.toFixed(2)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}