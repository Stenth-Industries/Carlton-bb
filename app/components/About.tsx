"use client";

import { motion } from "framer-motion";
import { FRESHA_URL } from "../lib/constants";

const stats = [
  { value: "$35", label: "Student cuts" },
  { value: "Walk-in", label: "Always welcome" },
  { value: "Carlton", label: "VIC 3053" },
  { value: "6 days", label: "Tue – Sun" },
];

const points = [
  {
    label: "No rush",
    detail: "Matt takes time on every cut — no conveyor-belt scheduling.",
  },
  {
    label: "Locals welcome",
    detail: "Built for Carlton — students, residents, and regulars alike.",
  },
  {
    label: "Walk-ins welcome",
    detail: "No booking? Come in and we'll take care of you.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-32 md:py-48 border-y border-white/[0.03] overflow-hidden bg-transparent">
      <div className="w-full px-6 md:px-12 2xl:px-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: Image (New aesthetic) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative h-[360px] sm:h-[480px] md:h-[640px] lg:h-[800px] w-full group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent z-10"></div>
            <img 
              src="/gallery/shop-ext.jpeg" 
              alt="Carlton Barbers exterior" 
              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000"
            />
            {/* Minimalist stat box overlapping image */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute bottom-10 -right-4 md:-right-12 glass-panel p-8 z-20 hidden md:block max-w-[300px]"
            >
              <div className="text-[var(--color-gold)] font-serif text-5xl mb-2 tracking-tight">Est.</div>
              <div className="text-white text-xs uppercase tracking-widest leading-relaxed">Serving the Carlton community with precision and style.</div>
            </motion.div>
          </motion.div>

          {/* Right: Copy */}
          <div className="space-y-12 lg:pl-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[var(--color-gold)] text-xs tracking-[0.3em] uppercase font-medium">The Heritage</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-white mt-6 leading-[1.1]">
                Your Neighbourhood<br />Barber.
              </h2>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[var(--color-muted)] text-lg leading-relaxed font-light"
            >
              Carlton Barbers is a neighbourhood spot built around solid cuts, relaxed energy, and genuine service. Whether you're a uni student, a local resident, or just after a fresh trim — simple, clean, and always welcoming.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8 pt-8 border-t border-white/10"
            >
              {points.map((p, i) => (
                <div key={i} className="flex gap-6 items-start group">
                  <div className="text-[var(--color-gold)] font-serif text-2xl mt-[-4px]">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <div className="text-white font-serif text-2xl tracking-wide group-hover:text-[var(--color-gold)] transition-colors">{p.label}</div>
                    <div className="text-[var(--color-muted)] text-sm mt-2 leading-relaxed font-light">{p.detail}</div>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="pt-8"
            >
              <a
                href={FRESHA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-white/20 text-white font-medium px-8 py-4 rounded-none text-sm hover:bg-white hover:text-black transition-all duration-300 tracking-widest uppercase"
              >
                Book online via Fresha
              </a>
            </motion.div>

            {/* Mobile Stats grid (hidden on large screens to keep it clean) */}
            <div className="grid grid-cols-2 gap-4 lg:hidden pt-8 border-t border-white/10">
              {stats.map((s, i) => (
                <div key={i} className="glass-panel p-6 flex flex-col gap-2 border-l-2 border-l-[var(--color-gold)]">
                  <div className="text-3xl font-serif text-white tracking-tight">{s.value}</div>
                  <div className="text-[var(--color-muted)] text-xs uppercase tracking-[0.2em]">{s.label}</div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
