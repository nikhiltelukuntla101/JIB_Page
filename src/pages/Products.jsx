import React from "react";
import MotionCard from "../components/MotionCard";
import { Link } from "react-router-dom";

const categories = [
  "Food & Beverages",
  "Fashion Cosmetics",
  "Kids Stationery",
  "Sports Goods",
  "Industrial Products",
  "Agriculture Machinery",
];

export default function Products() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-12">
      <h2 className="text-2xl font-bold mb-6">Product Portfolio</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {categories.map((c) => (
          <Link key={c} to={`/products/${encodeURIComponent(c)}`}>
            <MotionCard className="h-40 flex flex-col justify-between">
              <div className="text-slate-300">{c}</div>
              <div className="font-semibold">{c} Collection</div>
            </MotionCard>
          </Link>
        ))}
      </div>
    </div>
  );
}
