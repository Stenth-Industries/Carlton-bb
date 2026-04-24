"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValue, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { FRESHA_URL } from "../lib/constants";

const NOISE_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const links = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const MagneticLink = ({ children, href }: { children: React.ReactNode; href: string }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { damping: 15, stiffness: 150 });
  const springY = useSpring(y, { damping: 15, stiffness: 150 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    x.set((e.clientX - (left + width / 2)) * 0.4);
    y.set((e.clientY - (top + height / 2)) * 0.4);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ x: springX, y: springY }}
      className="relative px-4 py-2 text-[11px] uppercase tracking-[0.2em] font-medium text-white/50 hover:text-[var(--color-gold)] transition-colors duration-300 block"
    >
      {children}
    </motion.a>
  );
};

export default function Nav() {
  const { scrollYProgress, scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const navScale = useTransform(scrollY, [0, 100], [1, 0.95]);
  const navY = useTransform(scrollY, [0, 100], [0, 6]);
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    return scrollY.on("change", (v) => setIsScrolled(v > 50));
  }, [scrollY]);

  return (
    <>
        <motion.nav
          style={{ scale: navScale, y: navY }}
          className={`fixed top-3 left-0 right-0 mx-auto w-fit z-50 flex items-center gap-4 md:gap-8 px-4 md:px-6 py-3 rounded-full border transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ${
            isScrolled
              ? "border-white/10 backdrop-blur-xl bg-[#050505]/60 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
              : "border-transparent bg-transparent"
          }`}
        >
          {/* Logo */}
          <motion.a
            href="#"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative z-10 flex items-center gap-3 pr-2 md:pr-4 border-r border-white/10"
          >
            <img
              src="/logo.png"
              alt="Carlton Barbers"
              className="h-8 md:h-9 w-auto object-contain brightness-0 invert opacity-90 hover:opacity-100 transition-all duration-300"
            />
          </motion.a>

          {/* Magnetic desktop links */}
          <div className="hidden md:flex items-center relative z-10">
            {links.map((l) => (
              <MagneticLink key={l.href} href={l.href}>
                {l.label}
              </MagneticLink>
            ))}
          </div>

          {/* CTA */}
          <motion.a
            href={FRESHA_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative z-10 group hidden md:flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-bold bg-[var(--color-gold)] text-black px-4 md:px-6 py-2 rounded-full overflow-hidden hover:shadow-[0_0_20px_rgba(200,169,106,0.4)] transition-all duration-500"
          >
            <span className="relative z-10">Book Now</span>
            <ArrowUpRight size={13} className="relative z-10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            <motion.div
              animate={{ x: ["100%", "-100%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
            />
          </motion.a>

          {/* Mobile toggle */}
          <button
            className="md:hidden relative z-10 text-white p-1"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>

          {/* Clipped layer: progress bar + noise (overflow-hidden keeps them inside the pill) */}
          <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none z-20">
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--color-gold)] shadow-[0_-4px_10px_rgba(200,169,106,0.4)] origin-left"
              style={{ scaleX }}
            />
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{ backgroundImage: NOISE_SVG }}
            />
          </div>
        </motion.nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#050505]/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8 px-6"
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 + 0.1 }}
                className="text-white font-serif text-4xl hover:text-[var(--color-gold)] transition-colors"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: links.length * 0.07 + 0.1 }}
              href={FRESHA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-2 bg-[var(--color-gold)] text-black font-bold px-8 py-4 rounded-full text-sm tracking-widest uppercase"
              onClick={() => setOpen(false)}
            >
              Book Now <ArrowUpRight size={15} />
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
