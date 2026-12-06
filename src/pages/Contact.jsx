import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Phone,
  MessageSquare,
  Mail,
  CheckCircle2,
} from "lucide-react";
import { COMPANY_INFO, CORE_SERVICES_LIST } from "../data/siteData";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: CORE_SERVICES_LIST[0],
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#061a3c] min-h-screen pt-32 md:pt-40 pb-24 relative overflow-hidden">
      {/* Subtle background watermark */}
      <div className="pointer-events-none select-none absolute top-28 right-6 lg:right-16 font-serif text-[120px] md:text-[220px] font-bold text-white/[0.03] leading-none">
        TALK
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.25em] uppercase text-blue-200/80 hover:text-[#d4af37] transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>BACK TO HOME</span>
        </Link>

        {/* Header */}
        <div className="max-w-3xl space-y-5 mb-16">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#d4af37]" />
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#d4af37]">
              CONCIERGE
            </p>
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[1.02] text-white">
            <span className="block font-bold">LET&apos;S BUILD THE</span>
            <span className="block italic text-outline-gold font-bold mt-1">
              IMPOSSIBLE.
            </span>
          </h1>
          <p className="text-base md:text-lg text-blue-100/85 font-light max-w-xl leading-relaxed">
            Whether it&apos;s a residential villa, commercial complex, retail interior, bamboo
            pavilion, PEB shed, or road infrastructure—Vijaya Constructions &amp; Interiors is ready
            to deliver on time and on budget.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Office Address */}
          <div className="bg-[#0a2657] border border-white/15 p-8 rounded-sm space-y-4">
            <MapPin className="w-5 h-5 text-[#d4af37]" />
            <p className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#d4af37]">
              OFFICE &amp; STUDIO
            </p>
            <p className="text-sm text-white font-light leading-relaxed">
              {COMPANY_INFO.address}
            </p>
            <a
              href="https://maps.google.com/?q=Auto+Nagar+Visakhapatnam+530012"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#d4af37] hover:text-white transition-colors pt-2"
            >
              <span>GET DIRECTIONS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Direct Connect */}
          <div className="bg-[#0a2657] border border-white/15 p-8 rounded-sm space-y-4">
            <Phone className="w-5 h-5 text-[#d4af37]" />
            <p className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#d4af37]">
              DIRECT CONNECT
            </p>
            <div className="space-y-1.5">
              {COMPANY_INFO.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="block text-base text-white hover:text-[#d4af37] transition-colors"
                >
                  {phone}
                </a>
              ))}
            </div>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-2 text-xs text-blue-100 hover:text-[#d4af37] transition-colors pt-1 break-all"
            >
              <Mail className="w-3.5 h-3.5 text-[#d4af37] flex-shrink-0" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>

          {/* WhatsApp */}
          <div className="bg-[#0a2657] border border-white/15 p-8 rounded-sm space-y-4">
            <MessageSquare className="w-5 h-5 text-[#d4af37]" />
            <p className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#d4af37]">
              WHATSAPP CONCIERGE
            </p>
            <p className="text-base text-white">{COMPANY_INFO.phones[0]}</p>
            <p className="text-xs text-blue-200/75 tracking-wider uppercase">
              {COMPANY_INFO.hours}
            </p>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Hello%20Vijaya%20Constructions%2C%20I%20would%20like%20to%20discuss%20a%20project.`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#d4af37] hover:text-white transition-colors pt-1"
            >
              <span>START CHAT</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Project Inquiry Form (Crisp White Card on Royal Blue) */}
        <div className="bg-white text-[#061a3c] border-2 border-[#d4af37]/40 rounded-sm p-8 sm:p-12 shadow-2xl">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#b88f22]">
              PROJECT INQUIRY
            </p>
            <h2 className="font-serif text-3xl text-[#061a3c]">
              Tell us about your architectural or construction vision.
            </h2>
          </div>

          {submitted ? (
            <div className="bg-[#061a3c] text-white border border-[#d4af37] p-8 rounded-sm flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <CheckCircle2 className="w-10 h-10 text-[#d4af37] flex-shrink-0" />
              <div className="space-y-1">
                <h3 className="font-serif text-2xl text-white">
                  Thank you, {form.name || "Valued Client"}.
                </h3>
                <p className="text-sm text-blue-100/85 font-light">
                  Your inquiry for <span className="text-[#d4af37]">{form.service}</span> has been
                  recorded. Our Visakhapatnam team will reach out shortly, or call us directly at{" "}
                  {COMPANY_INFO.phones[0]}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: "",
                    phone: "",
                    email: "",
                    service: CORE_SERVICES_LIST[0],
                    message: "",
                  });
                }}
                className="sm:ml-auto text-xs tracking-[0.2em] uppercase text-[#d4af37] hover:text-white underline cursor-pointer"
              >
                NEW INQUIRY
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold tracking-[0.25em] uppercase text-[#061a3c]/70">
                    CLIENT NAME *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full bg-[#f4f7fb] border border-[#061a3c]/15 focus:border-[#d4af37] outline-none px-4 py-3.5 text-sm text-[#061a3c] rounded-sm transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-bold tracking-[0.25em] uppercase text-[#061a3c]/70">
                    PHONE NUMBER *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 9XXXXXXXXX"
                    className="w-full bg-[#f4f7fb] border border-[#061a3c]/15 focus:border-[#d4af37] outline-none px-4 py-3.5 text-sm text-[#061a3c] rounded-sm transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-bold tracking-[0.25em] uppercase text-[#061a3c]/70">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full bg-[#f4f7fb] border border-[#061a3c]/15 focus:border-[#d4af37] outline-none px-4 py-3.5 text-sm text-[#061a3c] rounded-sm transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-bold tracking-[0.25em] uppercase text-[#061a3c]/70">
                    SERVICE CATEGORY
                  </label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full bg-[#f4f7fb] border border-[#061a3c]/15 focus:border-[#d4af37] outline-none px-4 py-3.5 text-sm text-[#061a3c] rounded-sm transition-colors"
                  >
                    {CORE_SERVICES_LIST.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                    <option value="Bamboo Projects">Bamboo Projects</option>
                    <option value="PEB Shed & Mechanical Works">
                      PEB Shed &amp; Mechanical Works
                    </option>
                    <option value="Retail & Office Partition Projects">
                      Retail &amp; Office Partition Projects
                    </option>
                    <option value="Marble & Tiles Works">Marble &amp; Tiles Works</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-bold tracking-[0.25em] uppercase text-[#061a3c]/70">
                  PROJECT DETAILS &amp; LOCATION
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share plot size, project scope, timeline, or Visakhapatnam location details..."
                  className="w-full bg-[#f4f7fb] border border-[#061a3c]/15 focus:border-[#d4af37] outline-none px-4 py-3.5 text-sm text-[#061a3c] rounded-sm transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-3 bg-[#061a3c] hover:bg-[#0a2657] text-[#d4af37] border border-[#d4af37] text-xs font-bold tracking-[0.22em] uppercase px-9 py-4 rounded-sm transition-colors cursor-pointer"
              >
                <span>SUBMIT INQUIRY</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
