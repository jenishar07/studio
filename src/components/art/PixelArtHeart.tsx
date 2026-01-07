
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
        {/* Main Heart Color */}
        <path d="M6 4 h2 v2 h-2 z" fill="#f472b6" />
        <path d="M8 2 h2 v2 h-2 z" fill="#f472b6" />
        <path d="M10 4 h2 v2 h-2 z" fill="#f472b6" />
        <path d="M14 2 h2 v2 h-2 z" fill="#f472b6" />
        <path d="M16 4 h2 v2 h-2 z" fill="#f472b6" />
        <path d="M4 6 h2 v2 h-2 z" fill="#f472b6" />
        <path d="M18 6 h2 v2 h-2 z" fill="#f472b6" />
        <path d="M6 8 h12 v2 h-12 z" fill="#f472b6" />
        <path d="M8 10 h8 v2 h-8 z" fill="#f472b6" />
        <path d="M10 12 h4 v2 h-4 z" fill="#f472b6" />

        {/* Shading */}
        <path d="M4 8 h16 v2 h-16 z" fill="#ec4899" />
        <path d="M6 10 h12 v2 h-12 z" fill="#ec4899" />
        <path d="M8 12 h8 v2 h-8 z" fill="#ec4899" />
        <path d="M10 14 h4 v2 h-4 z" fill="#ec4899" />
        <path d="M12 16 h2 v2 h-2 z" fill="#db2777" />

        {/* Highlight */}
        <rect x="8" y="4" width="2" height="2" fill="#f9a8d4" />
        <rect x="6" y="6" width="2" height="2" fill="#f9a8d4" />

      </g>
    </svg>
  );

  export default PixelArtHeart;
