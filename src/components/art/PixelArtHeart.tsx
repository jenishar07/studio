
import { cn } from "@/lib/utils";

const PixelArtHeart = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 13 13"
    className={cn("w-5 h-5", className)}
    style={{ imageRendering: "pixelated" }}
  >
    {/* Main heart */}
    <path
      fill="#f472b6"
      d="
        M2 1H4V2H5V1H7V2H8V1H10V3H11V5H10V6H9V7H8V8H7V9H6V10H5V9H4V8H3V7H2V6H1V5H2V3Z
      "
    />
    {/* Highlight */}
    <path
      fill="#f9a8d4"
      d="
        M3 2H4V3H5V2H6V3H7V4H6V3H5V4H4V3H3Z
      "
    />
  </svg>
);

export default PixelArtHeart;
