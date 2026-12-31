/**
 * Elegant mathematical & mechanical-wave SVG illustration for the Cover Slide.
 * Crisp geometry, coordinate axes, harmonic curves, subtle gears, and math symbols.
 */
export function CoverIllustration() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[18px] bg-gradient-to-br from-sky-50 via-white to-violet-50 p-5 sm:p-6">
      <svg
        viewBox="0 0 560 440"
        className="h-full w-full max-w-[540px]"
        role="img"
        aria-label="Ilustrasi geometri, grafik fungsi, angka, dan pola gelombang mekanis matematika"
      >
        <defs>
          <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="50%" stopColor="#0d9488" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
          <linearGradient id="waveGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="triFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="areaFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0" />
          </linearGradient>
          <pattern id="smallGrid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#94a3b8" strokeOpacity="0.16" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Precision blueprint grid */}
        <rect x="20" y="20" width="520" height="400" rx="20" fill="url(#smallGrid)" />
        <rect
          x="20"
          y="20"
          width="520"
          height="400"
          rx="20"
          fill="none"
          stroke="url(#waveGrad1)"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />

        {/* Rotating precision mechanical gears */}
        <g transform="translate(432, 108)">
          <g className="mech-gear-spin">
            <circle r="48" fill="none" stroke="#7c3aed" strokeOpacity="0.24" strokeWidth="2" />
            <circle r="34" fill="#ffffff" fillOpacity="0.82" stroke="#7c3aed" strokeOpacity="0.38" strokeWidth="2" />
            <circle r="10" fill="#7c3aed" fillOpacity="0.18" stroke="#7c3aed" strokeWidth="2" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <rect
                key={deg}
                x="-4"
                y="-54"
                width="8"
                height="10"
                rx="2"
                fill="#7c3aed"
                fillOpacity="0.28"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
        </g>

        <g transform="translate(116, 334)">
          <g className="mech-gear-spin-reverse">
            <circle r="36" fill="none" stroke="#0d9488" strokeOpacity="0.26" strokeWidth="2" />
            <circle r="24" fill="#ffffff" fillOpacity="0.85" stroke="#0d9488" strokeOpacity="0.42" strokeWidth="2" />
            <circle r="7" fill="#0d9488" fillOpacity="0.2" stroke="#0d9488" strokeWidth="2" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <rect
                key={deg}
                x="-3.5"
                y="-42"
                width="7"
                height="9"
                rx="2"
                fill="#0d9488"
                fillOpacity="0.3"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
        </g>

        {/* Coordinate axes */}
        <line x1="68" y1="242" x2="496" y2="242" stroke="#475569" strokeOpacity="0.45" strokeWidth="1.75" />
        <line x1="176" y1="68" x2="176" y2="378" stroke="#475569" strokeOpacity="0.45" strokeWidth="1.75" />
        <polygon points="496,242 487,237 487,247" fill="#475569" fillOpacity="0.55" />
        <polygon points="176,68 171,77 181,77" fill="#475569" fillOpacity="0.55" />
        <text x="486" y="262" fill="#334155" fontSize="14" fontFamily="IBM Plex Mono, monospace" fontWeight="600">x</text>
        <text x="158" y="80" fill="#334155" fontSize="14" fontFamily="IBM Plex Mono, monospace" fontWeight="600">y</text>

        {/* Geometric inscribed triangle & projection lines */}
        <polygon
          points="176,120 356,242 176,242"
          fill="url(#triFill)"
          stroke="#0284c7"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect x="176" y="226" width="16" height="16" fill="none" stroke="#0284c7" strokeWidth="1.5" />
        <line x1="176" y1="120" x2="296" y2="242" stroke="#0d9488" strokeWidth="1.5" strokeDasharray="5 5" />

        {/* Integral curve + shaded region */}
        <path
          d="M 86 242 C 136 168, 224 148, 290 198 C 350 242, 412 132, 476 112 L 476 242 Z"
          fill="url(#areaFill)"
        />
        <path
          d="M 86 242 C 136 168, 224 148, 290 198 C 350 242, 412 132, 476 112"
          fill="none"
          stroke="url(#waveGrad1)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Animated harmonic mechanical sine wave */}
        <path
          d="M 60 286 Q 112 224, 164 286 T 268 286 T 372 286 T 476 286"
          fill="none"
          stroke="url(#waveGrad2)"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="mech-wave-line"
        />

        {/* Exponential sequence mini bar chart (bottom right) */}
        <g transform="translate(278, 304)">
          <rect x="0" y="56" width="24" height="18" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.2" />
          <rect x="34" y="44" width="24" height="30" rx="4" fill="#99f6e4" stroke="#0d9488" strokeWidth="1.2" />
          <rect x="68" y="28" width="24" height="46" rx="4" fill="#c7d2fe" stroke="#6366f1" strokeWidth="1.2" />
          <rect x="102" y="10" width="24" height="64" rx="4" fill="#ddd6fe" stroke="#7c3aed" strokeWidth="1.2" />
          <rect x="136" y="-8" width="24" height="82" rx="4" fill="#0284c7" fillOpacity="0.85" />
          <text x="5" y="90" fill="#475569" fontSize="10" fontFamily="IBM Plex Mono, monospace">2⁰</text>
          <text x="39" y="90" fill="#475569" fontSize="10" fontFamily="IBM Plex Mono, monospace">2¹</text>
          <text x="73" y="90" fill="#475569" fontSize="10" fontFamily="IBM Plex Mono, monospace">2²</text>
          <text x="107" y="90" fill="#475569" fontSize="10" fontFamily="IBM Plex Mono, monospace">2³</text>
          <text x="141" y="90" fill="#0369a1" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600">2ⁿ</text>
        </g>

        {/* Key geometric nodes */}
        {[
          { cx: 176, cy: 120, color: '#0284c7' },
          { cx: 290, cy: 198, color: '#0d9488' },
          { cx: 356, cy: 242, color: '#7c3aed' },
          { cx: 476, cy: 112, color: '#0284c7' },
        ].map((pt, i) => (
          <g key={i}>
            <circle cx={pt.cx} cy={pt.cy} r="7.5" fill="#ffffff" stroke={pt.color} strokeWidth="2.5" />
            <circle cx={pt.cx} cy={pt.cy} r="2.8" fill={pt.color} />
          </g>
        ))}

        {/* Floating clean math labels */}
        <g fontFamily="IBM Plex Mono, monospace" fontWeight="600">
          <rect x="64" y="54" width="102" height="30" rx="8" fill="#ffffff" stroke="#bae6fd" strokeWidth="1.5" />
          <text x="78" y="74" fill="#0369a1" fontSize="13">P(A) = n/S</text>

          <rect x="206" y="100" width="96" height="30" rx="8" fill="#ffffff" stroke="#99f6e4" strokeWidth="1.5" />
          <text x="219" y="120" fill="#0f766e" fontSize="13">f(x) = 2ⁿ</text>

          <rect x="332" y="176" width="144" height="30" rx="8" fill="#ffffff" stroke="#ddd6fe" strokeWidth="1.5" />
          <text x="345" y="196" fill="#6d28d9" fontSize="13">θ → 200..800</text>
        </g>

        {/* Subtle geometric circle arc */}
        <circle cx="176" cy="242" r="98" fill="none" stroke="#0284c7" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="4 6" />
        <text x="204" y="232" fill="#0369a1" fontSize="12" fontFamily="IBM Plex Mono, monospace">α</text>
      </svg>
    </div>
  );
}
