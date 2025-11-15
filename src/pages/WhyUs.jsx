import React from "react";
import MotionCard from "../components/MotionCard";

export default function WhyUs() {
  return (
    <div className="max-w-5xl mx-auto px-6 pt-32 pb-12 grid md:grid-cols-2 gap-6">
      <MotionCard>
        <h3 className="font-semibold">Trusted & Reliable</h3>
        <p className="text-slate-300 mt-2">
          End-to-end supply chain and timely delivery.
        </p>
      </MotionCard>
      <MotionCard>
        <h3 className="font-semibold">Scalable & Affordable</h3>
        <p className="text-slate-300 mt-2">
          Flexible pricing and enterprise features.
        </p>
      </MotionCard>
    </div>
  );
}
