import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";

const NAV_ITEMS = [
  { label: "HOME", to: "/" },
  { label: "OUR WORKS", to: "/our-works" },
  { label: "PORTFOLIO", to: "/portfolio" },
  { label: "CONTACT", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/10 h-20 md:h-24"
          : "bg-gradient-to-b from-black/80 via-black/40 to-transparent h-24 md:h-28"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-full flex items-center justify-between">
        <BrandLogo />

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `text-xs font-medium tracking-[0.2em] uppercase py-1.5 transition-colors duration-300 border-b ${
                  isActive
                    ? "text-[#c1a96c] border-[#c1a96c]"
                    : "text-slate-200 border-transparent hover:text-[#c1a96c]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <Link
            to="/contact"
            className="bg-[#c1a96c] hover:bg-[#d4bc80] text-black text-[11px] font-semibold tracking-[0.2em] uppercase px-7 py-3.5 rounded-sm transition-all duration-300 shadow-lg shadow-[#c1a96c]/10"
          >
            START PROJECT
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 text-slate-200 hover:text-[#c1a96c] transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0a0a0a]/98 backdrop-blur-xl border-b border-white/10 px-6 py-8 space-y-6">
          <div className="flex flex-col space-y-4">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-[0.2em] uppercase py-2 border-b border-white/5 ${
                    isActive ? "text-[#c1a96c]" : "text-slate-200"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <Link
            to="/contact"
            className="block w-full text-center bg-[#c1a96c] hover:bg-[#d4bc80] text-black text-xs font-semibold tracking-[0.2em] uppercase px-6 py-4 rounded-sm transition-colors"
          >
            START PROJECT
          </Link>
        </div>
      )}
    </nav>
  );
}
