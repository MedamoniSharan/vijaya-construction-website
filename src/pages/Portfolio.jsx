import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, X, Maximize2 } from "lucide-react";
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from "../data/siteData";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems =
    activeCategory === "ALL"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-[#0a0a0a] min-h-screen pt-32 md:pt-40 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.25em] uppercase text-slate-400 hover:text-[#c1a96c] transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>BACK TO HOME</span>
        </Link>

        {/* Header */}
        <div className="space-y-4 max-w-2xl mb-12">
          <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#c1a96c]">
            PORTFOLIO
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white tracking-tight">
            ICONIC SPACES.
          </h1>
          <p className="text-base text-slate-400 font-light leading-relaxed">
            A curated selection of our residential, commercial, retail, bamboo, PEB, and civil
            infrastructure projects across Visakhapatnam and Andhra Pradesh.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-12 pb-6 border-b border-white/10">
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`text-[11px] font-semibold tracking-[0.2em] uppercase px-5 py-3 rounded-sm transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#c1a96c] text-black"
                    : "bg-[#141414] text-slate-300 border border-white/10 hover:border-[#c1a96c]/50 hover:text-[#c1a96c]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group relative text-left bg-[#121212] border border-white/10 hover:border-[#c1a96c]/50 rounded-sm overflow-hidden transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                <div className="absolute top-4 right-4 w-9 h-9 rounded-sm bg-black/60 backdrop-blur-sm border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4 text-[#c1a96c]" />
                </div>
              </div>

              <div className="p-6 space-y-1.5">
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#c1a96c]">
                  {item.category}
                </p>
                <h3 className="font-serif text-xl text-white group-hover:text-[#c1a96c] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 font-light">{item.scope}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#141414] border border-white/15 rounded-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/75 border border-white/20 rounded-sm flex items-center justify-center text-white hover:text-[#c1a96c] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedItem.image}
              alt={selectedItem.title}
              className="w-full max-h-[70vh] object-cover"
            />
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] tracking-[0.25em] uppercase text-[#c1a96c]">
                  {selectedItem.category}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                  {selectedItem.title}
                </h3>
                <p className="text-sm text-slate-400 font-light mt-1">{selectedItem.scope}</p>
              </div>
              <Link
                to="/contact"
                className="bg-[#c1a96c] hover:bg-[#d4bc80] text-black text-xs font-semibold tracking-[0.2em] uppercase px-6 py-3.5 rounded-sm text-center transition-colors"
              >
                INQUIRE SIMILAR
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
