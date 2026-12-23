import { ChevronDown } from "lucide-react";
import { CategoryBadge } from "./CategoryBadge";

const canvasClass =
  "rounded-2xl bg-[#1b1b1b] bg-[linear-gradient(180deg,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0.25)_100%)] border border-white/[0.07]";

const FAQ_ITEMS = [
  {
    q: "Apakah nilai di dashboard ini bisa dipakai sebagai dokumen resmi?",
    a: "Tidak. Rekap ini hanya untuk kebutuhan pemantauan internal kelas XII TM A dan bukan Sertifikat Hasil Tes Kemampuan Akademik (SHTKA) resmi.",
  },
  {
    q: "Apa bedanya simbol (-) dan (--) pada rekap nilai?",
    a: "Tanda (-) berarti peserta tidak mengikuti pelaksanaan TKA pada mata pelajaran tersebut. Tanda (--) berarti peserta sudah login, tetapi tidak mengerjakan soal.",
  },
  {
    q: "Bagaimana cara peringkat dan rata-rata dihitung?",
    a: "Rata-rata dan peringkat dihitung dari entri nilai yang valid pada masing-masing peserta, lalu dapat disaring ulang berdasarkan rata-rata, nilai tertinggi, atau jumlah predikat Istimewa.",
  },
  {
    q: "Ke mana melapor jika ada ketidaksesuaian data nama, NISN, atau nilai?",
    a: "Hubungi koordinator kelas atau pengelola data rekap XII TM A dengan menyertakan nama lengkap, NISN, serta mata pelajaran terkait untuk pengecekan ulang.",
  },
];

export function InfoView() {
  return (
    <div className="max-w-3xl mx-auto space-y-3">
      <section className={`${canvasClass} p-5 sm:p-6`}>
        <h2 className="text-xs font-medium uppercase tracking-wider text-[#a1a1aa] mb-3.5">
          Informasi
        </h2>
        <ul className="space-y-2.5 text-[13px] text-[#9aa3b2] list-disc pl-5 leading-relaxed">
          <li>
            Hasil TKA yang ditampilkan bukan Sertifikat Hasil Tes Kemampuan Akademik (SHTKA).
          </li>
          <li>
            Simbol{" "}
            <code className="px-1.5 py-0.5 rounded bg-[#141414] border border-white/[0.07] text-[#f5f7fa]">
              (-)
            </code>{" "}
            menunjukkan peserta tidak mengikuti pelaksanaan TKA pada mata pelajaran tersebut.
          </li>
          <li>
            Simbol{" "}
            <code className="px-1.5 py-0.5 rounded bg-[#141414] border border-white/[0.07] text-[#f5f7fa]">
              (--)
            </code>{" "}
            menunjukkan peserta berhasil login tetapi tidak mengerjakan soal.
          </li>
        </ul>
      </section>

      <section className={`${canvasClass} p-5 sm:p-6`}>
        <h3 className="text-xs font-medium uppercase tracking-wider text-[#a1a1aa] mb-3.5">
          Keterangan Kategori Nilai
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#9aa3b2]">
          <div className="rounded-xl bg-[#141414] border border-white/[0.07] px-3.5 py-3 flex items-center justify-between gap-3">
            <span>Capaian tertinggi / luar biasa</span>
            <CategoryBadge kategori="Istimewa" size="md" />
          </div>
          <div className="rounded-xl bg-[#141414] border border-white/[0.07] px-3.5 py-3 flex items-center justify-between gap-3">
            <span>Capaian di atas standar rata-rata</span>
            <CategoryBadge kategori="Baik" size="md" />
          </div>
          <div className="rounded-xl bg-[#141414] border border-white/[0.07] px-3.5 py-3 flex items-center justify-between gap-3">
            <span>Capaian memenuhi standar minimal</span>
            <CategoryBadge kategori="Memadai" size="md" />
          </div>
          <div className="rounded-xl bg-[#141414] border border-white/[0.07] px-3.5 py-3 flex items-center justify-between gap-3">
            <span>Perlu pendampingan &amp; evaluasi</span>
            <CategoryBadge kategori="Kurang" size="md" />
          </div>
        </div>
      </section>

      <section className={`${canvasClass} p-5 sm:p-6`}>
        <h3 className="text-xs font-medium uppercase tracking-wider text-[#a1a1aa] mb-3.5">
          FAQ
        </h3>
        <div className="divide-y divide-white/[0.06]">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q} className="group py-3 first:pt-0 last:pb-0">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-[13px] font-medium text-[#f5f7fa] hover:text-white transition-colors">
                <span>{item.q}</span>
                <ChevronDown className="w-4 h-4 text-[#71717a] shrink-0 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="mt-2 pr-6 text-xs leading-relaxed text-[#8e96a4]">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}