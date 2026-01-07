
// A component that renders a pixel art heart using inline SVG
import { cn } from "@/lib/utils";

const PixelArtHeart = ({ className }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={cn("w-6 h-6", className)}
      style={{ imageRendering: 'pixelated' }}
    >
      <g fill="none">
        {/* Main Body */}
        <path d="M4 8 h2 v2 h-2 z" fill="#f472b6" />
        <path d="M18 8 h2 v2 h-2 z" fill="#f472b6" />
        <path d="M6 6 h2 v2 h-2 z" fill="#f472b6" />
        <path d="M16 6 h2 v2 h-2 z" fill="#f472b6" />
        <path d="M8 4 h8 v2 h-8 z" fill="#f472b6" />
        <path d="M6 10 h12 v2 h-12 z" fill="#f472b6" />
        <path d="M8 12 h8 v2 h-8 z" fill="#f472b6" />
        <path d="M10 14 h4 v2 h-2 z" fill="#f472b6" />
        
        {/* Shading */}
        <path d="M4 10 h2 v2 h-2 z" fill="#ec4899" />
        <path d="M18 10 h2 v2 h-2 z" fill="#ec4899" />
        <path d="M6 12 h2 v2 h-2 z" fill="#ec4899" />
        <path d="M16 12 h2 v2 h-2 z" fill="#ec4899" />
        <path d="M8 14 h2 v2 h-2 z" fill="#ec4899" />
        <path d="M14 14 h2 v2 h-2 z" fill="#ec4899" />
        <path d="M10 16 h4 v2 h-4 z" fill="#ec4899" />
        <path d="M12 18 h2 v2 h-2 z" fill="#db2777" />
        
        {/* Highlight */}
        <rect x="8" y="6" width="2" height="2" fill="#f9a8d4" />
      </g>
    </svg>
  );

  export default PixelArtHeart;
