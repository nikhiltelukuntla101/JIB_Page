import React from "react";

export default function Footer() {
  return (
    <footer className="mt-10">
      <div className="max-w-7xl mx-auto p-6 text-sm text-slate-300 flex justify-between items-center">
        <div>© {new Date().getFullYear()} JIB Group</div>
        <div className="space-x-4">
          <a className="hover:underline">Privacy</a>
          <a className="hover:underline">Terms</a>
        </div>
      </div>
    </footer>
  );
}
