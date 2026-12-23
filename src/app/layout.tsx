import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Setrum Labs — Rekap Nilai TKA XII TM A",
  description:
    "Pusat informasi & rekap nilai TKA kelas XII TM A: leaderboard, statistik mata pelajaran, dan rincian capaian nilai per murid.",
};

export const viewport: Viewport = {
  themeColor: "#07080b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body className="min-h-screen bg-[#07080b] text-[#f5f7fa] antialiased selection:bg-zinc-700 selection:text-white">
        {children}
      </body>
    </html>
  );
}
