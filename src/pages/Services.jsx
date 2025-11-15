import React from "react";
import MotionCard from "../components/MotionCard";

const services = [
  "Plug & Play Setup",
  "Logistics Service",
  "Maintenance & Equipment Service",
  "Consulting Service",
];

export default function Services() {
  return (
    <div className="max-w-5xl mx-auto px-6 pt-32 pb-12">
      <h2 className="text-2xl font-bold mb-6">Services</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {services.map((s) => (
          <MotionCard key={s} className="h-36">
            <div className="font-semibold">{s}</div>
            <div className="text-slate-300 text-sm mt-2">
              Detailed placeholder about {s}.
            </div>
          </MotionCard>
        ))}
      </div>
    </div>
  );
}
