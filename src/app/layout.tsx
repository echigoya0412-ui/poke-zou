import type { Metadata } from "next";
import "./globals.css";
import BottomNav from "@/components/nav/BottomNav";
import { PremiumProvider } from "@/context/PremiumContext";

export const metadata: Metadata = {
  title: "ポケ蔵 (Poke-Zou)",
  description: "Smart Fridge Manager & Recipe AI",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased pb-24 bg-gray-50 dark:bg-zinc-950 min-h-screen">
        <PremiumProvider>
          <main className="max-w-md mx-auto min-h-screen bg-white dark:bg-black shadow-2xl overflow-hidden relative">
            {/* Mobile container simulation */}
            {children}
          </main>
          <BottomNav />
        </PremiumProvider>
      </body>
    </html>
  );
}
