// src/components/ui/bottom-nav.tsx
"use client";

import { Home, Stethoscope, TrendingUp } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function BottomNav() {
  const pathname = usePathname();

  const tabs = [
    { href: "/crop", icon: Home, label: "Crop" },
    { href: "/doctor", icon: Stethoscope, label: "Doctor" },
    { href: "/market", icon: TrendingUp, label: "Market" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <div className="flex justify-around py-2">
        {tabs.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center p-3 rounded-lg transition-all ${
              pathname.startsWith(href)
                ? "text-green-600 bg-green-50"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Icon className="w-6 h-6" />
            <span className="text-xs mt-1">{label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}