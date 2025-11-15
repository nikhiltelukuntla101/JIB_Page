import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-36 pb-8">
      <div className="hero-gradient glass p-8 grid md:grid-cols-2 gap-6 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-4xl sm:text-5xl font-bold"
          >
            Modern Business Solutions that Scale
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-4 text-slate-200 max-w-xl"
          >
            We provide integrated product and services portfolio combined with
            logistics and consulting — built for enterprises and SMBs.
          </motion.p>

          <div className="mt-6 flex gap-3">
            <Link
              to="/products"
              className="px-4 py-2 bg-brand rounded-md shadow-sm"
            >
              Explore Products
            </Link>
            <Link
              to="/contact"
              className="px-4 py-2 border border-white/6 rounded-md"
            >
              Contact Sales
            </Link>
          </div>
        </div>

        <div>
          <motion.div
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.18 }}
            className="glass p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-slate-300">Trusted By</div>
                <div className="font-semibold">
                  Manufacturing • Retail • Logistics
                </div>
              </div>
              <div className="text-sm text-slate-400">Since 2020</div>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="glass p-3 lift">24–48h Delivery</div>
              <div className="glass p-3 lift">24/7 Support</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
