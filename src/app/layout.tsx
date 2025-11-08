// src/app/layout.tsx
import type { Metadata } from "next";
import { BottomNav } from "@/components/ui/bottom-nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgriNova - Smart Farming",
  description: "AI-Powered Crop & Market Planner",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen pb-20">
        {children}
        <BottomNav />
      </body>
    </html>
  );
}