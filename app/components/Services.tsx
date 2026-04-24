"use client";

import { motion } from "framer-motion";
import { FRESHA_URL } from "../lib/constants";

const services = [
  {
    name: "Haircut",
    description: "Classic or modern cut, scissor or clipper finish.",
    price: null,
    highlight: false,
  },
  {
    name: "Student Haircut",
    description: "Same great cut — valid student ID required.",
    price: "$35",
    highlight: true,
  },
  {
    name: "Beard Trim",
    description: "Shape, line-up, and clean finish.",
    price: null,
    highlight: false,
  },
  {
    name: "Haircut + Beard",
    description: "Full service — hair and beard in one session.",
    price: null,
    highlight: false,
  },
  {
    name: "Kids Cut",
    description: "Under 12. Patient and friendly service.",
    price: null,
    highlight: false,
  },
  {
    name: "Hot Towel Shave",
    description: "Classic straight razor shave with hot towel prep.",
    price: null,
    highlight: false,
  },
  {
    name: "Head Shave",
    description: "Clean machine shave, full head.",
    price: null,
    highlight: false,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 md:py-48 relative border-t border-white/5 bg-transparent">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gradient-to-b from-[var(--color-gold)] to-transparent opacity-50"></div>
      
      <div className="w-full px-6 md:px-12 2xl:px-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center flex flex-col items-center"
        >
          <span className="text-[var(--color-gold)] text-xs tracking-[0.3em] uppercase font-medium">Menu</span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-normal tracking-tight text-white mt-4 leading-tight">
            Our Services.
          </h2>
          <p className="text-[var(--color-muted)] text-base mt-6 max-w-lg leading-relaxed font-light">
            Straight-forward services, executed with precision. No hidden extras.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {services.map((s, i) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              key={i} 
              className={`group flex flex-col sm:flex-row items-start sm:items-center justify-between py-8 border-b transition-colors duration-500 ${
                s.highlight ? "border-[var(--color-gold)]/30 hover:border-[var(--color-gold)]" : "border-white/10 hover:border-white/30"
              }`}
            >
              <div className="flex-1 pr-8">
                <div className={`font-serif text-3xl tracking-wide ${s.highlight ? "text-[var(--color-gold)]" : "text-white"}`}>
                  {s.name}
                </div>
                <div className="text-[var(--color-muted)] text-sm mt-2 leading-relaxed font-light uppercase tracking-widest">
                  {s.description}
                </div>
              </div>
              
              <div className="mt-4 sm:mt-0 flex items-center gap-6">
                {s.price ? (
                  <div className="text-white font-serif text-3xl shrink-0 group-hover:scale-110 transition-transform duration-500">{s.price}</div>
                ) : (
                  <div className="w-12 h-[1px] bg-white/20"></div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 flex flex-col items-center justify-center gap-8"
        >
          <a
            href={FRESHA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black bg-[var(--color-gold)] font-medium px-10 py-5 rounded-none text-sm hover:bg-white hover:text-black transition-all duration-300 tracking-widest uppercase text-center"
          >
            Book Your Service
          </a>
          <p className="text-[var(--color-muted)] text-xs tracking-[0.2em] uppercase">
            Full pricing confirmed upon booking.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
