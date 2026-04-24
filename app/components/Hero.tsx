"use client";

import { motion } from "framer-motion";
import { FRESHA_URL } from "../lib/constants";
import { Calendar, ArrowRight, Scissors, Clock, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] overflow-hidden bg-transparent flex flex-col justify-end">
      {/* Background image is handled globally via bg.png on body, 
          but user specifically asked to use hero.png for hero. */}
      <motion.img
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        src="/hero.png"
        alt="Carlton Barbers hero"
        className="absolute inset-0 w-full h-full object-cover object-center"
        fetchPriority="high"
      />

      {/* Dark gradient overlays for readability over hero.png */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20" />

      {/* SVG Filter for Distressed Text Texture */}
      <svg className="hidden">
        <filter id="distress">
          {/* Using different x and y frequencies creates slightly vertical scratch-like flakes */}
          <feTurbulence type="fractalNoise" baseFrequency="0.04 0.08" numOctaves="4" result="noise" />
          <feColorMatrix type="matrix" values="
            1 0 0 0 0
            0 1 0 0 0
            0 0 1 0 0
            50 0 0 0 -15.8
          " in="noise" result="mask" />
          <feComposite operator="in" in="SourceGraphic" in2="mask" />
        </filter>
      </svg>

      {/* Large decorative logo — bottom right watermark */}
      <motion.img
        src="/logo.png"
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, delay: 0.6, ease: "easeOut" }}
        className="absolute bottom-[80px] right-[-20px] md:right-0 w-[156px] md:w-[192px] object-contain brightness-0 invert opacity-[0.07] pointer-events-none select-none z-[1]"
      />

      {/* Content */}
      <div className="relative z-10 w-full pt-32 pb-16 flex-1 flex items-center">
        <div className="w-full px-6 md:px-12 2xl:px-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[#C8A96A] text-sm tracking-[0.15em] uppercase font-semibold mb-3"
            >
              CARLTON'S NEIGHBOURHOOD BARBER
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-[2rem] sm:text-[2.8rem] md:text-[4.5rem] lg:text-[5.5rem] font-normal tracking-wide text-white leading-[0.95] font-['var(--font-anton)'] uppercase text-shadow-sm"
              style={{ filter: "url(#distress)" }}
            >
              SHARP CUTS.<br />GOOD VIBES.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="w-16 h-[2px] bg-[#C8A96A] mt-6 origin-left"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-white/90 text-lg md:text-xl mt-6 max-w-lg leading-relaxed font-light"
            >
              Quality cuts, relaxed atmosphere and friendly service.<br className="hidden md:block" />
              Book online in seconds and walk out feeling your best.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <a
                href={FRESHA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#C8A96A] text-[#111111] font-semibold px-6 py-4 hover:bg-[#d4b87a] transition-all flex items-center gap-4 group w-full sm:w-auto sm:min-w-[220px]"
              >
                <Calendar className="w-6 h-6 text-[#111111]/80" strokeWidth={1.5} />
                <div className="flex flex-col text-left">
                  <span className="text-sm tracking-widest uppercase font-bold">BOOK NOW</span>
                  <span className="text-[10px] tracking-wider uppercase opacity-80 font-semibold">VIA FRESHA</span>
                </div>
              </a>
              <a
                href="#services"
                className="border border-white/20 text-white px-8 py-4 hover:bg-white/5 transition-all flex items-center justify-between gap-6 w-full sm:w-auto sm:min-w-[220px]"
              >
                <span className="text-sm tracking-widest uppercase font-semibold">VIEW SERVICES</span>
                <ArrowRight className="w-5 h-5 text-white/50" strokeWidth={1.5} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="w-full border-t border-white/10 bg-black/40 backdrop-blur-sm relative z-10"
      >
        <div className="w-full px-6 md:px-12 2xl:px-20 py-5 grid grid-cols-2 md:flex md:flex-row flex-wrap items-start md:items-center justify-between gap-5 md:gap-4 text-sm">

          <div className="flex items-center gap-4 col-span-2 md:min-w-[250px]">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full border-2 border-[#111111] bg-zinc-800 overflow-hidden"><img src="/gallery/haircut-1.jpeg" className="w-full h-full object-cover" /></div>
              <div className="w-10 h-10 rounded-full border-2 border-[#111111] bg-zinc-800 overflow-hidden"><img src="/gallery/haircut-2.jpeg" className="w-full h-full object-cover" /></div>
              <div className="w-10 h-10 rounded-full border-2 border-[#111111] bg-zinc-800 overflow-hidden"><img src="/gallery/haircut-3.jpeg" className="w-full h-full object-cover" /></div>
              <div className="w-10 h-10 rounded-full border-2 border-[#111111] bg-zinc-800 overflow-hidden"><img src="/gallery/haircut-4.jpeg" className="w-full h-full object-cover" /></div>
            </div>
            <div>
              <div className="text-white font-semibold flex items-center gap-1">
                <span className="text-[#C8A96A] text-lg leading-none">★★★★★</span> <span className="text-sm">4.8</span>
              </div>
              <div className="text-white/50 text-xs">Rated by our locals on Google</div>
            </div>
          </div>

          <div className="flex items-center gap-3 md:border-l border-white/10 md:pl-8 md:flex-1">
            <Scissors className="w-5 h-5 text-[#C8A96A] shrink-0" strokeWidth={1.5} />
            <div>
              <div className="text-white font-semibold text-xs tracking-wider uppercase">EXPERT CUTS</div>
              <div className="text-white/50 text-xs">All styles. All ages.</div>
            </div>
          </div>

          <div className="flex items-center gap-3 md:border-l border-white/10 md:pl-8 md:flex-1">
            <Clock className="w-5 h-5 text-[#C8A96A] shrink-0" strokeWidth={1.5} />
            <div>
              <div className="text-white font-semibold text-xs tracking-wider uppercase">EASY BOOKING</div>
              <div className="text-white/50 text-xs">Online in seconds.</div>
            </div>
          </div>

          <div className="flex items-center gap-3 md:border-l border-white/10 md:pl-8 md:flex-1">
            <MapPin className="w-5 h-5 text-[#C8A96A] shrink-0" strokeWidth={1.5} />
            <div>
              <div className="text-white font-semibold text-xs tracking-wider uppercase">LOCAL & PROUD</div>
              <div className="text-white/50 text-xs">5/114 Elgin St, Carlton</div>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
