"use client";

import { FRESHA_URL } from "../lib/constants";

export default function FloatingBook() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden pointer-events-none">
      <div className="bg-[#050505]/90 backdrop-blur-xl border-t border-white/[0.03] px-6 py-4 pointer-events-auto">
        <a
          href={FRESHA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-[var(--color-gold)] text-black font-medium py-4 rounded-none text-xs tracking-widest uppercase active:scale-[0.98] transition-transform"
        >
          Book Appointment
        </a>
      </div>
    </div>
  );
}
