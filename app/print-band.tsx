// A screen-printed landscape band: vermilion sky, cream clouds, layered
// indigo ridges and a straw foreground, each layer with a halftone dot screen.
export default function PrintBand() {
  return (
    <svg
      className="print-band"
      viewBox="0 0 1200 260"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Screen-printed mountain ridges under a vermilion sky"
    >
      <defs>
        <pattern id="dots-sky" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
          <circle cx="3" cy="3" r="1.3" fill="#9a3322" opacity="0.45" />
        </pattern>
        <pattern id="dots-light" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="2.5" cy="2.5" r="1" fill="#f7ecd4" opacity="0.35" />
        </pattern>
        <pattern id="dots-dark" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="2.5" cy="2.5" r="1.2" fill="#14202f" opacity="0.5" />
        </pattern>
        <pattern id="dots-straw" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(75)">
          <circle cx="2.5" cy="2.5" r="1.1" fill="#6e5c49" opacity="0.45" />
        </pattern>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9472a" />
          <stop offset="1" stopColor="#de7a4c" />
        </linearGradient>
      </defs>

      {/* sky */}
      <rect width="1200" height="260" fill="url(#sky)" />
      <rect width="1200" height="260" fill="url(#dots-sky)" />

      {/* clouds */}
      <g fill="#f7ecd4">
        <path d="M80 118c10-22 38-26 52-12 8-20 40-24 54-4 18-8 40 2 42 22H70c-6-2-4-6 10-6z" />
        <path d="M820 96c12-26 46-30 62-12 10-24 50-26 64-2 22-10 50 4 50 28H808c-8-2-6-14 12-14z" />
        <path d="M1040 140c8-16 30-18 40-6 8-14 32-16 42 0 16-6 34 4 34 18h-128c-4-2-2-12 12-12z" />
      </g>
      <rect width="1200" height="260" fill="url(#dots-sky)" opacity="0.35" />

      {/* far ridge */}
      <path
        d="M0 160 L90 128 L170 146 L260 112 L350 140 L440 104 L540 134 L640 98 L740 130 L840 108 L940 138 L1040 112 L1130 132 L1200 120 V260 H0z"
        fill="#6f86a0"
      />
      <path
        d="M0 160 L90 128 L170 146 L260 112 L350 140 L440 104 L540 134 L640 98 L740 130 L840 108 L940 138 L1040 112 L1130 132 L1200 120 V260 H0z"
        fill="url(#dots-light)"
      />

      {/* middle ridge */}
      <path
        d="M0 196 C80 170 140 150 220 162 C300 174 360 140 450 146 C540 152 600 182 690 170 C780 158 850 132 940 146 C1030 160 1100 178 1200 160 V260 H0z"
        fill="#2b4263"
      />
      <path
        d="M0 196 C80 170 140 150 220 162 C300 174 360 140 450 146 C540 152 600 182 690 170 C780 158 850 132 940 146 C1030 160 1100 178 1200 160 V260 H0z"
        fill="url(#dots-dark)"
        opacity="0.6"
      />

      {/* near ridge */}
      <path
        d="M0 226 C120 204 220 196 330 208 C440 220 520 198 620 204 C720 210 820 228 940 214 C1040 202 1120 206 1200 214 V260 H0z"
        fill="#1f3049"
      />

      {/* straw foreground terraces */}
      <path
        d="M0 246 C160 236 300 232 460 240 C620 248 760 236 920 238 C1040 240 1120 244 1200 240 V260 H0z"
        fill="#c99a4e"
      />
      <path
        d="M0 246 C160 236 300 232 460 240 C620 248 760 236 920 238 C1040 240 1120 244 1200 240 V260 H0z"
        fill="url(#dots-straw)"
      />
      <path
        d="M0 246 C160 236 300 232 460 240 C620 248 760 236 920 238 C1040 240 1120 244 1200 240"
        fill="none"
        stroke="#221c18"
        strokeWidth="1.5"
      />
    </svg>
  );
}
