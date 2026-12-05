import { Link } from "react-router-dom";

export default function BrandLogo({ size = "md" }) {
  const isLarge = size === "lg";
  return (
    <Link to="/" className="inline-flex items-center gap-3.5 group select-none">
      <div className="relative flex-shrink-0">
        <svg
          viewBox="0 0 64 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${isLarge ? "w-12 h-11" : "w-10 h-9"} transition-transform duration-300 group-hover:scale-105`}
        >
          {/* City skyline silhouette */}
          <path
            d="M16 32V14H22V32M24 32V8H31V32M33 32V12H39V32M41 32V17H47V32"
            fill="white"
            fillOpacity="0.92"
          />
          {/* Tower crane */}
          <path
            d="M10 30V9M7 11L25 8"
            stroke="#c1a96c"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* House pitched roofs */}
          <path
            d="M6 39L20 27L32 37L44 27L58 39"
            stroke="#c1a96c"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 40L26 30L38 40"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Base underline */}
          <line x1="8" y1="48" x2="56" y2="48" stroke="#c1a96c" strokeWidth="2" />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-serif font-bold tracking-wider text-white ${
              isLarge ? "text-2xl" : "text-xl md:text-2xl"
            }`}
          >
            VIJAYA
          </span>
          <span
            className={`font-serif italic text-[#c1a96c] ${
              isLarge ? "text-lg" : "text-sm md:text-base"
            }`}
          >
            Constructions.
          </span>
        </div>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="h-[1px] w-5 bg-[#c1a96c]/70 hidden sm:inline-block" />
          <span className="text-[9px] md:text-[10px] tracking-[0.25em] uppercase text-slate-400">
            ASIA A TO Z SERVICES
          </span>
        </div>
      </div>
    </Link>
  );
}
