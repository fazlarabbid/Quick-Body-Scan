// SVG Silhouette Data URL representing a neutral standing body pose
export const SAMPLE_SILHOUETTE_DATA_URL = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 550" width="100%" height="100%">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#2A2E1F"/>
      <stop offset="100%" stop-color="#191B12"/>
    </linearGradient>
  </defs>
  <rect width="400" height="550" fill="url(#bgGrad)"/>
  <g fill="#EFECE3" opacity="0.88">
    <!-- Head -->
    <circle cx="200" cy="85" r="32" />
    <!-- Neck -->
    <path d="M190 115 h20 v20 h-20 z" />
    <!-- Shoulders & Torso -->
    <path d="M135 142 c0-12 18-18 65-18 s65 6 65 18 l-10 130 c-2 20-15 35-35 38 h-40 c-20-3-33-18-35-38 z" />
    <!-- Arms -->
    <path d="M132 142 c-8 2-18 20-22 65 s-10 110-14 135 c-2 10-12 10-14 0 s10-85 18-140 c6-42 18-62 32-60 z" />
    <path d="M268 142 c8 2 18 20 22 65 s10 110 14 135 c2 10 12 10 14 0 s-10-85-18-140 c-6-42-18-62-32-60 z" />
    <!-- Legs -->
    <path d="M162 290 h32 v210 c0 12-16 12-18 0 l-14-110 z" />
    <path d="M206 290 h32 v210 c0 12-16 12-18 0 l-14-110 z" />
  </g>
  <!-- Scanner Overlay Lines -->
  <line x1="80" y1="200" x2="320" y2="200" stroke="#8A8A80" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.6"/>
  <line x1="80" y1="360" x2="320" y2="360" stroke="#8A8A80" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.6"/>
  <text x="200" y="525" text-anchor="middle" fill="#8A8A80" font-family="sans-serif" font-size="11" letter-spacing="2">SAMPLE POSE SILHOUETTE</text>
</svg>
`)}`;
