// A component that renders a pixel art potted plant using inline SVG
import { cn } from "@/lib/utils";

const PixelArtPottedPlant = ({ className }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      className={cn("w-8 h-8", className)}
      style={{ imageRendering: 'pixelated' }}
    >
      <g fill="none">
        {/* Pot */}
        <rect x="8" y="20" width="16" height="10" fill="#f472b6" />
        <rect x="8" y="20" width="16" height="1" fill="#f9a8d4" />
        <rect x="6" y="22" width="20" height="2" fill="#ec4899" />
        <rect x="6" y="22" width="20" height="1" fill="#f472b6" />

        {/* Dirt */}
        <rect x="9" y="21" width="14" height="3" fill="#854d0e" />

        {/* Plant */}
        <rect x="15" y="15" width="2" height="6" fill="#166534" />
        
        {/* Left Leaf */}
        <rect x="11" y="16" width="4" height="2" fill="#22c55e" />
        <rect x="12" y="15" width="2" height="1" fill="#4ade80" />
        <rect x="10" y="17" width="1" height="2" fill="#16a34a" />

        {/* Right Leaf */}
        <rect x="17" y="13" width="4" height="2" fill="#22c55e" />
        <rect x="18" y="12" width="2" height="1" fill="#4ade80" />
        <rect x="21" y="14" width="1" height="2" fill="#16a34a" />

        {/* Top Leaves */}
        <rect x="14" y="10" width="4" height="5" fill="#22c55e" />
        <rect x="15" y="9" width="2" height="1" fill="#4ade80" />
        <rect x="13" y="11" width="1" height="3" fill="#16a34a" />
        <rect x="18" y="11" width="1" height="3" fill="#16a34a" />
      </g>
    </svg>
  );

  export default PixelArtPottedPlant;
