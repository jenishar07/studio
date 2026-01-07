
// A component that renders a pixel art bow using inline SVG
import { cn } from "@/lib/utils";

const PixelArtBow = ({ className }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 32"
      className={cn("w-10 h-8", className)}
      style={{ imageRendering: 'pixelated' }}
    >
      <g fill="none">
        {/* Main Bow color: #f472b6 (pink-500), Shading: #ec4899 (pink-600), Darker Shading: #db2777 (pink-700), Highlight: #f9a8d4 (pink-400), Lighter Highlight: #fbcfe8 (pink-300) */}
        
        {/* Left Loop */}
        <rect x="6" y="4" width="12" height="2" fill="#f472b6" />
        <rect x="4" y="6" width="16" height="2" fill="#f472b6" />
        <rect x="3" y="8" width="18" height="2" fill="#f472b6" />
        <rect x="2" y="10" width="18" height="2" fill="#f472b6" />
        <rect x="3" y="12" width="16" height="2" fill="#f472b6" />
        <rect x="4" y="14" width="14" height="2" fill="#f472b6" />
        <rect x="6" y="16" width="10" height="2" fill="#f472b6" />
        <rect x="8" y="18" width="6" height="2" fill="#f472b6" />

        {/* Left Loop Shading */}
        <rect x="8" y="18" width="6" height="1" fill="#ec4899" />
        <rect x="6" y="16" width="10" height="1" fill="#ec4899" />
        <rect x="4" y="14" width="14" height="1" fill="#ec4899" />
        <rect x="3" y="12" width="2" height="2" fill="#ec4899" />
        <rect x="2" y="10" width="1" height="2" fill="#ec4899" />
        <rect x="15" y="12" width="2" height="2" fill="#ec4899" />

        {/* Left Loop Highlight */}
        <rect x="6" y="5" width="4" height="1" fill="#f9a8d4" />
        <rect x="4" y="7" width="6" height="1" fill="#f9a8d4" />
        <rect x="3" y="9" width="6" height="1" fill="#fbcfe8" />
        <rect x="4" y="10" width="4" height="1" fill="#fbcfe8" />

        {/* Right Loop */}
        <rect x="22" y="4" width="12" height="2" fill="#f472b6" />
        <rect x="20" y="6" width="16" height="2" fill="#f472b6" />
        <rect x="19" y="8" width="18" height="2" fill="#f472b6" />
        <rect x="20" y="10" width="18" height="2" fill="#f472b6" />
        <rect x="21" y="12" width="16" height="2" fill="#f472b6" />
        <rect x="22" y="14" width="14" height="2" fill="#f472b6" />
        <rect x="24" y="16" width="10" height="2" fill="#f472b6" />
        <rect x="26" y="18" width="6" height="2" fill="#f472b6" />

        {/* Right Loop Shading */}
        <rect x="26" y="18" width="6" height="1" fill="#ec4899" />
        <rect x="24" y="16" width="10" height="1" fill="#ec4899" />
        <rect x="22" y="14" width="14" height="1" fill="#ec4899" />
        <rect x="35" y="10" width="1" height="2" fill="#ec4899" />
        <rect x="33" y="12" width="2" height="2" fill="#ec4899" />
        <rect x="23" y="12" width="2" height="2" fill="#ec4899" />

        {/* Right Loop Highlight */}
        <rect x="30" y="5" width="4" height="1" fill="#f9a8d4" />
        <rect x="30" y="7" width="6" height="1" fill="#f9a8d4" />
        <rect x="31" y="9" width="6" height="1" fill="#fbcfe8" />
        <rect x="32" y="10" width="4" height="1" fill="#fbcfe8" />

        {/* Center Knot */}
        <rect x="16" y="8" width="8" height="12" fill="#f472b6" />
        <rect x="17" y="7" width="6" height="14" fill="#f472b6" />
        <rect x="18" y="6" width="4" height="16" fill="#f472b6" />

        {/* Center Knot Shading */}
        <rect x="18" y="21" width="4" height="1" fill="#ec4899" />
        <rect x="17" y="20" width="1" height="1" fill="#ec4899" />
        <rect x="22" y="20" width="1" height="1" fill="#ec4899" />
        <rect x="16" y="11" width="2" height="2" fill="#ec4899" />
        <rect x="22" y="11" width="2" height="2" fill="#ec4899" />
        <rect x="18" y="6" width="4" height="1" fill="#db2777" />
        <rect x="17" y="7" width="1" height="1" fill="#db2777" />
        <rect x="22" y="7" width="1" height="1" fill="#db2777" />


        {/* Center Knot Highlight */}
        <rect x="18" y="9" width="4" height="2" fill="#f9a8d4" />
        <rect x="19" y="8" width="2" height="4" fill="#f9a8d4" />

        {/* Tails */}
        <rect x="12" y="20" width="4" height="4" fill="#f472b6" />
        <rect x="10" y="22" width="4" height="4" fill="#f472b6" />
        <rect x="8" y="24" width="4" height="4" fill="#f472b6" />
        <rect x="6" y="26" width="4" height="4" fill="#f472b6" />
        <rect x="24" y="20" width="4" height="4" fill="#f472b6" />
        <rect x="26" y="22" width="4" height="4" fill="#f472b6" />
        <rect x="28" y="24" width="4" height="4" fill="#f472b6" />
        <rect x="30" y="26" width="4" height="4" fill="#f472b6" />

        {/* Tails Shading */}
        <rect x="12" y="23" width="4" height="1" fill="#ec4899" />
        <rect x="10" y="25" width="4" height="1" fill="#ec4899" />
        <rect x="8" y="27" width="4" height="1" fill="#ec4899" />
        <rect x="6" y="29" width="4" height="1" fill="#ec4899" />
        <rect x="24" y="23" width="4" height="1" fill="#ec4899" />
        <rect x="26" y="25" width="4" height="1" fill="#ec4899" />
        <rect x="28" y="27" width="4" height="1" fill="#ec4899" />
        <rect x="30" y="29" width="4" height="1" fill="#ec4899" />
      </g>
    </svg>
  );

  export default PixelArtBow;
