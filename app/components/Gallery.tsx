"use client";

import { motion } from "framer-motion";
import { INSTAGRAM_URL } from "../lib/constants";

const photos = [
  { src: "/gallery/haircut-1.jpeg", alt: "Haircut", span: "col-span-2 row-span-2" },
  { src: "/gallery/haircut-2.jpeg", alt: "Fade", span: "col-span-1 row-span-1" },
  { src: "/gallery/haircut-3.jpeg", alt: "Beard trim", span: "col-span-1 row-span-1" },
  { src: "/gallery/haircut-4.jpeg", alt: "Style", span: "col-span-1 row-span-2" },
  { src: "/gallery/haircut-5.jpeg", alt: "Clean cut", span: "col-span-1 row-span-1" },
  { src: "/gallery/shop-ext-1.jpeg", alt: "Shop exterior", span: "col-span-2 row-span-1" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
};

export default function Gallery() {
  return (
    <section id="gallery" className="py-32 md:py-48 relative bg-transparent">
      <div className="w-full px-6 md:px-12 2xl:px-20">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[var(--color-gold)] text-xs tracking-[0.3em] uppercase font-medium">Portfolio</span>
            <h2 className="text-5xl md:text-6xl font-normal tracking-tight text-white mt-4 leading-tight">
              The Work.
            </h2>
          </motion.div>
          
          <motion.a
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-muted)] hover:text-white transition-colors text-sm shrink-0 group flex items-center gap-3 tracking-[0.2em] uppercase"
          >
            @carlton_barbers
            <span className="w-8 h-[1px] bg-white/20 group-hover:bg-white group-hover:w-12 transition-all duration-300"></span>
          </motion.a>
        </div>

        {/* Masonry-like Grid */}
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-6 space-y-4 md:space-y-6"
        >
          {photos.map((p, i) => (
            <motion.div 
              variants={item}
              key={i} 
              className="relative overflow-hidden group break-inside-avoid rounded-2xl"
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <img
                src={p.src}
                alt={p.alt}
                className="w-full h-auto object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                loading="lazy"
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 flex justify-center"
        >
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white border border-white/20 px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300"
          >
            View More on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
