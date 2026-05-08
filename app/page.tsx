import Image from "next/image";
import NavBar from "./components/NavBar";
import ScrollReveal from "./components/ScrollReveal";
import FAQ from "./components/FAQ";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Pro-Star Painters",
            description:
              "Professional interior and exterior residential painting in Hamilton. Referred by realtors for staging work. 5-star rated.",
            telephone: "905-379-3487",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Hamilton",
              addressRegion: "ON",
              addressCountry: "CA",
            },
            areaServed: ["Hamilton"],
            openingHours: "Mo-Su 00:00-20:00",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "5",
              reviewCount: "3",
            },
          }),
        }}
      />

      <NavBar />

      <main className="bg-[oklch(97.5%_0.004_250)]">

        {/* HERO — Asymmetric Bento with photos */}
        <section className="min-h-[100dvh] flex items-center pt-24 pb-16 bg-[oklch(97.5%_0.004_250)]">
          <div className="max-w-6xl mx-auto px-6 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

              {/* Main hero copy */}
              <div className="lg:col-span-7 flex flex-col justify-center pt-4 lg:pt-16">
                <div className="inline-flex items-center gap-2 rounded-full bg-[oklch(50%_0.12_240)]/8 border border-[oklch(50%_0.12_240)]/20 px-3 py-1 mb-6 w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[oklch(50%_0.12_240)]" />
                  <span className="text-[10px] font-body font-semibold uppercase tracking-[0.2em] text-[oklch(50%_0.12_240)]">
                    Hamilton Area
                  </span>
                </div>

                <h1 className="font-display text-[clamp(3rem,7vw,6rem)] leading-[1.0] font-semibold text-[oklch(13%_0.015_240)] mb-6">
                  Quality<br />
                  <em className="italic text-[oklch(50%_0.12_240)]">Realtors</em><br />
                  Trust.
                </h1>
                <p className="font-body text-lg text-[oklch(45%_0.01_240)] leading-relaxed max-w-lg mb-8">
                  Pro-Star Painters brings the same craftsmanship to your home that Hamilton realtors recommend for their staging projects — great attention to detail and quality workmanship from start to finish.
                </p>

                <div className="flex flex-wrap gap-3 mb-10">
                  <a
                    href="tel:9053793487"
                    className="group flex items-center gap-2 bg-[oklch(13%_0.015_240)] text-white rounded-full px-6 py-3 font-body font-semibold text-base hover:bg-[oklch(50%_0.12_240)] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97]"
                  >
                    Get a Free Estimate
                    <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-px transition-transform">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                  </a>
                  <a href="#services" className="flex items-center gap-2 font-body text-sm font-medium text-[oklch(45%_0.01_240)] hover:text-[oklch(13%_0.015_240)] transition-colors underline underline-offset-4">
                    View services
                  </a>
                </div>

                {/* Trust strip */}
                <div className="flex flex-wrap gap-5 items-center">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      {[1,2,3,4,5].map(s => (
                        <svg key={s} width="13" height="13" viewBox="0 0 13 13" fill="oklch(50% 0.12 240)">
                          <path d="M6.5 1L8 5H12.5L9 7.5L10.5 12L6.5 9.5L2.5 12L4 7.5L0.5 5H5L6.5 1Z"/>
                        </svg>
                      ))}
                    </div>
                    <span className="font-body text-sm text-[oklch(45%_0.01_240)]">5.0 Google</span>
                  </div>
                  <div className="w-px h-4 bg-[oklch(13%_0.015_240)]/15" />
                  <span className="font-body text-sm text-[oklch(45%_0.01_240)]">Realtor Referred</span>
                  <div className="w-px h-4 bg-[oklch(13%_0.015_240)]/15" />
                  <span className="font-body text-sm text-[oklch(45%_0.01_240)]">Hamilton Area</span>
                </div>
              </div>

              {/* Bento photo grid */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-3 mt-8 lg:mt-16">
                <div className="col-span-2 p-1.5 bg-[oklch(93%_0.006_250)] ring-1 ring-[oklch(13%_0.015_240)]/8 rounded-[1.5rem]">
                  <div className="rounded-[calc(1.5rem-0.375rem)] overflow-hidden relative aspect-[16/9]">
                    <Image
                      src="/images/photo1.jpg"
                      alt="Pro-Star Painters — interior painting work in Hamilton"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
                <div className="p-1.5 bg-[oklch(93%_0.006_250)] ring-1 ring-[oklch(13%_0.015_240)]/8 rounded-[1.5rem]">
                  <div className="rounded-[calc(1.5rem-0.375rem)] overflow-hidden relative aspect-square">
                    <Image
                      src="/images/photo2.jpg"
                      alt="Pro-Star Painters — quality brushwork detail"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="p-1.5 bg-[oklch(50%_0.12_240)] ring-1 ring-[oklch(50%_0.12_240)]/30 rounded-[1.5rem]">
                  <div className="rounded-[calc(1.5rem-0.375rem)] bg-[oklch(42%_0.12_240)] p-5 aspect-square flex flex-col justify-between shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                    <p className="font-body text-[10px] font-semibold uppercase tracking-widest text-white/60">Avg Rating</p>
                    <div>
                      <p className="font-display text-5xl font-semibold text-white">5.0</p>
                      <p className="font-body text-xs text-white/60 mt-1">3 Google reviews</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="py-28 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <ScrollReveal>
              <div className="mb-16">
                <span className="inline-flex items-center rounded-full border border-[oklch(13%_0.015_240)]/15 px-3 py-1 text-[10px] font-body font-semibold uppercase tracking-[0.2em] text-[oklch(45%_0.01_240)] mb-4">
                  What We Do
                </span>
                <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[oklch(13%_0.015_240)] leading-tight">
                  Interior &amp; Exterior,<br />
                  <em className="italic text-[oklch(50%_0.12_240)]">All Residential</em>
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  num: "01",
                  title: "Interior Painting",
                  desc: "Walls, ceilings, trim, and doors — thorough prep work before any paint is applied. We focus on clean edges and consistent coverage so every room feels finished, not touched up. Whether it&apos;s one accent wall or a complete home interior, we approach each room the same way.",
                  tags: ["Walls & Ceilings", "Trim & Millwork", "Full Interiors"],
                },
                {
                  num: "02",
                  title: "Exterior Painting",
                  desc: "Exterior painting starts with prep — cleaning, scraping, sanding, priming — the work that determines how long the finish lasts. We apply quality topcoats designed for Hamilton&apos;s seasonal changes so your home stays looking sharp for years.",
                  tags: ["Siding", "Trim & Shutters", "Doors & Gates"],
                },
                {
                  num: "03",
                  title: "Staging Prep for Realtors",
                  desc: "Realtors refer us because staging timelines are tight and quality matters. A fresh coat of paint is one of the highest-return improvements before a listing goes live. We work efficiently and understand the specific needs of pre-sale preparation.",
                  tags: ["Fast Turnaround", "Pre-Sale Prep", "Realtor Referred"],
                },
                {
                  num: "04",
                  title: "Residential Full-Home",
                  desc: "Moving into a new home or refreshing a long-time residence? We handle full-home painting projects from start to finish. Multiple rooms coordinated, consistent execution, clean result. You describe what you want; we deliver the workmanship to get there.",
                  tags: ["New Homes", "Refreshes", "Move-In Ready"],
                },
              ].map((svc, i) => (
                <ScrollReveal key={svc.num} delay={i * 80}>
                  <div className="p-1.5 bg-[oklch(93%_0.006_250)] ring-1 ring-[oklch(13%_0.015_240)]/8 rounded-[2rem] hover:shadow-[0_4px_24px_oklch(50%_0.12_240_/_0.08)] hover:-translate-y-0.5 transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)]">
                    <div className="bg-white rounded-[calc(2rem-0.375rem)] p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,1)]">
                      <div className="flex items-start justify-between mb-5">
                        <span className="font-display text-3xl font-semibold text-[oklch(93%_0.006_250)]">{svc.num}</span>
                        <div className="w-8 h-8 rounded-full bg-[oklch(50%_0.12_240)]/10 flex items-center justify-center">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M2 12L12 2M12 2H6M12 2V8" stroke="oklch(50% 0.12 240)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[oklch(13%_0.015_240)] mb-3">{svc.title}</h3>
                      <p className="font-body text-sm text-[oklch(45%_0.01_240)] leading-relaxed mb-5" dangerouslySetInnerHTML={{ __html: svc.desc }} />
                      <div className="flex flex-wrap gap-2">
                        {svc.tags.map(tag => (
                          <span key={tag} className="text-[10px] font-body font-medium uppercase tracking-widest text-[oklch(50%_0.12_240)] border border-[oklch(50%_0.12_240)]/25 rounded-full px-3 py-1">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* HERO PULL-QUOTE */}
        <section className="py-24 bg-[oklch(13%_0.015_240)]">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <ScrollReveal>
              <span className="inline-flex items-center rounded-full border border-white/15 px-3 py-1 text-[10px] font-body font-semibold uppercase tracking-[0.2em] text-white/50 mb-8">
                Realtor Endorsement
              </span>
              <blockquote className="font-display text-[clamp(1.5rem,4vw,3rem)] font-semibold italic text-white leading-tight mb-8">
                &ldquo;As a realtor, I only refer my clients to quality contractors. Pro-Star Painters is the team I recommend.&rdquo;
              </blockquote>
              <cite className="font-body text-sm font-semibold text-white/50 not-italic tracking-widest uppercase">
                Bob H. — Realtor, Hamilton
              </cite>
            </ScrollReveal>
          </div>
        </section>

        {/* PHOTO GALLERY */}
        <section id="photos" className="py-28 bg-[oklch(97.5%_0.004_250)]">
          <div className="max-w-6xl mx-auto px-6">
            <ScrollReveal>
              <div className="mb-16">
                <span className="inline-flex items-center rounded-full border border-[oklch(13%_0.015_240)]/15 px-3 py-1 text-[10px] font-body font-semibold uppercase tracking-[0.2em] text-[oklch(45%_0.01_240)] mb-4">
                  Project Work
                </span>
                <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-semibold text-[oklch(13%_0.015_240)] leading-tight">
                  The Work<br />
                  <em className="italic text-[oklch(50%_0.12_240)]">Speaks for Itself</em>
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <ScrollReveal>
                <div className="p-2 bg-[oklch(93%_0.006_250)] ring-1 ring-[oklch(13%_0.015_240)]/8 rounded-[2rem]">
                  <div className="rounded-[calc(2rem-0.5rem)] overflow-hidden relative aspect-[4/3]">
                    <Image src="/images/photo1.jpg" alt="Interior painting project by Pro-Star Painters" fill className="object-cover" />
                  </div>
                </div>
                <div className="mt-5 pl-1">
                  <p className="font-display text-base font-semibold text-[oklch(13%_0.015_240)] italic mb-1">&ldquo;Terrific job with great attention to detail and quality workmanship.&rdquo;</p>
                  <p className="font-body text-sm text-[oklch(45%_0.01_240)]">Orest S. — Hamilton</p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={120}>
                <div className="p-2 bg-[oklch(93%_0.006_250)] ring-1 ring-[oklch(13%_0.015_240)]/8 rounded-[2rem]">
                  <div className="rounded-[calc(2rem-0.5rem)] overflow-hidden relative aspect-[4/3]">
                    <Image src="/images/photo2.jpg" alt="Exterior painting project by Pro-Star Painters" fill className="object-cover" />
                  </div>
                </div>
                <div className="mt-5 pl-1">
                  <p className="font-display text-base font-semibold text-[oklch(13%_0.015_240)] italic mb-1">&ldquo;Fast and professional service. Would recommend to anyone.&rdquo;</p>
                  <p className="font-body text-sm text-[oklch(45%_0.01_240)]">Google Reviewer — Hamilton</p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* TESTIMONIAL CARDS */}
        <section id="reviews" className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <ScrollReveal>
              <div className="mb-12">
                <span className="inline-flex items-center rounded-full border border-[oklch(13%_0.015_240)]/15 px-3 py-1 text-[10px] font-body font-semibold uppercase tracking-[0.2em] text-[oklch(45%_0.01_240)] mb-4">
                  Client Reviews
                </span>
                <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold text-[oklch(13%_0.015_240)] leading-tight">
                  What Clients Say
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
              {[
                { name: "Orest S.", location: "Hamilton", service: "Residential Painting", quote: "Terrific job with great attention to detail and quality workmanship. Fast and professional service. Would recommend to anyone." },
                { name: "Bob H.", location: "Hamilton", service: "Realtor Referral", quote: "As a realtor, I only refer my clients to quality contractors. Pro-Star Painters delivers the quality and reliability my clients expect." },
                { name: "Google Reviewer", location: "Hamilton Area", service: "Home Painting", quote: "Excellent workmanship. The preparation work was thorough and the finish was exactly what I was hoping for. Will definitely use again." },
              ].map((t, i) => (
                <ScrollReveal key={t.name} delay={i * 80}>
                  <div className="p-1.5 bg-[oklch(93%_0.006_250)] ring-1 ring-[oklch(13%_0.015_240)]/8 rounded-2xl h-full">
                    <div className="bg-white rounded-[calc(0.5rem+0.5rem)] p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)] h-full flex flex-col">
                      <div className="flex items-center gap-0.5 mb-4">
                        {[1,2,3,4,5].map(s => (
                          <svg key={s} width="12" height="12" viewBox="0 0 12 12" fill="oklch(50% 0.12 240)">
                            <path d="M6 1L7.5 4.5H11L8.5 6.5L9.5 10L6 8L2.5 10L3.5 6.5L1 4.5H4.5L6 1Z"/>
                          </svg>
                        ))}
                      </div>
                      <blockquote className="font-body text-sm text-[oklch(13%_0.015_240)] leading-relaxed italic mb-6 flex-1">
                        &ldquo;{t.quote}&rdquo;
                      </blockquote>
                      <div className="border-t border-[oklch(13%_0.015_240)]/8 pt-4">
                        <p className="font-body font-semibold text-sm text-[oklch(13%_0.015_240)]">{t.name}</p>
                        <p className="font-body text-xs text-[oklch(45%_0.01_240)]">{t.location} &middot; {t.service}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal>
              <div className="grid grid-cols-3 gap-4 bg-[oklch(50%_0.12_240)] rounded-3xl p-8 md:p-10">
                {[
                  { stat: "5.0", label: "Rating" },
                  { stat: "100%", label: "Recommend" },
                  { stat: "Realtors", label: "Refer Us" },
                ].map(s => (
                  <div key={s.stat} className="text-center">
                    <p className="font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold text-white">{s.stat}</p>
                    <p className="font-body text-xs text-white/60 uppercase tracking-widest mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* PROCESS */}
        <section className="py-28 bg-[oklch(97.5%_0.004_250)]">
          <div className="max-w-6xl mx-auto px-6">
            <ScrollReveal>
              <div className="mb-16">
                <span className="inline-flex items-center rounded-full border border-[oklch(13%_0.015_240)]/15 px-3 py-1 text-[10px] font-body font-semibold uppercase tracking-[0.2em] text-[oklch(45%_0.01_240)] mb-4">
                  How It Works
                </span>
                <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-semibold text-[oklch(13%_0.015_240)] leading-tight">
                  From First Call<br />
                  <em className="italic text-[oklch(50%_0.12_240)]">to Finished Room</em>
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { step: "01", title: "Initial Contact", desc: "Call 905-379-3487 or reach out to discuss your project. Available until 8pm." },
                { step: "02", title: "Free Estimate", desc: "We visit the property, assess scope, and provide a clear written estimate. No surprises." },
                { step: "03", title: "Surface Preparation", desc: "All surfaces cleaned, sanded, and primed. Floors and furniture protected before any paint." },
                { step: "04", title: "Quality Application", desc: "Careful painting with quality materials. Clean edges, consistent coverage, proper coats." },
                { step: "05", title: "Detail & Touchup", desc: "Every corner and edge inspected before calling the job complete. We catch issues first." },
                { step: "06", title: "Final Walk-Through", desc: "We walk the finished work with you. Anything needing attention gets handled immediately." },
                { step: "07", title: "Clean Departure", desc: "All materials removed. Space returned as found, just with fresh paint on the walls." },
                { step: "08", title: "Post-Job Support", desc: "Questions after we leave? We stand behind our work and respond promptly to follow-ups." },
              ].map((item, i) => (
                <ScrollReveal key={item.step} delay={i * 50}>
                  <div className="group p-1.5 bg-white ring-1 ring-[oklch(13%_0.015_240)]/8 rounded-2xl hover:shadow-[0_4px_20px_oklch(50%_0.12_240_/_0.08)] hover:-translate-y-0.5 transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)]">
                    <div className="p-5">
                      <span className="font-display text-4xl font-semibold text-[oklch(93%_0.006_250)] block mb-3 group-hover:text-[oklch(50%_0.12_240)]/20 transition-colors duration-300">{item.step}</span>
                      <h3 className="font-body font-semibold text-[oklch(13%_0.015_240)] text-sm mb-2">{item.title}</h3>
                      <p className="font-body text-xs text-[oklch(45%_0.01_240)] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* STANDARDS */}
        <section className="py-24 bg-[oklch(13%_0.015_240)]">
          <div className="max-w-4xl mx-auto px-6">
            <ScrollReveal>
              <span className="inline-flex items-center rounded-full border border-white/15 px-3 py-1 text-[10px] font-body font-semibold uppercase tracking-[0.2em] text-white/50 mb-8">
                Our Approach
              </span>
              <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold italic text-white leading-tight mb-8">
                Craftsmanship Is Not Optional
              </h2>
              <div className="space-y-5 font-body text-base text-white/65 leading-relaxed">
                <p>
                  When a realtor recommends a painter to their client, their professional reputation is on the line. They only send people to contractors who consistently deliver. Pro-Star Painters is that contractor for interior and exterior residential work in Hamilton.
                </p>
                <p>
                  Our clients describe the same qualities across every project: great attention to detail, quality workmanship, fast and professional service. That consistency doesn&apos;t happen by accident — it comes from how we approach every job, including the unglamorous prep work that determines whether a finish lasts.
                </p>
                <p>
                  Whether you&apos;re refreshing a single room, painting a home for market, or tackling a full exterior repaint, you get the same level of care. That&apos;s what makes Pro-Star the name Hamilton homeowners and realtors pass along.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-28 bg-[oklch(97.5%_0.004_250)]">
          <div className="max-w-3xl mx-auto px-6">
            <ScrollReveal>
              <span className="inline-flex items-center rounded-full border border-[oklch(13%_0.015_240)]/15 px-3 py-1 text-[10px] font-body font-semibold uppercase tracking-[0.2em] text-[oklch(45%_0.01_240)] mb-4">
                Questions
              </span>
              <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold text-[oklch(13%_0.015_240)] leading-tight mb-12">
                Common Questions
              </h2>
            </ScrollReveal>
            <FAQ />
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-28 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <ScrollReveal>
                <span className="inline-flex items-center rounded-full border border-[oklch(13%_0.015_240)]/15 px-3 py-1 text-[10px] font-body font-semibold uppercase tracking-[0.2em] text-[oklch(45%_0.01_240)] mb-6">
                  Get In Touch
                </span>
                <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[oklch(13%_0.015_240)] leading-tight mb-6">
                  Ready to<br />
                  <em className="italic text-[oklch(50%_0.12_240)]">Get Started?</em>
                </h2>
                <p className="font-body text-base text-[oklch(45%_0.01_240)] leading-relaxed mb-8">
                  Call us for a free estimate. Available until 8pm and happy to discuss your project — residential, staging, or full-home repaint.
                </p>
                <div className="space-y-3">
                  <a href="tel:9053793487" className="group flex items-center gap-4 p-4 bg-[oklch(97.5%_0.004_250)] ring-1 ring-[oklch(13%_0.015_240)]/10 rounded-2xl hover:ring-[oklch(50%_0.12_240)]/30 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-[oklch(50%_0.12_240)]/10 flex items-center justify-center">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M3 3.5C3 2.67 3.67 2 4.5 2H7L8.5 6L6.5 7C7.5 9 9 10.5 11 11.5L12 9.5L16 11V13.5C16 14.33 15.33 15 14.5 15C8.15 15 3 9.85 3 3.5Z" stroke="oklch(50% 0.12 240)" strokeWidth="1.5" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <p className="font-body text-xs text-[oklch(45%_0.01_240)] uppercase tracking-widest">Phone</p>
                      <p className="font-body font-bold text-xl text-[oklch(13%_0.015_240)]">905-379-3487</p>
                    </div>
                    <span className="ml-auto w-7 h-7 rounded-full bg-[oklch(13%_0.015_240)]/5 flex items-center justify-center group-hover:bg-[oklch(50%_0.12_240)]/15 transition-colors">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                  </a>
                  <div className="flex items-center gap-4 p-4 bg-[oklch(97.5%_0.004_250)] ring-1 ring-[oklch(13%_0.015_240)]/10 rounded-2xl">
                    <div className="w-10 h-10 rounded-full bg-[oklch(50%_0.12_240)]/10 flex items-center justify-center">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <circle cx="9" cy="9" r="7" stroke="oklch(50% 0.12 240)" strokeWidth="1.5"/>
                        <path d="M9 5V9.5L11.5 12" stroke="oklch(50% 0.12 240)" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <div>
                      <p className="font-body text-xs text-[oklch(45%_0.01_240)] uppercase tracking-widest">Hours</p>
                      <p className="font-body font-semibold text-[oklch(13%_0.015_240)]">Available until 8pm</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-[oklch(97.5%_0.004_250)] ring-1 ring-[oklch(13%_0.015_240)]/10 rounded-2xl">
                    <div className="w-10 h-10 rounded-full bg-[oklch(50%_0.12_240)]/10 flex items-center justify-center">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M9 2C6.24 2 4 4.24 4 7C4 11 9 16 9 16C9 16 14 11 14 7C14 4.24 11.76 2 9 2ZM9 9C7.9 9 7 8.1 7 7C7 5.9 7.9 5 9 5C10.1 5 11 5.9 11 7C11 8.1 10.1 9 9 9Z" fill="oklch(50% 0.12 240)"/>
                      </svg>
                    </div>
                    <div>
                      <p className="font-body text-xs text-[oklch(45%_0.01_240)] uppercase tracking-widest">Location</p>
                      <p className="font-body font-semibold text-[oklch(13%_0.015_240)]">Hamilton Area, ON</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={150}>
                <div className="p-2 bg-[oklch(93%_0.006_250)] ring-1 ring-[oklch(13%_0.015_240)]/8 rounded-[2rem] mt-8 md:mt-12">
                  <div className="bg-[oklch(50%_0.12_240)] rounded-[calc(2rem-0.5rem)] p-10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] text-center">
                    <p className="font-body text-sm font-medium uppercase tracking-widest text-white/70 mb-3">Free Estimate</p>
                    <a href="tel:9053793487" className="block font-display text-[clamp(2rem,6vw,3.5rem)] font-semibold text-white mb-5 hover:opacity-80 transition-opacity">
                      905-379-3487
                    </a>
                    <p className="font-body text-sm text-white/65 mb-8 leading-relaxed">
                      Interior, exterior, or staging prep.<br />No obligation. Hamilton area.
                    </p>
                    <a href="tel:9053793487" className="group inline-flex items-center gap-2 bg-white text-[oklch(50%_0.12_240)] rounded-full px-7 py-3 font-body font-semibold text-base hover:bg-white/90 active:scale-[0.97] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]">
                      Call Now
                      <span className="w-7 h-7 rounded-full bg-[oklch(50%_0.12_240)]/15 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-px transition-transform">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="oklch(50% 0.12 240)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-10 bg-[oklch(97.5%_0.004_250)] border-t border-[oklch(13%_0.015_240)]/8">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-display text-base font-semibold text-[oklch(13%_0.015_240)]">Pro-Star Painters</p>
            <p className="font-body text-xs text-[oklch(45%_0.01_240)]">&copy; {new Date().getFullYear()} Pro-Star Painters. Hamilton, ON.</p>
            <div className="flex items-center gap-6">
              <a href="#services" className="font-body text-xs text-[oklch(45%_0.01_240)] hover:text-[oklch(13%_0.015_240)] transition-colors">Services</a>
              <a href="#contact" className="font-body text-xs text-[oklch(45%_0.01_240)] hover:text-[oklch(13%_0.015_240)] transition-colors">Contact</a>
              <a href="tel:9053793487" className="font-body text-xs font-semibold text-[oklch(50%_0.12_240)]">905-379-3487</a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
