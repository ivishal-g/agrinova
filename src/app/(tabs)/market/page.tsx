// src/app/(tabs)/market/page.tsx
"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from "recharts";
import { TrendingUp } from "lucide-react";

const priceData = [
  { day: "Mon", price: 2400 },
  { day: "Tue", price: 2550 },
  { day: "Wed", price: 2500 },
  { day: "Thu", price: 2700 },
  { day: "Today", price: 2800 },
];

export default function MarketGenie() {
  return (
    <div className="p-6 pb-24 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <TrendingUp className="w-6 h-6 text-green-600" />
        Market Genie
      </h1>

      <Card className="p-5">
        <div className="flex justify-between items-start mb-3">
          <div>
            <p className="text-sm text-gray-600">Wheat - Indore Mandi</p>
            <p className="text-3xl font-bold text-green-600">₹2,800</p>
            <Badge className="bg-green-100 text-green-700">+₹100 today</Badge>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={priceData}>
            <XAxis dataKey="day" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Line type="monotone" dataKey="price" stroke="#22c55e" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}