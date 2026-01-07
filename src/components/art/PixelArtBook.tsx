
// A component that renders a pixel art book using inline SVG
import { cn } from "@/lib/utils";

const PixelArtBook = ({ className }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      className={cn("w-8 h-8", className)}
      style={{ imageRendering: 'pixelated' }}
    >
      <g fill="none">
        {/* Book Cover: Main #f472b6 (pink-500), Shading #ec4899 (pink-600), Highlight #f9a8d4 (pink-400) */}
        <path d="M4 2 H28 V30 H4 Z" fill="#f472b6" />
        <rect x="4" y="2" width="24" height="1" fill="#f9a8d4" /> {/* Top edge highlight */}
        <rect x="4" y="3" width="1" height="27" fill="#f9a8d4" /> {/* Left edge highlight */}
        
        <rect x="5" y="29" width="23" height="1" fill="#ec4899" /> {/* Bottom edge shade */}
        <rect x="27" y="3" width="1" height="27" fill="#ec4899" /> {/* Right edge shade */}

        {/* Spine */}
        <rect x="4" y="2" width="4" height="28" fill="#db2777" />
        <rect x="4" y="2" width="1" height="28" fill="#fbcfe8" />
        <rect x="7" y="2" width="1" height="28" fill="#be185d" />
        
        {/* Pages */}
        <rect x="8" y="4" width="18" height="24" fill="#fff" />
        <rect x="9" y="5" width="16" height="22" fill="#fdf2f8" />
        <path d="M10 7 h14 v1 h-14 z" fill="#e5e7eb" />
        <path d="M10 9 h14 v1 h-14 z" fill="#e5e7eb" />
        <path d="M10 11 h10 v1 h-10 z" fill="#e5e7eb" />
        <path d="M10 13 h14 v1 h-14 z" fill="#e5e7eb" />
        <path d="M10 15 h12 v1 h-12 z" fill="#e5e7eb" />

        {/* Bookmark Ribbon */}
        <path d="M15 2 h2 v10 l-1 1 l-1 -1 Z" fill="#fde047" />
        <rect x="16" y="2" width="1" height="9" fill="#facc15" />
      </g>
    </svg>
  );

  export default PixelArtBook;
