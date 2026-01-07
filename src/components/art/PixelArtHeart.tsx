
// A component that renders a pixel art heart using inline SVG
import { cn } from "@/lib/utils";

const PixelArtHeart = ({ className }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 13 12"
      className={cn("w-5 h-5", className)}
      style={{ imageRendering: 'pixelated' }}
    >
      <path
        fill="#f472b6"
        d="M2 0h2v1h1v1h1v1h1V2h1V1h1V0h2v1h1v1h1v2h-1v1h-1v1H9v1H4V7H3V6H2V5H1V3h1V1h1V0Z"
      />
    </svg>
  );

  export default PixelArtHeart;
