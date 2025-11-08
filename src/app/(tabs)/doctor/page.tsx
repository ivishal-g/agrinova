// src/app/(tabs)/doctor/page.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, AlertCircle } from "lucide-react";

export default function PlantDoctor() {
  const [diagnosis, setDiagnosis] = useState<any>(null);

  const analyze = () => {
    setDiagnosis({
      disease: "Powdery Mildew",
      confidence: 94,
      cure: "Spray Neem oil + Sulfur every 7 days",
    });
  };

  return (
    <div className="p-6 pb-24 text-center max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">Plant Doctor AI</h1>

      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-64 h-64 mx-auto mb-6 flex items-center justify-center">
        <Camera className="w-12 h-12 text-gray-400" />
      </div>

      <Button variant="secondary" className="mb-4 w-full">
        Upload Leaf Photo
      </Button>
      <Button onClick={analyze} className="w-full bg-green-600 hover:bg-green-700">
        Diagnose Now
      </Button>

      {diagnosis && (
        <Card className="mt-6 p-4 bg-red-50 border-red-200">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <p className="font-bold text-red-700">Disease: {diagnosis.disease}</p>
          </div>
          <Badge variant="secondary">Confidence: {diagnosis.confidence}%</Badge>
          <p className="text-sm mt-3 font-medium">Cure:</p>
          <p className="text-sm">{diagnosis.cure}</p>
        </Card>
      )}
    </div>
  );
}