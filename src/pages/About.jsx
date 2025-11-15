import React from "react";
import Accordion from "../components/Accordion";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 pt-32 pb-12 space-y-6">
      <h2 className="text-2xl font-bold">About Us</h2>
      <p className="text-slate-300">
        We are a solutions-driven company focused on delivering business value.
      </p>

      <Accordion title="Mission Statement">
        <p className="text-slate-300">
          Our mission is to deliver quality products and services that create
          measurable value for customers and partners.
        </p>
      </Accordion>

      <Accordion title="Unique Value Proposition">
        <p className="text-slate-300">
          We combine speed, reliability and tailored solutions to solve real
          business problems.
        </p>
      </Accordion>

      <Accordion title="Who We Are">
        <p className="text-slate-300">
          Cross-functional team in product, ops, and supply chain with deep
          industry experience.
        </p>
      </Accordion>
    </div>
  );
}
