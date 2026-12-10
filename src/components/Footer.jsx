import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { COMPANY_INFO } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="bg-[#061a3c] text-white border-t border-[#d4af37]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-20">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-14 border-b border-white/15">
          <div className="max-w-md space-y-5">
            <BrandLogo size="lg" />
            <p className="text-sm text-blue-100/80 leading-relaxed font-light">
              Turnkey construction, luxury interior design, and Asia A To Z civil &amp; infrastructure
              services dedicated to crafting spaces that endure in Visakhapatnam.
            </p>
          </div>

          <div className="md:text-right space-y-2">
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#d4af37]">
              INQUIRIES
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 font-serif text-3xl md:text-4xl text-white hover:text-[#d4af37] transition-colors group"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-7 h-7 text-[#d4af37] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>

        {/* Bottom 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pt-14">
          {/* Location */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#d4af37]">
              LOCATION
            </h4>
            <div className="flex items-start gap-3 text-sm text-blue-100/85 font-light leading-relaxed">
              <MapPin className="w-4 h-4 text-[#d4af37] flex-shrink-0 mt-1" />
              <span>{COMPANY_INFO.address}</span>
            </div>
          </div>

          {/* Get in Touch */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#d4af37]">
              GET IN TOUCH
            </h4>
            <div className="space-y-3 text-sm text-blue-100/85 font-light">
              {COMPANY_INFO.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 hover:text-[#d4af37] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
                  <span>{phone}</span>
                </a>
              ))}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-3 hover:text-[#d4af37] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#d4af37]">
              EXPLORE
            </h4>
            <ul className="space-y-2.5 text-sm text-blue-100/85 font-light">
              <li>
                <Link to="/" className="hover:text-[#d4af37] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/our-works" className="hover:text-[#d4af37] transition-colors">
                  Our Works
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-[#d4af37] transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#d4af37] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Specialties */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#d4af37]">
              SPECIALTIES
            </h4>
            <ul className="space-y-2 text-xs text-blue-100/75 font-light tracking-wide">
              <li>Civil &amp; High-Rise Constructions</li>
              <li>Luxury Residential &amp; Retail Interiors</li>
              <li>Bamboo &amp; PEB Shed Projects</li>
              <li>Roads, Drainage &amp; Compound Walls</li>
            </ul>
          </div>
        </div>

        {/* Copyright & Made By */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-blue-200/60">
          <p>
            © {new Date().getFullYear()} Vijaya Constructions &amp; Interiors — Asia A To Z Services.
            All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <p className="tracking-[0.15em] uppercase text-[10px] text-[#d4af37]">
              Visakhapatnam, Andhra Pradesh
            </p>
            <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-sm">
              <span className="text-[11px] tracking-wider uppercase text-blue-100/75">
                Made by
              </span>
              <img
                src="/images/staffarc-logo.avif"
                alt="Staffarc"
                className="h-5 w-auto object-contain"
              />
              <span className="text-xs font-semibold tracking-wider text-white">
                Staffarc
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
