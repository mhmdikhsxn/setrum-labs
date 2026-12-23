"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import type { Student } from "@/lib/tka";
import { CategoryBadge } from "./CategoryBadge";

interface StudentDetailModalProps {
  student: Student | null;
  onClose: () => void;
}

export function StudentDetailModal({ student, onClose }: StudentDetailModalProps) {
  useEffect(() => {
    if (!student) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [student, onClose]);

  if (!student) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Detail nilai ${student.nama}`}
    >
      <div
        className="w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-[#181818] border border-[#2c2c2c] p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#2c2c2c]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#262626] border border-[#2c2c2c] text-[#f4f4f5] text-[11px] font-bold tabular-nums">
                Peringkat #{student.rank}
              </span>
              {student.istimewaCount > 0 && (
                <CategoryBadge kategori="Istimewa" label={`${student.istimewaCount} Istimewa`} />
              )}
            </div>
            <h2 className="text-lg font-bold text-[#f4f4f5] leading-tight">{student.nama}</h2>
            <p className="text-xs text-[#a1a1aa] mt-1 tabular-nums">
              NISN {student.nisn} &bull; {student.tgl_lahir}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-[#111111] border border-[#2c2c2c] hover:bg-[#222222] text-[#a1a1aa] hover:text-[#f4f4f5] transition-colors"
            aria-label="Tutup detail"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-4">
          <div className="rounded-lg bg-[#111111] border border-[#2c2c2c] p-3">
            <div className="text-[11px] uppercase tracking-wider text-[#a1a1aa]">Rata-rata</div>
            <div className="text-lg font-bold text-[#f4f4f5] tabular-nums mt-0.5">
              {student.avg.toFixed(2)}
            </div>
          </div>
          <div className="rounded-lg bg-[#111111] border border-[#2c2c2c] p-3">
            <div className="text-[11px] uppercase tracking-wider text-[#a1a1aa]">Tertinggi</div>
            <div className="text-lg font-bold text-[#f4f4f5] tabular-nums mt-0.5">
              {student.maxNilai.toFixed(2)}
            </div>
          </div>
          <div className="rounded-lg bg-[#111111] border border-[#2c2c2c] p-3">
            <div className="text-[11px] uppercase tracking-wider text-[#a1a1aa]">Terendah</div>
            <div className="text-lg font-bold text-[#a1a1aa] tabular-nums mt-0.5">
              {student.minNilai.toFixed(2)}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[#2c2c2c] bg-[#111111] overflow-hidden">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-[#2c2c2c] bg-[#141414] text-[#a1a1aa] text-[11px] uppercase tracking-wider">
                <th className="py-2.5 px-3 text-left w-10">No</th>
                <th className="py-2.5 px-3 text-left">Mata Pelajaran</th>
                <th className="py-2.5 px-3 text-right">Nilai</th>
                <th className="py-2.5 px-3 text-right">Kategori</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2c2c2c]">
              {student.items.map((item) => (
                <tr key={item.no} className="hover:bg-[#181818]">
                  <td className="py-2.5 px-3 text-[#a1a1aa] tabular-nums">{item.no}</td>
                  <td className="py-2.5 px-3 text-[#f4f4f5] font-medium">{item.mapel}</td>
                  <td className="py-2.5 px-3 text-right font-semibold text-[#f4f4f5] tabular-nums">
                    {item.nilai.toFixed(2)}
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <CategoryBadge kategori={item.kategori} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
