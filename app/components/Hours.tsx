"use client";

import { useEffect, useState } from "react";

import { FRESHA_URL } from "../lib/constants";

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

export default function Hours() {
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(DAY_NAMES[new Date().getDay()]);
  }, []);

  return (
    <section id="hours" className="bg-transparent py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-[5fr_7fr] gap-12 md:gap-20">

          <div>
            <span className="text-[#C8A96A] text-xs tracking-[0.2em] uppercase font-medium">Hours</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mt-3 leading-tight">
              Opening<br />Hours
            </h2>
            <p className="text-[#B0B3B8] text-sm mt-6 leading-relaxed max-w-[36ch]">
              Walk in or book ahead via Fresha. Most sessions available within the week.
            </p>
            <div className="mt-8">
              <a
                href={FRESHA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#C8A96A] text-[#0F1115] font-semibold px-6 py-3.5 rounded-full inline-block text-sm hover:bg-[#d4b87a] active:scale-[0.98] transition-all duration-150"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="border-t border-[#1F232B]">
            {HOURS.map((h) => {
              const isToday = h.day === today;
              return (
                <div
                  key={h.day}
                  className={`flex items-center justify-between py-4 border-b border-[#1F232B] ${
                    isToday ? "bg-[#151821]/60 -mx-3 px-3" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {isToday && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96A] shrink-0" />
                    )}
                    <span
                      className={`font-medium text-sm ${
                        isToday ? "text-white" : "text-[#B0B3B8]"
                      }`}
                    >
                      {h.day}
                    </span>
                    {isToday && (
                      <span className="text-[10px] text-[#C8A96A] bg-[#C8A96A]/10 px-2 py-0.5 rounded-full font-medium">
                        Today
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-sm ${
                      !h.open
                        ? "text-[#B0B3B8]/35"
                        : isToday
                        ? "text-white font-medium"
                        : "text-[#B0B3B8]"
                    }`}
                  >
                    {h.hours}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
