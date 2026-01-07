// A component that renders a pixel art cherry using inline SVG
const PixelArtCherry = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      width="28"
      height="28"
      style={{ imageRendering: 'pixelated' }}
    >
      <g fill="none">
        {/* Stem and Leaf */}
        <rect x="9" y="1" width="1" height="1" fill="#a3e635" />
        <rect x="8" y="2" width="1" height="1" fill="#a3e635" />
        <rect x="7" y="3" width="1" height="1" fill="#84cc16" />
        <rect x="6" y="4" width="1" height="1" fill="#84cc16" />
        <rect x="10" y="2" width="1" height="1" fill="#a3e635" />
        <rect x="11" y="3" width="1" height="1" fill="#a3e635" />
        <rect x="12" y="4" width="1" height="1" fill="#84cc16" />
        <rect x="13" y="5" width="1" height="1" fill="#84cc16" />
        <rect x="11" y="1" width="2" height="1" fill="#d9f99d" />
        <rect x="12" y="0" width="2" height="1" fill="#d9f99d" />
        
        {/* Left Cherry */}
        <rect x="4" y="6" width="6" height="1" fill="#fda4af" />
        <rect x="3" y="7" width="8" height="1" fill="#f9a8d4" />
        <rect x="2" y="8" width="9" height="1" fill="#f9a8d4" />
        <rect x="2" y="9" width="10" height="1" fill="#f472b6" />
        <rect x="2" y="10" width="10" height="1" fill="#f472b6" />
        <rect x="3" y="11" width="8" height="1" fill="#ec4899" />
        <rect x="4" y="12" width="6" height="1" fill="#db2777" />
        <rect x="5" y="13" width="4" height="1" fill="#be185d" />
        {/* Highlight */}
        <rect x="4" y="8" width="2" height="1" fill="#fbcfe8" />
        <rect x="5" y="9" width="1" height="1" fill="#fbcfe8" />

        {/* Right Cherry */}
        <rect x="11" y="7" width="6" height="1" fill="#fda4af" />
        <rect x="10" y="8" width="8" height="1" fill="#f9a8d4" />
        <rect x="9" y="9" width="9" height="1" fill="#f9a8d4" />
        <rect x="9" y="10" width="10" height="1" fill="#f472b6" />
        <rect x="9" y="11" width="10" height="1" fill="#f472b6" />
        <rect x="10" y="12" width="8" height="1" fill="#ec4899" />
        <rect x="11" y="13" width="6" height="1" fill="#db2777" />
        <rect x="12" y="14" width="4" height="1" fill="#be185d" />
        {/* Highlight */}
        <rect x="11" y="9" width="2" height="1" fill="#fbcfe8" />
        <rect x="12" y="10" width="1" height="1" fill="#fbcfe8" />
      </g>
    </svg>
  );

  export default PixelArtCherry;
  