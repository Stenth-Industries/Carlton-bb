"use client";

import { motion } from "framer-motion";
import {
  FRESHA_URL, INSTAGRAM_URL, FACEBOOK_URL,
  PHONE_HREF, PHONE, ADDRESS, MAPS_URL, EMAIL,
} from "../lib/constants";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const hours = [
  { day: "Monday", hours: "Closed", closed: true },
  { day: "Tue – Thu", hours: "11:00 – 18:00", closed: false },
  { day: "Friday", hours: "10:00 – 18:00", closed: false },
  { day: "Saturday", hours: "10:00 – 17:00", closed: false },
  { day: "Sunday", hours: "11:00 – 17:00", closed: false },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pb-28 md:pb-0">

      {/* Top ornament rule */}
      <div className="flex items-center">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[var(--color-gold)]/20" />
        <div className="px-5 text-[var(--color-gold)]/30 text-[10px] select-none">◆</div>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[var(--color-gold)]/20" />
      </div>

      {/* Brand masthead */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="text-center py-16 md:py-24 px-6 border-b border-white/[0.04]"
      >
        <img
          src="/logo.png"
          alt="Carlton Barbers"
          className="h-24 md:h-40 w-auto object-contain brightness-0 invert opacity-40 mx-auto mb-12"
        />

        {/* Wordmark */}
        <div className="flex flex-col items-center gap-5">
          <h2 className="font-serif text-[clamp(2rem,4vw,6rem)] text-white/70 leading-none tracking-[0.06em] uppercase">
            Carlton
          </h2>
          <div className="flex items-center gap-0 w-full max-w-2xl mx-auto">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[var(--color-gold)]/30" />
            <div className="flex items-center gap-3 px-6">
              <div className="w-1 h-1 rounded-full bg-[var(--color-gold)]/40" />
              <span className="font-serif text-[var(--color-gold)]/55 text-base tracking-[0.65em] uppercase font-light">
                Barbers
              </span>
              <div className="w-1 h-1 rounded-full bg-[var(--color-gold)]/40" />
            </div>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[var(--color-gold)]/30" />
          </div>
        </div>

        <p className="text-[var(--color-muted)]/35 text-[10px] tracking-[0.45em] uppercase mt-8 font-light">
          Neighbourhood Barbershop &nbsp;·&nbsp; Carlton VIC 3053
        </p>
      </motion.div>

      {/* Info grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border-b border-white/[0.04]">

        {/* Navigate */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="px-8 md:px-14 py-10 sm:border-r border-white/[0.04] flex flex-col gap-3.5"
        >
          <span className="text-[var(--color-gold)]/70 text-[9px] tracking-[0.4em] uppercase mb-1">Navigate</span>
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group flex items-center gap-2 text-white/30 hover:text-white/70 transition-colors duration-200 text-sm font-light w-fit"
            >
              <span className="w-0 group-hover:w-2.5 h-px bg-[var(--color-gold)]/60 transition-all duration-300 shrink-0" />
              {l.label}
            </a>
          ))}
        </motion.div>

        {/* Hours */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="px-8 md:px-14 py-10 sm:border-r border-white/[0.04] flex flex-col gap-2.5"
        >
          <span className="text-[var(--color-gold)]/70 text-[9px] tracking-[0.4em] uppercase mb-1">Hours</span>
          {hours.map((h) => (
            <div key={h.day} className="flex items-baseline justify-between gap-6 text-sm">
              <span className={`font-light ${h.closed ? "text-white/15" : "text-white/35"}`}>{h.day}</span>
              <span className={`tabular-nums font-light ${h.closed ? "text-white/10" : "text-white/45"}`}>{h.hours}</span>
            </div>
          ))}
        </motion.div>

        {/* Contact + socials */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="px-8 md:px-14 py-10 flex flex-col justify-between gap-8"
        >
          <div className="flex flex-col gap-3.5">
            <span className="text-[var(--color-gold)]/70 text-[9px] tracking-[0.4em] uppercase mb-1">Contact</span>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer"
              className="text-white/30 hover:text-white/70 transition-colors text-sm font-light leading-relaxed">
              {ADDRESS}
            </a>
            <a href={PHONE_HREF}
              className="text-white/30 hover:text-white/70 transition-colors text-sm font-light">
              {PHONE}
            </a>
            <a href={`mailto:${EMAIL}`}
              className="text-white/30 hover:text-white/70 transition-colors text-sm font-light">
              {EMAIL}
            </a>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="text-[var(--color-gold)]/70 text-[9px] tracking-[0.4em] uppercase">Follow</span>
            <div className="flex items-center gap-5">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
                className="text-white/25 hover:text-white/60 transition-colors text-xs uppercase tracking-[0.2em] font-light">
                Instagram
              </a>
              <div className="w-px h-3 bg-white/10" />
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer"
                className="text-white/25 hover:text-white/60 transition-colors text-xs uppercase tracking-[0.2em] font-light">
                Facebook
              </a>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Bottom bar */}
      <div className="px-8 md:px-14 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-white/15 text-[10px] uppercase tracking-[0.25em] font-light">
          © {new Date().getFullYear()} Carlton Barbers. All rights reserved.
        </p>
        <a
          href={FRESHA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-black text-[10px] font-bold uppercase tracking-[0.25em] px-5 py-2.5 transition-colors duration-200"
        >
          Book Now
          <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>

      {/* Watermark */}
      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 -translate-x-1/2 font-serif text-[20vw] text-white/[0.012] whitespace-nowrap pointer-events-none select-none leading-none"
      >
        CARLTON
      </div>

    </footer>
  );
}
