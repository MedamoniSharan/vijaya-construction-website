import { Link } from "react-router-dom";
import {
  ArrowRight,
  Compass,
  Layers,
  PenTool,
  ShieldCheck,
  Zap,
  CheckCircle2,
} from "lucide-react";
import {
  COMPANY_INFO,
  CORE_SERVICES_LIST,
  WHAT_WE_DO_CARDS,
  METHODOLOGY_PHASES,
  WHAT_WE_DO_MATRIX,
  OUR_WORKS_SHOWCASE,
} from "../data/siteData";

const PILLARS = [
  {
    icon: Compass,
    title: "PRECISION",
    desc: "Micro-detailed structural & formwork planning from foundation to finish.",
  },
  {
    icon: Layers,
    title: "MATERIALITY",
    desc: "Timber, steel, aluminum, marble & bespoke finishes built to endure.",
  },
  {
    icon: PenTool,
    title: "BESPOKE",
    desc: "Tailored luxury interiors infused with your personal style and desires.",
  },
  {
    icon: ShieldCheck,
    title: "RELIABILITY",
    desc: "Strict respect for your budget, site safety, and established timeline.",
  },
];

const CARD_ICONS = [Compass, Zap, ShieldCheck];

export default function Home() {
  return (
    <div className="overflow-hidden bg-[#061a3c]">
      {/* 1. HERO SECTION (Deep Royal Blue + White + Gold) */}
      <section className="relative h-screen min-h-[680px] w-full flex items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85"
          alt="Vijaya Constructions & Interiors Luxury Architecture"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061a3c]/95 via-[#061a3c]/80 to-[#061a3c]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061a3c] via-transparent to-[#061a3c]/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-20">
          <div className="max-w-3xl space-y-7">
            <p className="text-[11px] md:text-xs font-medium tracking-[0.35em] uppercase text-[#d4af37]">
              VIJAYA CONSTRUCTIONS &amp; INTERIORS • VISAKHAPATNAM
            </p>

            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[82px] leading-[1.03] tracking-tight text-white">
              <span className="block font-bold">BUILDING THE</span>
              <span className="block italic text-[#d4af37] font-normal mt-1">
                Future Cityscape.
              </span>
            </h1>

            <p className="text-base md:text-lg text-blue-100/90 font-light max-w-xl leading-relaxed">
              {COMPANY_INFO.philosophyLead}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-[#e5be53] to-[#c49726] hover:from-[#f0cf6b] hover:to-[#d4af37] text-[#061a3c] text-xs font-bold tracking-[0.2em] uppercase px-8 py-4 rounded-sm transition-all duration-300 shadow-xl shadow-[#d4af37]/20"
              >
                <span>EXPLORE PORTFOLIO</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center border border-white/40 hover:border-[#d4af37] bg-[#061a3c]/40 backdrop-blur-sm text-white hover:text-[#d4af37] text-xs font-semibold tracking-[0.2em] uppercase px-8 py-4 rounded-sm transition-all duration-300"
              >
                INQUIRE NOW
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PHILOSOPHY & INTRODUCTION SECTION (Crisp White + Royal Blue + Gold) */}
      <section className="py-24 lg:py-32 relative bg-white text-[#061a3c]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative overflow-hidden rounded-sm border-2 border-[#d4af37]/40 shadow-2xl shadow-[#061a3c]/10">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80"
                  alt="Structural Engineering and Interior Craftsmanship"
                  className="w-full h-[460px] lg:h-[560px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061a3c]/90 via-[#061a3c]/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[#d4af37]">
                    ASIA A TO Z SERVICES
                  </p>
                  <p className="font-serif text-2xl text-white mt-1">
                    Timeless Quality &amp; Turnkey Precision
                  </p>
                </div>
              </div>
              <div className="hidden md:block absolute -bottom-5 -right-5 w-32 h-32 border-r-2 border-b-2 border-[#d4af37] pointer-events-none" />
            </div>

            {/* Right Copy */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#b88f22]">
                  OUR PHILOSOPHY
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#061a3c] leading-tight">
                  Architectural Curation.{" "}
                  <span className="italic text-[#b88f22] font-normal block sm:inline">
                    Human Environments.
                  </span>
                </h2>
              </div>

              <p className="text-base md:text-lg text-slate-600 font-light leading-relaxed">
                {COMPANY_INFO.philosophyBody}
              </p>

              <div className="w-16 h-[2px] bg-[#d4af37]" />

              {/* 4 Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="space-y-2.5">
                      <Icon className="w-5 h-5 text-[#d4af37]" />
                      <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#061a3c]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-slate-600 font-light leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Core Services Bar (from PDF Page 2) */}
          <div className="mt-20 pt-12 border-t border-[#061a3c]/10">
            <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#b88f22] mb-6">
              INTRODUCTION TO ASIA A TO Z SERVICES
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CORE_SERVICES_LIST.map((service) => (
                <div
                  key={service}
                  className="flex items-start gap-3 bg-[#f4f7fb] border border-[#061a3c]/10 px-5 py-4 rounded-sm hover:border-[#d4af37] transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-[#061a3c] font-medium">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. MARQUEE BANNER (Royal Blue + White + Gold) */}
      <section className="bg-[#061a3c] py-10 md:py-14 overflow-hidden relative border-y border-[#d4af37]/30">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
          {[...Array(4)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-12">
              <span className="font-serif text-2xl md:text-4xl tracking-wider text-white">
                VIJAYA CONSTRUCTIONS &amp; INTERIORS
              </span>
              <span className="text-[#d4af37] text-xl">✦</span>
              <span className="font-serif italic text-2xl md:text-4xl text-[#d4af37]">
                ASIA A TO Z SERVICES
              </span>
              <span className="text-[#d4af37] text-xl">✦</span>
              <span className="text-xs md:text-sm tracking-[0.35em] uppercase text-blue-200/80">
                VISAKHAPATNAM
              </span>
              <span className="text-[#d4af37] text-xl">✦</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WHAT WE DO SECTION (Rich Navy Blue + White + Gold) */}
      <section className="py-24 md:py-32 bg-[#08224f] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16 md:mb-20">
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#d4af37]">
              WHAT WE DO
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-white">
              Crafting the <span className="italic text-[#d4af37] font-normal">Impossible.</span>
            </h2>
            <p className="text-sm md:text-base text-blue-100/80 font-light leading-relaxed">
              A holistic approach to civil engineering, formwork systems, interior curation, and
              turnkey execution—built with surgical precision.
            </p>
          </div>

          {/* 3 Numbered Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {WHAT_WE_DO_CARDS.map((card, i) => {
              const Icon = CARD_ICONS[i];
              return (
                <div
                  key={card.num}
                  className="relative bg-[#061a3c] border border-white/15 hover:border-[#d4af37] p-8 lg:p-10 rounded-sm transition-all duration-300 group shadow-xl shadow-black/20"
                >
                  <span className="absolute top-6 right-8 font-serif text-5xl text-white/[0.07] group-hover:text-[#d4af37]/25 transition-colors select-none">
                    {card.num}
                  </span>
                  <div className="w-11 h-11 rounded-sm border border-[#d4af37]/50 bg-[#d4af37]/10 flex items-center justify-center mb-8">
                    <Icon className="w-5 h-5 text-[#d4af37]" />
                  </div>
                  <h3 className="font-serif text-2xl text-white mb-4">{card.title}</h3>
                  <p className="text-sm text-blue-100/75 font-light leading-relaxed mb-6">
                    {card.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                    {card.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] tracking-[0.15em] uppercase text-[#d4af37] bg-[#d4af37]/15 px-2.5 py-1 rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed 4-Column Capabilities Matrix (PDF Page 10) */}
          <div className="mt-16 bg-[#061a3c] border border-[#d4af37]/35 rounded-sm p-8 lg:p-12 shadow-2xl shadow-black/25">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-8 border-b border-white/15">
              <div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-[#d4af37]">
                  COMPLETE TURNKEY SCOPE
                </p>
                <h3 className="font-serif text-2xl md:text-3xl text-white mt-1">
                  Interior, Decoration, Landscape &amp; Lighting
                </h3>
              </div>
              <Link
                to="/our-works"
                className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#d4af37] hover:text-white transition-colors"
              >
                <span>VIEW ALL WORKS</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {WHAT_WE_DO_MATRIX.map((col) => (
                <div key={col.category} className="space-y-4">
                  <h4 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#d4af37] pb-2 border-b border-[#d4af37]/40">
                    {col.category}
                  </h4>
                  <ul className="space-y-2.5">
                    {col.items.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-blue-100/85 font-light flex items-center gap-2.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SIGNATURE WORKS GALLERY (Crisp White + Royal Blue + Gold) */}
      <section className="py-24 lg:py-32 bg-white text-[#061a3c] relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#b88f22]">
                SIGNATURE WORKS
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#061a3c] leading-tight">
                Featured <span className="italic text-[#b88f22] font-normal">Projects.</span>
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] uppercase text-[#061a3c] hover:text-[#b88f22] transition-colors"
            >
              <span>VIEW FULL PORTFOLIO</span>
              <ArrowRight className="w-4 h-4 text-[#d4af37]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {OUR_WORKS_SHOWCASE.map((work) => (
              <Link
                key={work.num}
                to="/our-works"
                className="group relative bg-[#f4f7fb] border border-[#061a3c]/10 hover:border-[#d4af37] rounded-sm overflow-hidden transition-all duration-300 flex flex-col shadow-sm hover:shadow-xl hover:shadow-[#061a3c]/10"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061a3c]/85 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 bg-[#061a3c]/90 backdrop-blur-sm border border-[#d4af37]/60 px-3 py-1 rounded-sm">
                    <span className="text-[10px] tracking-[0.22em] uppercase text-[#d4af37] font-semibold">
                      {work.category}
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-4 font-serif text-3xl text-white/40 group-hover:text-[#d4af37] transition-colors">
                    {work.num}
                  </span>
                </div>

                <div className="p-6 space-y-2 flex-1 flex flex-col justify-between bg-white">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl text-[#061a3c] group-hover:text-[#b88f22] transition-colors leading-snug">
                      {work.title}
                    </h3>
                    <p className="text-xs text-slate-600 font-light line-clamp-2 leading-relaxed">
                      {work.description}
                    </p>
                  </div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#061a3c]/70 pt-3 border-t border-[#061a3c]/10">
                    {work.scope}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. METHODOLOGY & FORMWORK ENGINEERING SECTION (Royal Blue + Gold) */}
      <section className="py-24 lg:py-36 bg-[#061a3c] relative border-t border-[#d4af37]/25">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div className="space-y-3">
              <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#d4af37]">
                THE METHODOLOGY
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-white leading-tight">
                Asia A To Z <span className="italic text-[#d4af37] font-normal">Engineering.</span>
              </h2>
            </div>
            <p className="text-sm text-blue-100/80 font-light max-w-md leading-relaxed">
              From curved walls, arches, and high-rise structures to slabs, beams, and vertical
              foam work—every phase is governed by safety and structural rigor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {METHODOLOGY_PHASES.map((phase) => (
              <div
                key={phase.num}
                className="bg-[#0a2657] border border-white/15 p-7 rounded-sm flex flex-col justify-between space-y-6 hover:border-[#d4af37] transition-colors"
              >
                <div className="space-y-4">
                  <span className="font-serif text-3xl text-[#d4af37]">{phase.num}</span>
                  <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white leading-snug">
                    {phase.title}
                  </h3>
                  <p className="text-sm text-blue-100/80 font-light leading-relaxed">
                    {phase.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                  {phase.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] tracking-[0.15em] uppercase text-white bg-white/10 px-2.5 py-1 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA BANNER */}
      <section className="py-24 md:py-36 relative overflow-hidden bg-[#061a3c]">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=80"
          alt="Start your construction or interior project"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061a3c] via-[#061a3c]/80 to-[#061a3c]" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-7">
          <p className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#d4af37]">
            LET&apos;S TALK ABOUT YOUR PROJECT
          </p>
          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl text-white leading-none">
            <span className="block font-bold">CREATE THE</span>
            <span className="block italic text-[#d4af37] font-normal mt-2">
              EXTRAORDINARY.
            </span>
          </h2>
          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-block bg-gradient-to-r from-[#e5be53] to-[#c49726] hover:from-[#f0cf6b] hover:to-[#d4af37] text-[#061a3c] text-xs font-bold tracking-[0.25em] uppercase px-10 py-5 rounded-sm transition-all duration-300 shadow-xl shadow-[#d4af37]/20"
            >
              START YOUR JOURNEY
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
