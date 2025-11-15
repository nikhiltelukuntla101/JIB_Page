import React from "react";
import Hero from "../components/Hero";
import MotionCard from "../components/MotionCard";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <Hero />

      <section className="max-w-7xl mx-auto px-6 py-8 grid md:grid-cols-3 gap-6">
        <MotionCard>
          <h3 className="font-semibold">Product Portfolio</h3>
          <p className="text-slate-300 mt-2">
            Wide catalogue across industries.
          </p>
          <Link to="/products" className="text-slate-200/90 mt-3 inline-block">
            View →
          </Link>
        </MotionCard>

        <MotionCard>
          <h3 className="font-semibold">Services</h3>
          <p className="text-slate-300 mt-2">
            Plug & Play, Logistics, Maintenance, Consulting.
          </p>
          <Link to="/services" className="text-slate-200/90 mt-3 inline-block">
            View →
          </Link>
        </MotionCard>

        <MotionCard>
          <h3 className="font-semibold">Why Us</h3>
          <p className="text-slate-300 mt-2">
            Reliable, scalable and enterprise-grade.
          </p>
          <Link to="/whyus" className="text-slate-200/90 mt-3 inline-block">
            Learn →
          </Link>
        </MotionCard>
      </section>
    </div>
  );
}
