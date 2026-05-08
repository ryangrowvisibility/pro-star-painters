"use client";
import { useState, useEffect } from "react";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          scrolled
            ? "py-3 bg-[oklch(97.5%_0.004_250)]/95 backdrop-blur-md border-b border-[oklch(13%_0.015_240)]/8"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <a href="#" className="font-display text-lg font-semibold text-[oklch(13%_0.015_240)] tracking-tight">
            Pro-Star Painters
          </a>
          <div className="hidden md:flex items-center gap-8">
            {["Services", "Photos", "Reviews", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-body font-medium text-[oklch(45%_0.01_240)] hover:text-[oklch(13%_0.015_240)] transition-colors duration-200"
              >
                {item}
              </a>
            ))}
            <a
              href="tel:9053793487"
              className="group flex items-center gap-2 bg-[oklch(13%_0.015_240)] text-[oklch(97.5%_0.004_250)] rounded-full px-5 py-2.5 text-sm font-body font-semibold hover:bg-[oklch(50%_0.12_240)] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97]"
            >
              905-379-3487
              <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-px transition-transform duration-200">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 8L8 2M8 2H3M8 2V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </a>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span className={`block w-6 h-0.5 bg-[oklch(13%_0.015_240)] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[oklch(13%_0.015_240)] transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[oklch(13%_0.015_240)] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </nav>

      <div className={`fixed inset-0 z-40 bg-[oklch(97.5%_0.004_250)]/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        {["Services", "Photos", "Reviews", "Contact"].map((item, i) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
            className={`font-display text-4xl font-semibold text-[oklch(13%_0.015_240)] italic transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${menuOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
            style={{ transitionDelay: menuOpen ? `${i * 60 + 80}ms` : "0ms" }}
          >
            {item}
          </a>
        ))}
        <a
          href="tel:9053793487"
          onClick={() => setMenuOpen(false)}
          className={`mt-4 font-body font-semibold text-lg text-[oklch(50%_0.12_240)] transition-all duration-500 ${menuOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
          style={{ transitionDelay: menuOpen ? "320ms" : "0ms" }}
        >
          905-379-3487
        </a>
      </div>
    </>
  );
}
