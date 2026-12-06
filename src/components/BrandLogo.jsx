import { Link } from "react-router-dom";

export default function BrandLogo({ size = "md", variant = "dark" }) {
  const isLarge = size === "lg";
  const isLightBg = variant === "light";

  return (
    <Link to="/" className="inline-flex items-center gap-3.5 group select-none">
      {/* Exact Vijaya Constructions & Interiors Emblem */}
      <div className="relative flex-shrink-0">
        <svg
          viewBox="0 0 120 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${
            isLarge ? "w-16 h-14" : "w-13 h-11 md:w-14 md:h-12"
          } transition-transform duration-300 group-hover:scale-105`}
        >
          <defs>
            <linearGradient
              id="vijayaGold"
              x1="0"
              y1="0"
              x2="120"
              y2="96"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#f6dd84" />
              <stop offset="50%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#b08722" />
            </linearGradient>
          </defs>

          {/* Tower Crane on Left */}
          <path
            d="M27 50V14M21 20L52 10"
            stroke={isLightBg ? "#061a3c" : "#ffffff"}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <line
            x1="27"
            y1="18"
            x2="27"
            y2="29"
            stroke={isLightBg ? "#061a3c" : "#ffffff"}
            strokeWidth="1.5"
          />
          <line
            x1="46"
            y1="12"
            x2="46"
            y2="25"
            stroke={isLightBg ? "#061a3c" : "#ffffff"}
            strokeWidth="1.4"
          />

          {/* City Skyline Silhouette */}
          <path
            d="M32 62V30H39V62M41 62V21H48V62M50 62V12H58V62M60 62V24H68V62M70 62V16H78V62M80 62V28H88V62"
            fill={isLightBg ? "#061a3c" : "#ffffff"}
          />

          {/* Left Secondary House Roof */}
          <path
            d="M20 67L38 52L54 65"
            fill={isLightBg ? "#ffffff" : "#061a3c"}
            stroke="url(#vijayaGold)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Left House Windows */}
          <rect x="34" y="61" width="3" height="3" fill="url(#vijayaGold)" />
          <rect x="39" y="61" width="3" height="3" fill="url(#vijayaGold)" />

          {/* Main Center-Right House Roof */}
          <path
            d="M42 68L66 47L90 68"
            fill={isLightBg ? "#ffffff" : "#061a3c"}
            stroke="url(#vijayaGold)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Main House 2x2 Windows */}
          <rect x="61.5" y="57" width="3.5" height="3.5" fill="url(#vijayaGold)" />
          <rect x="67" y="57" width="3.5" height="3.5" fill="url(#vijayaGold)" />
          <rect x="61.5" y="62.5" width="3.5" height="3.5" fill="url(#vijayaGold)" />
          <rect x="67" y="62.5" width="3.5" height="3.5" fill="url(#vijayaGold)" />

          {/* Right Small Wing Roof */}
          <path
            d="M78 67L90 56L102 67"
            fill={isLightBg ? "#ffffff" : "#061a3c"}
            stroke="url(#vijayaGold)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Curved Gold Swoop Under Roofs */}
          <path
            d="M14 77C38 69 82 69 106 77"
            stroke="url(#vijayaGold)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Brand Typography matching the uploaded logo */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-bold tracking-[0.14em] bg-gradient-to-r from-[#f6dd84] via-[#d4af37] to-[#c49726] bg-clip-text text-transparent ${
            isLarge ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
          }`}
        >
          VIJAYA
        </span>
        <span
          className={`text-[8px] md:text-[9px] font-semibold tracking-[0.22em] uppercase mt-1 pb-1 border-b border-[#d4af37]/70 ${
            isLightBg ? "text-[#061a3c]" : "text-white"
          }`}
        >
          CONSTRUCTIONS &amp; INTERIORS
        </span>
      </div>
    </Link>
  );
}
