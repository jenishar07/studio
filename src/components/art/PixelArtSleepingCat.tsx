// A component that renders a pixel art sleeping cat using inline SVG
import { cn } from "@/lib/utils";

const PixelArtSleepingCat = ({ className }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      className={cn("w-8 h-8", className)}
      style={{ imageRendering: 'pixelated' }}
    >
      <g fill="none">
        {/* Body */}
        <path d="M6 18 h20 v6 h-20 z" fill="#f9a8d4" />
        <path d="M7 16 h18 v2 h-18 z" fill="#f9a8d4" />
        <path d="M9 14 h14 v2 h-14 z" fill="#f9a8d4" />
        
        {/* Shadow */}
        <rect x="6" y="24" width="20" height="2" fill="#ec4899" />
        
        {/* Head */}
        <rect x="19" y="10" width="8" height="6" fill="#f472b6" />
        <rect x="20" y="9" width="6" height="1" fill="#f472b6" />
        
        {/* Ears */}
        <rect x="20" y="8" width="2" height="1" fill="#db2777" />
        <rect x="24" y="8" width="2" height="1" fill="#db2777" />
        <rect x="21" y="7" width="1" height="1" fill="#fbcfe8" />
        <rect x="25" y="7" width="1" height="1" fill="#fbcfe8" />

        {/* Face */}
        <rect x="21" y="13" width="1" height="1" fill="#be185d" />
        <rect x="25" y="13" width="1" height="1" fill="#be185d" />
        <rect x="23" y="14" width="1" height="1" fill="#be185d" />
        
        {/* Tail */}
        <path d="M4 20 h2 v2 h-2 z" fill="#f472b6" />
        <path d="M3 22 h2 v2 h-2 z" fill="#f472b6" />
        <path d="M2 24 h2 v2 h-2 z" fill="#f472b6" />
        
        {/* Zzz */}
        <path d="M28 8 h2 v1 h-2 z" fill="#fff" />
        <path d="M29 9 h2 v1 h-2 z" fill="#fff" />
        <path d="M28 10 h2 v1 h-2 z" fill="#fff" />
      </g>
    </svg>
  );

export default PixelArtSleepingCat;
