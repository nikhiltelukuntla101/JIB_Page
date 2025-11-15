import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [sent, setSent] = useState(false);
  function onSubmit(e) {
    e?.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  }

  return (
    <div className="max-w-3xl mx-auto px-6 pt-32 pb-12">
      <div className="glass p-6">
        <h2 className="text-2xl font-bold mb-3">Contact Us</h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <input className="input" placeholder="Your name" required />
          <input className="input" placeholder="Email" required />
          <textarea className="input h-32" placeholder="Message" required />
          <motion.button
            whileTap={{ scale: 0.98 }}
            className="px-5 py-2 bg-brand rounded"
            type="submit"
          >
            {sent ? "Sent ✓" : "Send Message"}
          </motion.button>
        </form>
      </div>
    </div>
  );
}
