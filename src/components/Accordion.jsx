import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Accordion({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass p-4">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex justify-between items-center text-left"
      >
        <div className="font-semibold">{title}</div>
        <div>{open ? "−" : "+"}</div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
