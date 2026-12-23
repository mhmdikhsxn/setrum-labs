import { getCategoryKey } from "@/lib/tka";

interface CategoryBadgeProps {
  kategori: string;
  label?: string;
  size?: "sm" | "md";
}

export function CategoryBadge({ kategori, label, size = "sm" }: CategoryBadgeProps) {
  const key = getCategoryKey(kategori);
  const text = label ?? kategori;

  const styles: Record<string, string> = {
    istimewa: "bg-[#f5f7fa] text-[#07080b] border-white/90 font-bold",
    baik: "bg-[#16a34a]/20 text-[#86efac] border-[#22c55e]/40 font-semibold",
    memadai: "bg-[#eab308]/20 text-[#fde047] border-[#facc15]/40 font-semibold",
    kurang: "bg-[#2b1d1d] text-[#fca5a5] border-[#5c2b2b] font-semibold",
  };

  const sizeClass = size === "md" ? "px-2.5 py-1 text-xs" : "px-2.5 py-0.5 text-[11px]";

  return (
    <span
      className={`inline-flex items-center rounded-full border whitespace-nowrap ${sizeClass} ${
        styles[key] ?? "bg-[#151922] text-[#d4d4d8] border-[rgba(255,255,255,0.1)]"
      }`}
    >
      {text}
    </span>
  );
}
