"use client";

import { useEffect, useState } from "react";
import { MapPin, ArrowRight } from "lucide-react";
import { FRESHA_URL, MAPS_URL, ADDRESS } from "../lib/constants";

const SCHEDULE: Record<number, { open: number; close: number } | null> = {
  0: { open: 660, close: 1020 },  // Sun  11am–5pm
  1: null,                          // Mon  closed
  2: { open: 660, close: 1080 },  // Tue  11am–6pm
  3: { open: 660, close: 1080 },  // Wed  11am–6pm
  4: { open: 660, close: 1080 },  // Thu  11am–6pm
  5: { open: 600, close: 1080 },  // Fri  10am–6pm
  6: { open: 600, close: 1020 },  // Sat  10am–5pm
};

function fmtTime(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h > 12 ? h - 12 : h === 0 ? 12 : h;
  return `${h12}${m > 0 ? `:${String(m).padStart(2, "0")}` : ""} ${ampm}`;
}

function getStatus() {
  const now = new Date();
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const hours = SCHEDULE[day];

  if (!hours) return { isOpen: false, text: "Closed today" };
  if (mins >= hours.open && mins < hours.close)
    return { isOpen: true, text: `Open now · Closes ${fmtTime(hours.close)}` };
  if (mins < hours.open)
    return { isOpen: false, text: `Opens today at ${fmtTime(hours.open)}` };
  return { isOpen: false, text: "Closed for today" };
}

export default function QuickInfo() {
  const [status, setStatus] = useState<ReturnType<typeof getStatus> | null>(null);

  useEffect(() => {
    setStatus(getStatus());
  }, []);

  return (
    <div className="bg-[#151821] border-b border-[#1F232B]">
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-5 flex-wrap">
          {/* Live status dot */}
          <div className="flex items-center gap-2">
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                status?.isOpen ? "bg-emerald-400" : "bg-[#B0B3B8]/50"
              }`}
            />
            <span className="text-[#B0B3B8] text-sm">
              {status ? status.text : "Tue – Sun · Open most days"}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5">
            <MapPin size={12} className="text-[#B0B3B8]/60" strokeWidth={1.5} />
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B0B3B8] hover:text-white transition-colors text-sm"
            >
              {ADDRESS}
            </a>
          </div>
        </div>

        <a
          href={FRESHA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-[#C8A96A] text-sm font-semibold hover:gap-2.5 transition-all duration-200 w-fit"
        >
          Book your spot
          <ArrowRight size={13} strokeWidth={2} />
        </a>
      </div>
    </div>
  );
}
