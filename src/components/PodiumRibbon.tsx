interface PodiumRibbonProps {
  variant: "gold" | "silver" | "bronze";
  className?: string;
}

const RIBBON_STYLES: Record<PodiumRibbonProps["variant"], { bg: string; text: string; border: string }> = {
  gold: {
    bg: "linear-gradient(180deg, #fbbf24 0%, #f59e0b 55%, #d97706 100%)",
    text: "#451a03",
    border: "rgba(253, 230, 138, 0.85)",
  },
  silver: {
    bg: "linear-gradient(180deg, #e4e4e7 0%, #a1a1aa 55%, #71717a 100%)",
    text: "#18181b",
    border: "rgba(244, 244, 245, 0.8)",
  },
  bronze: {
    bg: "linear-gradient(180deg, #d97706 0%, #b45309 55%, #92400e 100%)",
    text: "#fff7ed",
    border: "rgba(253, 186, 116, 0.75)",
  },
};

export function PodiumRibbon({ variant, className = "" }: PodiumRibbonProps) {
  const style = RIBBON_STYLES[variant];
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 top-0 z-30 w-[86px] -translate-x-1/2 ${className}`}
      style={{ height: "34px" }}
    >
      
    </div>
  );
}