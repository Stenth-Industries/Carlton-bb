"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  PHONE,
  PHONE_HREF,
  EMAIL,
  ADDRESS,
  MAPS_URL,
  INSTAGRAM_URL,
  FACEBOOK_URL,
} from "../lib/constants";

const HOURS = [
  { day: "Monday", open: false, hours: "Closed" },
  { day: "Tuesday", open: true, hours: "11:00 AM – 6:00 PM" },
  { day: "Wednesday", open: true, hours: "11:00 AM – 6:00 PM" },
  { day: "Thursday", open: true, hours: "11:00 AM – 6:00 PM" },
  { day: "Friday", open: true, hours: "10:00 AM – 6:00 PM" },
  { day: "Saturday", open: true, hours: "10:00 AM – 5:00 PM" },
  { day: "Sunday", open: true, hours: "11:00 AM – 5:00 PM" },
];

const DAY_NAMES = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
];

export default function ContactSection() {
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(DAY_NAMES[new Date().getDay()]);
  }, []);

  return (
    <section id="contact" className="py-32 md:py-48 border-t border-white/[0.03] bg-transparent">
      <div className="w-full px-6 md:px-12 2xl:px-20">

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <span className="text-[var(--color-gold)] text-xs tracking-[0.3em] uppercase font-medium">Find Us</span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-normal font-serif tracking-tight text-white mt-4 leading-tight">
            Contact & Hours.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20">

          {/* Col 1: Contact details */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-10"
          >
            <div>
              <div className="text-[var(--color-gold)] text-[10px] uppercase tracking-[0.3em] mb-4">Address</div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-base font-light hover:text-[var(--color-gold)] transition-colors leading-relaxed"
              >
                {ADDRESS}
              </a>
            </div>

            <div>
              <div className="text-[var(--color-gold)] text-[10px] uppercase tracking-[0.3em] mb-4">Phone</div>
              <a
                href={PHONE_HREF}
                className="text-white font-serif text-2xl hover:text-[var(--color-gold)] transition-colors"
              >
                {PHONE}
              </a>
            </div>

            <div>
              <div className="text-[var(--color-gold)] text-[10px] uppercase tracking-[0.3em] mb-4">Email</div>
              <a
                href={`mailto:${EMAIL}`}
                className="text-white text-base font-light hover:text-[var(--color-gold)] transition-colors"
              >
                {EMAIL}
              </a>
            </div>

            <div>
              <div className="text-[var(--color-gold)] text-[10px] uppercase tracking-[0.3em] mb-4">Social</div>
              <div className="flex gap-6">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-muted)] hover:text-white transition-colors text-sm uppercase tracking-widest"
                >
                  Instagram
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-muted)] hover:text-white transition-colors text-sm uppercase tracking-widest"
                >
                  Facebook
                </a>
              </div>
            </div>
          </motion.div>

          {/* Col 2: Opening hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="text-[var(--color-gold)] text-[10px] uppercase tracking-[0.3em] mb-6">Opening Hours</div>
            <div className="space-y-0 border-t border-white/[0.03]">
              {HOURS.map((h) => {
                const isToday = h.day === today;
                return (
                  <div
                    key={h.day}
                    className={`flex items-center justify-between py-4 border-b border-white/[0.03] transition-colors ${
                      isToday ? "bg-white/[0.03] -mx-4 px-4" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {isToday && (
                        <span className="w-1.5 h-1.5 bg-[var(--color-gold)] shrink-0" />
                      )}
                      <span
                        className={`text-sm uppercase tracking-widest ${
                          isToday ? "text-white font-medium" : "text-[var(--color-muted)] font-light"
                        }`}
                      >
                        {h.day}
                      </span>
                    </div>
                    <span
                      className={`text-sm font-light ${
                        !h.open
                          ? "text-[var(--color-muted)]/50"
                          : isToday
                          ? "text-white"
                          : "text-[var(--color-muted)]"
                      }`}
                    >
                      {h.hours}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Col 3: Embedded Map */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-full h-[280px] sm:h-[340px] md:h-full min-h-[320px] relative overflow-hidden rounded-[1.5rem] border border-white/5"
          >
            <iframe
              title="Carlton Barbers Location"
              src="https://maps.google.com/maps?q=5/114%20Elgin%20St,%20Carlton%20VIC%203053&t=m&z=15&output=embed&iwloc=near"
              className="absolute inset-0 w-full h-full border-0"
              style={{ filter: "grayscale(100%) invert(90%) contrast(85%) hue-rotate(180deg)" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            {/* Inner shadow overlay for blending */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_40px_rgba(0,0,0,0.8)]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
