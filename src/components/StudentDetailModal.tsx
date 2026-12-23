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
        className="w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-[#1b1b1b] border border-[rgba(255,255,255,0.1)] p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[rgba(255,255,255,0.1)]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#151922] border border-[rgba(255,255,255,0.1)] text-[#f5f7fa] text-[11px] font-bold tabular-nums">
                Peringkat #{student.rank}
              </span>
              {student.istimewaCount > 0 && (
                <CategoryBadge kategori="Istimewa" label={`${student.istimewaCount} Istimewa`} />
              )}
            </div>
            <h2 className="text-lg font-bold text-[#f5f7fa] leading-tight">{student.nama}</h2>
            <p className="text-xs text-[#9aa3b2] mt-1 tabular-nums">
              NISN {student.nisn} &bull; {student.tgl_lahir}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-[#07080b] border border-[rgba(255,255,255,0.1)] hover:bg-[#151922] text-[#9aa3b2] hover:text-[#f5f7fa] transition-colors"
            aria-label="Tutup detail"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-4">
          <div className="rounded-lg bg-[#07080b] border border-[rgba(255,255,255,0.1)] p-3">
            <div className="text-[11px] uppercase tracking-wider text-[#9aa3b2]">Rata-rata</div>
            <div className="text-lg font-bold text-[#f5f7fa] tabular-nums mt-0.5">
              {student.avg.toFixed(2)}
            </div>
          </div>
          <div className="rounded-lg bg-[#07080b] border border-[rgba(255,255,255,0.1)] p-3">
            <div className="text-[11px] uppercase tracking-wider text-[#9aa3b2]">Tertinggi</div>
            <div className="text-lg font-bold text-[#f5f7fa] tabular-nums mt-0.5">
              {student.maxNilai.toFixed(2)}
            </div>
          </div>
          <div className="rounded-lg bg-[#07080b] border border-[rgba(255,255,255,0.1)] p-3">
            <div className="text-[11px] uppercase tracking-wider text-[#9aa3b2]">Terendah</div>
            <div className="text-lg font-bold text-[#9aa3b2] tabular-nums mt-0.5">
              {student.minNilai.toFixed(2)}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[rgba(255,255,255,0.1)] bg-[#07080b] overflow-hidden">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.1)] bg-[#0c0e13] text-[#9aa3b2] text-[11px] uppercase tracking-wider">
                <th className="py-2.5 px-3 text-left w-10">No</th>
                <th className="py-2.5 px-3 text-left">Mata Pelajaran</th>
                <th className="py-2.5 px-3 text-right">Nilai</th>
                <th className="py-2.5 px-3 text-right">Kategori</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(255,255,255,0.1)]">
              {student.items.map((item) => (
                <tr key={item.no} className="hover:bg-[#1b1b1b]">
                  <td className="py-2.5 px-3 text-[#9aa3b2] tabular-nums">{item.no}</td>
                  <td className="py-2.5 px-3 text-[#f5f7fa] font-medium">{item.mapel}</td>
                  <td className="py-2.5 px-3 text-right font-semibold text-[#f5f7fa] tabular-nums">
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
