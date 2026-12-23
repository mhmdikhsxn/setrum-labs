import { CategoryBadge } from "./CategoryBadge";

export function InfoView() {
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <section className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-5">
        <h2 className="text-sm font-bold text-[#f4f4f5] mb-3">Informasi</h2>
        <ul className="space-y-2 text-[13px] text-[#a1a1aa] list-disc pl-5 leading-relaxed">
          <li>
            Hasil TKA yang ditampilkan bukan Sertifikat Hasil Tes Kemampuan Akademik (SHTKA).
          </li>
          <li>
            Simbol <code className="px-1.5 py-0.5 rounded bg-[#262626] text-[#f4f4f5]">(-)</code>{" "}
            menunjukkan peserta tidak mengikuti pelaksanaan TKA pada mata pelajaran tersebut.
          </li>
          <li>
            Simbol <code className="px-1.5 py-0.5 rounded bg-[#262626] text-[#f4f4f5]">(--)</code>{" "}
            menunjukkan peserta berhasil login tetapi tidak mengerjakan soal.
          </li>
        </ul>
      </section>

      <section className="rounded-xl bg-[#181818] border border-[#2c2c2c] p-5">
        <h3 className="text-sm font-bold text-[#f4f4f5] mb-3">Keterangan Kategori Nilai</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#a1a1aa]">
          <div className="rounded-lg bg-[#111111] border border-[#2c2c2c] p-3 flex items-center justify-between gap-3">
            <span>Capaian tertinggi / luar biasa</span>
            <CategoryBadge kategori="Istimewa" size="md" />
          </div>
          <div className="rounded-lg bg-[#111111] border border-[#2c2c2c] p-3 flex items-center justify-between gap-3">
            <span>Capaian di atas standar rata-rata</span>
            <CategoryBadge kategori="Baik" size="md" />
          </div>
          <div className="rounded-lg bg-[#111111] border border-[#2c2c2c] p-3 flex items-center justify-between gap-3">
            <span>Capaian memenuhi standar minimal</span>
            <CategoryBadge kategori="Memadai" size="md" />
          </div>
          <div className="rounded-lg bg-[#111111] border border-[#2c2c2c] p-3 flex items-center justify-between gap-3">
            <span>Perlu pendampingan &amp; evaluasi</span>
            <CategoryBadge kategori="Kurang" size="md" />
          </div>
        </div>
      </section>
    </div>
  );
}
