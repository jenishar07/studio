// A component that renders a pixel art heart using inline SVG
import { cn } from "@/lib/utils";

const PixelArtHeart = ({ className }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 13 13"
      className={cn("w-5 h-5", className)}
      style={{ imageRendering: 'pixelated' }}
    >
        <path fill="#f472b6" d="M1 4H2V3H3V2H4V1H5V0H8V1H9V2H10V3H11V4H12V7H11V8H10V9H9V10H8V11H5V10H4V9H3V8H2V7H1V4Z" />
        <path fill="#f9a8d4" d="M2 5H3V4H4V3H5V2H7V1H8V2H9V3H10V4H11V5H10V6H9V5H8V4H5V5H4V6H3V5H2Z" />
    </svg>
  );

  export default PixelArtHeart;
