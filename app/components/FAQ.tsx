"use client";
import { useState } from "react";

const faqs = [
  {
    q: "What areas do you serve?",
    a: "Pro-Star Painters serves the Hamilton area, including surrounding communities. Call us at 905-379-3487 to confirm we cover your address — we're happy to check.",
  },
  {
    q: "Do you offer free estimates?",
    a: "Yes, we provide free estimates with no obligation. We assess the scope, discuss your preferences, and give you a clear price before any work begins.",
  },
  {
    q: "What types of painting do you do?",
    a: "We specialize in interior and exterior residential painting — from single rooms to complete home repaints. We also do staging work for realtors looking to prepare properties for sale.",
  },
  {
    q: "Why do realtors recommend Pro-Star?",
    a: "Realtors refer us because we deliver quality work on deadline. Staging timelines are tight, and a home needs to look its best before it goes to market. We understand that and work accordingly.",
  },
  {
    q: "How long does a typical painting project take?",
    a: "A single room typically takes one day. Full interiors or exterior projects depend on scope — we give you a clear timeline with your estimate so there are no surprises.",
  },
  {
    q: "What are your hours?",
    a: "We're available until 8pm. Call us at 905-379-3487 or reach out to discuss your project — we'll work with your schedule.",
  },
  {
    q: "What makes Pro-Star different?",
    a: "Attention to detail and quality workmanship — that's what our clients say, and it's what we aim for on every job. We don't cut corners on prep, and we care about how the finished result looks.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className={`border rounded-2xl overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            open === i
              ? "border-[oklch(50%_0.12_240)]/40 bg-[oklch(50%_0.12_240)]/5"
              : "border-[oklch(13%_0.015_240)]/10 bg-white"
          }`}
        >
          <button
            className="w-full flex items-center justify-between text-left px-6 py-5 gap-4 group"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span className={`font-body font-semibold text-base transition-colors duration-200 ${open === i ? "text-[oklch(50%_0.12_240)]" : "text-[oklch(13%_0.015_240)] group-hover:text-[oklch(50%_0.12_240)]"}`}>
              {faq.q}
            </span>
            <span className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 ${open === i ? "bg-[oklch(50%_0.12_240)] border-transparent rotate-45" : "border-[oklch(13%_0.015_240)]/20"}`}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 2V10M2 6H10" stroke={open === i ? "white" : "currentColor"} strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </span>
          </button>
          <div className={`overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] ${open === i ? "max-h-64" : "max-h-0"}`}>
            <p className="px-6 pb-5 font-body text-sm text-[oklch(45%_0.01_240)] leading-relaxed">
              {faq.a}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
