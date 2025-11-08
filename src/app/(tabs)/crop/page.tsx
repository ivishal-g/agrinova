// src/app/(tabs)/crop/page.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Leaf, DollarSign, TrendingUp } from "lucide-react";

export default function CropAdvisor() {
  const [result, setResult] = useState<any>(null);

  const recommend = () => {
    setResult({
      crop: "Wheat",
      yield: "4.2 tons/ha",
      profit: "₹42,000",
      reason: "Best for loamy soil + current monsoon forecast",
    });
  };

  return (
    <div className="p-6 pb-24 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <Leaf className="w-6 h-6 text-green-600" />
        Smart Crop Guru
      </h1>

      <div className="space-y-4">
        <div>
          <Label htmlFor="soil">Soil Type</Label>
          <Input id="soil" placeholder="e.g., Loamy, Black" />
        </div>
        <div>
          <Label htmlFor="area">Area (acres)</Label>
          <Input id="area" type="number" placeholder="5" />
        </div>
        <div>
          <Label htmlFor="budget">Budget (₹)</Label>
          <Input id="budget" type="number" placeholder="50000" />
        </div>

        <Button onClick={recommend} className="w-full bg-green-600 hover:bg-green-700">
          Get Best Crop
        </Button>
      </div>

      {result && (
        <Card className="mt-6 p-4 bg-green-50 border-green-200">
          <h3 className="font-bold text-green-800 flex items-center gap-2">
            Recommended: {result.crop}
          </h3>
          <p className="text-sm mt-2 flex items-center gap-1">
            <TrendingUp className="w-4 h-4" /> Yield: {result.yield}
          </p>
          <p className="text-sm flex items-center gap-1">
            <DollarSign className="w-4 h-4" /> Profit: {result.profit}
          </p>
          <p className="text-xs mt-2 text-green-700">{result.reason}</p>
        </Card>
      )}
    </div>
  );
}