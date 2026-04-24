"use client";

import { motion } from "framer-motion";
import { FRESHA_URL, PHONE, PHONE_HREF, ADDRESS, MAPS_URL } from "../lib/constants";
import { ArrowRight } from "lucide-react";

const perks = [
  { label: "Walk-ins welcome", sub: "No booking required" },
  { label: "No membership", sub: "Pay per visit" },
  { label: "5★ rated", sub: "Carlton locals" },
];

export default function BookingCTA() {
  return (
    <section className="py-20 md:py-28 bg-transparent w-full px-6 md:px-12 2xl:px-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full border border-white/[0.08] overflow-hidden"
      >

        {/* Main split */}
        <div className="flex flex-col lg:flex-row">

          {/* Left: content */}
          <div className="flex-1 p-8 md:p-12 xl:p-16 flex flex-col justify-between gap-10">

            {/* Top: headline + copy */}
            <div>
              <span className="text-[var(--color-gold)] text-[10px] font-medium tracking-[0.3em] uppercase">Book Online</span>
              <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-normal tracking-tight text-white leading-[0.95]">
                Book Your<br />Next Cut.
              </h2>
              <p className="mt-5 text-[var(--color-muted)] text-sm md:text-base leading-relaxed max-w-[38ch] font-light">
                Walk in or lock in your spot via Fresha. No membership, no fuss — just a good cut in Carlton.
              </p>
            </div>

            {/* Middle: buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={FRESHA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 bg-[var(--color-gold)] hover:bg-[#d4b87a] text-black px-6 py-4 transition-colors duration-200"
              >
                <div className="flex flex-col">
                  <span className="font-bold text-xs tracking-[0.2em] uppercase leading-none">Book Now</span>
                  <span className="text-[10px] tracking-wider opacity-70 mt-0.5">Via Fresha</span>
                </div>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform shrink-0" />
              </a>
              <a
                href={PHONE_HREF}
                className="flex items-center justify-center border border-white/10 text-[var(--color-muted)] hover:text-white hover:border-white/25 px-6 py-4 text-xs tracking-[0.15em] uppercase transition-all duration-200"
              >
                {PHONE}
              </a>
            </div>

            {/* Bottom: 3 perks */}
            <div className="grid grid-cols-3 border-t border-white/[0.06] pt-6 gap-4">
              {perks.map((p, i) => (
                <div key={i}>
                  <div className="text-white text-xs font-medium">{p.label}</div>
                  <div className="text-[var(--color-muted)] text-[11px] mt-0.5 font-light">{p.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: image */}
          <div className="lg:w-[44%] shrink-0 min-h-[260px] lg:min-h-0 relative border-t lg:border-t-0 lg:border-l border-white/[0.08] overflow-hidden">
            <img
              src="/booking-image.png"
              alt="Carlton Barbers"
              className="absolute inset-0 w-full h-full object-cover object-center grayscale-[20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
          </div>
        </div>

        {/* Footer strip */}
        <div className="border-t border-white/[0.06] px-8 md:px-12 xl:px-16 py-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 bg-white/[0.02]">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-muted)] text-xs hover:text-white transition-colors"
          >
            {ADDRESS}
          </a>
          <div className="hidden sm:block w-px h-3.5 bg-white/10" />
          <span className="text-[var(--color-muted)] text-xs">Tue – Thu 11AM–6PM &nbsp;·&nbsp; Fri 10AM–6PM &nbsp;·&nbsp; Sat–Sun 10/11AM–5PM</span>
          <div className="hidden sm:block w-px h-3.5 bg-white/10" />
          <span className="text-[var(--color-muted)]/50 text-xs">Monday closed</span>
        </div>

      </motion.div>
    </section>
  );
}
