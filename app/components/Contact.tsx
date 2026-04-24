import {
  PHONE,
  PHONE_HREF,
  EMAIL,
  ADDRESS,
  MAPS_URL,
  INSTAGRAM_URL,
  FACEBOOK_URL,
} from "../lib/constants";

export default function Contact() {
  return (
    <section id="contact" className="bg-transparent py-24 md:py-32 border-t border-[#1F232B]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-14 md:gap-20">

          {/* Left */}
          <div>
            <span className="text-[#C8A96A] text-xs tracking-[0.2em] uppercase font-medium">Find Us</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mt-3 mb-10 leading-tight">
              Contact
            </h2>

            <div className="space-y-8">
              <div>
                <div className="text-[#B0B3B8] text-[10px] uppercase tracking-[0.15em] mb-1.5">Address</div>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#C8A96A] transition-colors"
                >
                  {ADDRESS}
                </a>
              </div>

              <div>
                <div className="text-[#B0B3B8] text-[10px] uppercase tracking-[0.15em] mb-1.5">Phone</div>
                <a
                  href={PHONE_HREF}
                  className="text-white text-xl font-semibold hover:text-[#C8A96A] transition-colors"
                >
                  {PHONE}
                </a>
              </div>

              <div>
                <div className="text-[#B0B3B8] text-[10px] uppercase tracking-[0.15em] mb-1.5">Email</div>
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-white hover:text-[#C8A96A] transition-colors"
                >
                  {EMAIL}
                </a>
              </div>

              <div>
                <div className="text-[#B0B3B8] text-[10px] uppercase tracking-[0.15em] mb-2">Social</div>
                <div className="flex gap-5">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B0B3B8] hover:text-white transition-colors text-sm"
                  >
                    Instagram
                  </a>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B0B3B8] hover:text-white transition-colors text-sm"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Map placeholder */}
          <div className="rounded-2xl overflow-hidden bg-[#0F1115] border border-[#1F232B] min-h-[280px] md:min-h-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="w-11 h-11 rounded-full bg-[#1F232B] flex items-center justify-center">
              <svg width="18" height="22" viewBox="0 0 18 22" fill="none" aria-hidden>
                <path
                  d="M9 1C5.134 1 2 4.134 2 8c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7z"
                  stroke="#C8A96A"
                  strokeWidth="1.5"
                  fill="none"
                />
                <circle cx="9" cy="8" r="2.5" stroke="#C8A96A" strokeWidth="1.5" fill="none" />
              </svg>
            </div>
            <div>
              <p className="text-white text-sm font-medium">5/114 Elgin St</p>
              <p className="text-[#B0B3B8] text-sm mt-0.5">Carlton VIC 3053</p>
            </div>
            <a
              href="https://maps.google.com/?q=5/114+Elgin+St+Carlton+VIC+3053"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C8A96A] text-sm hover:underline"
            >
              Open in Google Maps →
            </a>
            <p className="text-[#B0B3B8]/40 text-xs mt-2">
              Interactive map embed available in the final build.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
