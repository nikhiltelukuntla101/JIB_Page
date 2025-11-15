import React from "react";
import { motion } from "framer-motion";

export default function MotionCard({ children, className = "" }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 280 }}
      className={`glass p-5 rounded-xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
