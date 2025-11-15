import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const menuItems = [
  { to: "/about", label: "About" },
  { to: "/products", label: "Products", dropdown: true },
  { to: "/services", label: "Services" },
  { to: "/whyus", label: "Why Us" },
  { to: "/contact", label: "Contact" },
];

const productCategories = [
  "Food & Beverages",
  "Fashion Cosmetics",
  "Kids Stationery",
  "Sports Goods",
  "Industrial Products",
  "Agriculture Machinery",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);

  return (
    <header className="w-full fixed top-4 z-50 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass p-3">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/jiblogo.jpg"
            className="w-10 h-10 rounded-md object-cover shadow-lg"
            alt="logo"
          />
          <div className="hidden sm:block">
            <div className="text-white font-semibold">JIB Group</div>
            <div className="text-xs text-slate-300">Business & Solutions</div>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6 relative">
          {menuItems.map((m) => {
            if (!m.dropdown) {
              return (
                <motion.div
                  key={m.to}
                  whileHover={{ y: -3 }}
                  className="relative text-slate-100/90"
                >
                  <Link
                    to={m.to}
                    className="px-3 py-1 rounded hover:bg-white/5"
                  >
                    {m.label}
                  </Link>
                </motion.div>
              );
            }

            // DROPDOWN FOR PRODUCTS
            return (
              <div
                key={m.to}
                className="relative"
                onMouseEnter={() => setProductOpen(true)}
                onMouseLeave={() => setProductOpen(false)}
              >
                <motion.div whileHover={{ y: -3 }}>
                  <button className="px-3 py-1 rounded text-slate-100/90 hover:bg-white/5">
                    Products
                  </button>
                </motion.div>

                {/* Dropdown menu */}
                <AnimatePresence>
                  {productOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 mt-2 p-3 w-56 rounded-lg shadow-xl backdrop-blur-xl
bg-white/10 border border-white/20"
                    >
                      {productCategories.map((cat) => (
                        <Link
                          key={cat}
                          to={`/products/${encodeURIComponent(cat)}`}
                          className="block px-3 py-2 text-sm hover:bg-white/5 rounded"
                        >
                          {cat}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Mobile Toggler */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen((v) => !v)}
            className="p-2 glass rounded"
          >
            <svg
              className="w-6 h-6 text-slate-100"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="max-w-7xl mx-auto mt-2 px-2 md:hidden">
          <div className="glass p-3">
            {menuItems.map((m) => (
              <div key={m.to} className="mb-2">
                {m.dropdown ? (
                  <>
                    <button
                      onClick={() => setProductOpen((v) => !v)}
                      className="w-full text-left px-3 py-2 rounded hover:bg-white/5"
                    >
                      Products ▾
                    </button>

                    {/* Mobile dropdown */}
                    {productOpen && (
                      <div className="ml-3 mt-1">
                        {productCategories.map((cat) => (
                          <Link
                            key={cat}
                            to={`/products/${encodeURIComponent(cat)}`}
                            onClick={() => setOpen(false)}
                            className="block px-3 py-2 text-sm rounded hover:bg-white/5"
                          >
                            {cat}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={m.to}
                    onClick={() => setOpen(false)}
                    className="block px-3 py-2 rounded hover:bg-white/5"
                  >
                    {m.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
