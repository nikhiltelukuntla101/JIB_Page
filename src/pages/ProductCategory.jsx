import React from "react";
import { useParams } from "react-router-dom";
import MotionCard from "../components/MotionCard";

export default function ProductCategory() {
  const { id } = useParams();
  const decoded = decodeURIComponent(id || "");
  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-12">
      <h2 className="text-2xl font-bold mb-3">{decoded}</h2>
      <p className="text-slate-300 mb-6">Placeholder items for {decoded}.</p>

      <div className="grid md:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <MotionCard key={i} className="h-44">
            <div className="font-semibold">
              {decoded} Item {i + 1}
            </div>
            <div className="text-slate-300 text-sm mt-2">
              Sample description — replace with real content.
            </div>
          </MotionCard>
        ))}
      </div>
    </div>
  );
}
