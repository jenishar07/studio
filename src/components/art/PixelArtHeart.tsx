
// A component that renders a pixel art heart using inline SVG
import { cn } from "@/lib/utils";

const PixelArtHeart = ({ className }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 18"
      className={cn("w-5 h-4.5", className)}
      style={{ imageRendering: 'pixelated' }}
    >
        <path
            fill="#f472b6"
            d="M5 0h2v1h1v1h1v1h2V2h1V1h1V0h2v1h1v1h1v1h1v2h-1v1h-1v1h-1v1h-1v1h-2v-1H9v-1H8V8H7V7H6V5H5V4h1V3h1V2H5V0M3 5h1v1h1v2H4V7H3V5m12 0h1v2h-1V5m-1 2h-1v1H2v1h1v1h1v1h1v1h1v1h2v-1h1v-1h1v-1h1v-1h1v-1h1V8h-1V7Z"
        />
    </svg>
  );

  export default PixelArtHeart;
