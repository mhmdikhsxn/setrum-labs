"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";
import { STUDENTS, getCategoryKey } from "@/lib/tka";

type SortMode = "rank" | "az" | "za" | "avg-desc" | "avg-asc";

export function PesertaView() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [sortMode, setSortMode] = useState<SortMode>("az");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = STUDENTS.filter((s) => {
      const matchSearch =
        !q || s.nama.toLowerCase().includes(q) || s.nisn.toLowerCase().includes(q);
      const matchCat =
        categoryFilter === "ALL" ||
        s.items.some((it) => getCategoryKey(it.kategori) === categoryFilter);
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
    <div className="max-w-3xl mx-auto">
      <section className="rounded-xl bg-[#181818] border border-[#2c2c2c] overflow-hidden">
        {/* Search & Filter Header */}
        <div className="p-3.5 border-b border-[#2c2c2c] bg-[#181818] space-y-2.5">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-[#71717a] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama peserta..."
                className="w-full rounded-lg bg-[#111111] border border-[#2c2c2c] pl-8 pr-3 py-2 text-xs text-[#f4f4f5] placeholder:text-[#71717a] focus:outline-none focus:border-[#52525b]"
              />
            </div>

            <div className="grid grid-cols-2 sm:flex gap-2">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter kategori nilai"
                className="rounded-lg bg-[#111111] border border-[#2c2c2c] px-2.5 py-2 text-xs font-medium text-[#f4f4f5] focus:outline-none focus:border-[#52525b]"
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
                className="rounded-lg bg-[#111111] border border-[#2c2c2c] px-2.5 py-2 text-xs font-medium text-[#f4f4f5] focus:outline-none focus:border-[#52525b]"
              >
                <option value="az">A - Z</option>
                <option value="za">Z - A</option>
                <option value="avg-desc">Terbesar</option>
                <option value="avg-asc">Terkecil</option>
                <option value="rank">Peringkat</option>
              </select>
            </div>
          </div>

          <div className="text-[11px] text-[#71717a] px-0.5 tabular-nums">
            {filtered.length} dari {STUDENTS.length} peserta
          </div>
        </div>

        {/* Clean List of Student Names */}
        <div className="divide-y divide-[#2c2c2c]">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs text-[#a1a1aa]">
              Tidak ada nama yang cocok.
            </div>
          ) : (
            filtered.map((s) => (
              <Link
                key={s.key}
                href={`/details/${s.slug}`}
                className="w-full px-4 py-3 flex items-center justify-between gap-3 hover:bg-[#222222] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-[#111111] border border-[#2c2c2c] text-[11px] font-bold text-[#a1a1aa] tabular-nums flex items-center justify-center shrink-0">
                    {s.rank}
                  </span>
                  <span className="text-sm font-semibold text-[#f4f4f5] truncate">
                    {s.nama}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#71717a] shrink-0" />
              </Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
