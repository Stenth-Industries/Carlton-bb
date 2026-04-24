"use client";

import { motion } from "framer-motion";

// Hardcoded Google 5-star reviews to populate the marquee. 
const googleReviews = [
  {
    name: "James R.",
    rating: 5,
    text: "Been coming here since Matt opened. Consistent every single time — clean fade, tight lines. Exactly what a local barber should be.",
    date: "4 weeks ago",
    detail: "Project Manager, Windmill Developments"
  },
  {
    name: "Dex Okafor",
    rating: 5,
    text: "Hard to find somewhere that doesn't rush you. Matt takes his time, the chat's good, and the price is genuinely fair. Won't be going anywhere else.",
    date: "6 weeks ago",
    detail: "Carlton Local"
  },
  {
    name: "Flynn Carew",
    rating: 5,
    text: "Walked in on Saturday without a booking and was seen within 20 minutes. Fresh cut, relaxed atmosphere. I've switched barbers constantly for years — this one's a regular.",
    date: "2 months ago",
    detail: "Student, Melbourne Uni"
  },
  {
    name: "Marcus T.",
    rating: 5,
    text: "Absolute top tier service. Best fade in Carlton hands down. The attention to detail is next level. Highly recommend to anyone looking for a reliable cut.",
    date: "1 week ago",
    detail: "Creative Director"
  },
  {
    name: "Liam O.",
    rating: 5,
    text: "Great atmosphere, great music, and a genuinely perfect haircut. Found my new spot. The online booking makes it completely effortless.",
    date: "3 months ago",
    detail: "Resident"
  },
  {
    name: "Sam V.",
    rating: 5,
    text: "Always a great experience. Quick, professional, and you walk out looking fresh every time. They really know how to handle different hair types.",
    date: "2 weeks ago",
    detail: "Business Owner"
  }
];

// Duplicate the array to ensure seamless infinite scrolling
const marqueeRow1 = [...googleReviews, ...googleReviews];
// Shuffle or offset the second row so it doesn't look identical vertically
const marqueeRow2 = [...googleReviews.slice(3), ...googleReviews.slice(0, 3), ...googleReviews.slice(3), ...googleReviews.slice(0, 3)];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1 mb-4" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 12 12" fill="var(--color-gold)" aria-hidden>
          <path d="M6 0l1.35 2.76 3.06.44-2.22 2.16.52 3.04L6 7 3.29 8.4l.52-3.04L1.59 3.2l3.06-.44L6 0z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 overflow-hidden bg-transparent border-y border-white/[0.03]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full px-6 md:px-12 2xl:px-20 mb-14 flex flex-col md:flex-row md:items-end justify-between gap-10"
      >
        <div>
          <span className="text-[var(--color-gold)] text-xs tracking-[0.3em] uppercase font-medium">Google Reviews</span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-normal font-serif tracking-tight text-white mt-4 leading-tight">
            The Word.
          </h2>
        </div>
      </motion.div>

      <div className="space-y-6">
        {/* Row 1: Left to Right (Scroll Right) */}
        <div 
          className="flex animate-scroll-right whitespace-nowrap w-[200%]" 
          style={{ willChange: 'transform' }}
        >
          {marqueeRow1.map((r, i) => (
            <div 
              key={i} 
              className="shrink-0 w-[85vw] sm:w-[340px] md:w-[380px] mx-3 bg-[#111111]/80 backdrop-blur-sm border border-white/[0.05] rounded-[1.5rem] p-6 md:p-8 whitespace-normal inline-flex flex-col hover:bg-[#151515]/90 transition-colors duration-300"
            >
              <Stars count={r.rating} />
              <p className="text-white/70 text-[15px] leading-relaxed mb-8 flex-1 font-light">
                "{r.text}"
              </p>
              <div>
                <p className="text-white font-semibold text-sm tracking-wide">{r.name}</p>
                <p className="text-white/40 text-xs mt-1">{r.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2: Right to Left (Scroll Left) */}
        <div 
          className="flex animate-scroll-left whitespace-nowrap w-[200%]" 
          style={{ willChange: 'transform' }}
        >
          {marqueeRow2.map((r, i) => (
            <div 
              key={i} 
              className="shrink-0 w-[85vw] sm:w-[340px] md:w-[380px] mx-3 bg-[#111111]/80 backdrop-blur-sm border border-white/[0.05] rounded-[1.5rem] p-6 md:p-8 whitespace-normal inline-flex flex-col hover:bg-[#151515]/90 transition-colors duration-300"
            >
              <Stars count={r.rating} />
              <p className="text-white/70 text-[15px] leading-relaxed mb-8 flex-1 font-light">
                "{r.text}"
              </p>
              <div>
                <p className="text-white font-semibold text-sm tracking-wide">{r.name}</p>
                <p className="text-white/40 text-xs mt-1">{r.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
