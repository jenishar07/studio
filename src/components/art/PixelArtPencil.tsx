// A component that renders a pixel art pencil using inline SVG
import { cn } from "@/lib/utils";

const PixelArtPencil = ({ className }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 50 50"
      className={cn("w-10 h-10", className)}
      style={{ imageRendering: 'pixelated' }}
    >
        <g transform="rotate(135 25 25)">
            {/* Eraser */}
            <rect x="5" y="23" width="4" height="4" fill="#FFC0CB" />
            <rect x="6" y="22" width="2" height="6" fill="#FFC0CB" />
            
            {/* Ferrule (metal part) */}
            <rect x="9" y="23" width="3" height="4" fill="#C0C0C0" />
            <rect x="10" y="22" width="1" height="6" fill="#C0C0C0" />
            <rect x="9" y="24" width="3" height="2" fill="#A9A9A9" />

            {/* Body */}
            <rect x="12" y="23" width="23" height="4" fill="#F472B6" />
            <rect x="12" y="24" width="23" height="2" fill="#EC4899" />
            <rect x="12" y="23" width="22" height="1" fill="#F9A8D4" />

             {/* Wood Casing */}
            <rect x="35" y="23" width="4" height="4" fill="#DEB887" />
            <rect x="36" y="22" width="2" height="6" fill="#DEB887" />
            <rect x="35" y="24" width="4" height="2" fill="#D2B48C" />
           
            {/* Graphite Tip */}
            <rect x="39" y="24" width="2" height="2" fill="#2F2F2F" />
            <rect x="39" y="23" width="1" height="4" fill="#2F2F2F" />
      </g>
    </svg>
  );

  export default PixelArtPencil;