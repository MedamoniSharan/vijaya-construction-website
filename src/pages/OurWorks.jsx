import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { OUR_WORKS_SHOWCASE } from "../data/siteData";

export default function OurWorks() {
  return (
    <div className="bg-white text-[#061a3c] min-h-screen">
      {/* Hero Banner (Royal Blue + Gold) */}
      <section className="relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden bg-[#061a3c] border-b border-[#d4af37]/30">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=80"
          alt="Vijaya Constructions Works"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061a3c] via-[#061a3c]/85 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 space-y-6">
          <p className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#d4af37]">
            OUR LEGACY &amp; CAPABILITIES
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl leading-none text-white">
            <span className="block font-bold">CURATING</span>
            <span className="block italic text-[#d4af37] font-normal mt-1">
              DESTINATIONS.
            </span>
          </h1>
          <p className="text-base md:text-lg text-blue-100/90 font-light max-w-xl border-l-2 border-[#d4af37] pl-4">
            We translate complex civil, industrial, bamboo, and luxury interior requirements into
            enduring spatial solutions.
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 border border-white/30 hover:border-[#d4af37] text-xs font-medium tracking-[0.2em] uppercase text-white hover:text-[#d4af37] px-6 py-3.5 rounded-sm transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>RETURN TO HOME</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Alternating Numbered Showcases (Crisp White + Royal Blue + Gold) */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-24 md:space-y-32">
          {OUR_WORKS_SHOWCASE.map((work, index) => {
            const isEven = index % 2 === 1;
            return (
              <div
                key={work.num}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Image */}
                <div className={`lg:col-span-7 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                  <div className="relative overflow-hidden rounded-sm border-2 border-[#d4af37]/35 shadow-xl shadow-[#061a3c]/10 group">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full h-[340px] sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-5 left-5 bg-[#061a3c]/90 backdrop-blur-sm border border-[#d4af37]/60 px-3.5 py-1.5 rounded-sm">
                      <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#d4af37]">
                        {work.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`lg:col-span-5 space-y-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                  <div className="flex items-center gap-4 text-xs tracking-[0.25em] uppercase text-slate-500">
                    <span className="font-serif text-3xl text-[#b88f22] font-bold">{work.num}</span>
                    <span>•</span>
                    <span>{work.location}</span>
                    <span>•</span>
                    <span>{work.year}</span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl text-[#061a3c] leading-tight">
                    {work.title}
                  </h2>

                  <p className="text-sm md:text-base text-slate-600 font-light leading-relaxed">
                    {work.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#061a3c]/10">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#b88f22]">
                        STYLE
                      </p>
                      <p className="text-sm text-[#061a3c] font-medium mt-1">{work.style}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#b88f22]">
                        SCOPE
                      </p>
                      <p className="text-sm text-[#061a3c] font-medium mt-1">{work.scope}</p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      to="/portfolio"
                      className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] uppercase text-[#061a3c] hover:text-[#b88f22] transition-colors"
                    >
                      <span>EXPLORE FULL PORTFOLIO</span>
                      <ArrowRight className="w-4 h-4 text-[#d4af37]" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
