import React from 'react';

/**
 * Animated construction-site hero illustration:
 * drifting clouds, glowing sun halo, hoisting tower crane, mobile crane with pulsing beacon & GPS radar.
 */
export const HeroArt = () => (
  <svg viewBox="0 0 560 470" role="img" aria-label="Animated cranes lifting at a construction site" className="cz-heroart">
    <defs>
      <linearGradient id="czSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#dceafa" />
        <stop offset="0.6" stopColor="#eef5fd" />
        <stop offset="1" stopColor="#f8fbff" />
      </linearGradient>
      <linearGradient id="czAmber" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fbbf24" />
        <stop offset="1" stopColor="#ea7a0b" />
      </linearGradient>
      <linearGradient id="czBlue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2575dc" />
        <stop offset="1" stopColor="#1451a3" />
      </linearGradient>
      <pattern id="czBlueprint" width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#1f6fd1" strokeOpacity="0.06" strokeWidth="1" />
      </pattern>
    </defs>

    {/* sky backdrop + blueprint grid */}
    <rect x="10" y="10" width="540" height="450" rx="36" fill="url(#czSky)" />
    <rect x="10" y="10" width="540" height="450" rx="36" fill="url(#czBlueprint)" />

    {/* animated sun & halo */}
    <g className="cz-svg-sun">
      <circle cx="455" cy="102" r="76" fill="#fbbf24" opacity="0.14" className="cz-svg-pulse-slow" />
      <circle cx="455" cy="102" r="56" fill="#fbbf24" opacity="0.22" />
      <circle cx="455" cy="102" r="40" fill="url(#czAmber)" opacity="0.92" />
    </g>

    {/* drifting clouds */}
    <g className="cz-svg-cloud-a" opacity="0.82">
      <rect x="64" y="96" width="84" height="22" rx="11" fill="#ffffff" />
      <circle cx="90" cy="96" r="14" fill="#ffffff" />
      <circle cx="116" cy="92" r="18" fill="#ffffff" />
    </g>
    <g className="cz-svg-cloud-b" opacity="0.7">
      <rect x="310" y="138" width="72" height="18" rx="9" fill="#ffffff" />
      <circle cx="332" cy="138" r="12" fill="#ffffff" />
      <circle cx="354" cy="135" r="15" fill="#ffffff" />
    </g>

    {/* skyline */}
    <g fill="#c9dcf5">
      <rect x="40" y="250" width="70" height="170" rx="4" />
      <rect x="120" y="200" width="60" height="220" rx="4" />
      <rect x="360" y="230" width="80" height="190" rx="4" />
      <rect x="450" y="280" width="60" height="140" rx="4" />
    </g>
    <g fill="#b3cdee">
      <rect x="55" y="268" width="14" height="14" rx="2" /><rect x="80" y="268" width="14" height="14" rx="2" />
      <rect x="55" y="300" width="14" height="14" rx="2" /><rect x="80" y="300" width="14" height="14" rx="2" />
      <rect x="55" y="332" width="14" height="14" rx="2" /><rect x="80" y="332" width="14" height="14" rx="2" />
      <rect x="132" y="220" width="12" height="12" rx="2" /><rect x="154" y="220" width="12" height="12" rx="2" />
      <rect x="132" y="250" width="12" height="12" rx="2" /><rect x="154" y="250" width="12" height="12" rx="2" />
      <rect x="132" y="280" width="12" height="12" rx="2" /><rect x="154" y="280" width="12" height="12" rx="2" />
      <rect x="376" y="250" width="14" height="14" rx="2" /><rect x="402" y="250" width="14" height="14" rx="2" />
      <rect x="376" y="282" width="14" height="14" rx="2" /><rect x="402" y="282" width="14" height="14" rx="2" />
    </g>

    {/* tower crane */}
    <g>
      <rect x="226" y="82" width="14" height="338" fill="#f59e0b" />
      <rect x="262" y="82" width="14" height="338" fill="#f59e0b" />
      <polyline points="233,420 269,380 233,340 269,300 233,260 269,220 233,180 269,140 233,100" fill="none" stroke="#ea7a0b" strokeWidth="6" />
      <rect x="90" y="60" width="330" height="16" rx="3" fill="#f59e0b" />
      <polyline points="100,76 130,60 160,76 190,60 220,76 250,60 280,76 310,60 340,76 370,60 400,76" fill="none" stroke="#ea7a0b" strokeWidth="4" />
      {/* counterweight & cab */}
      <rect x="90" y="76" width="44" height="26" rx="3" fill="url(#czBlue)" />
      <rect x="226" y="40" width="50" height="22" rx="4" fill="url(#czBlue)" />
      <polygon points="251,10 226,40 276,40" fill="#f59e0b" />
      {/* guy cables */}
      <line x1="251" y1="12" x2="105" y2="60" stroke="#0b1f3f" strokeOpacity="0.28" strokeWidth="2" />
      <line x1="251" y1="12" x2="405" y2="60" stroke="#0b1f3f" strokeOpacity="0.28" strokeWidth="2" />

      {/* animated trolley & hoisting load */}
      <g className="cz-svg-trolley">
        <rect x="342" y="74" width="24" height="9" rx="3" fill="#0b1f3f" />
        <g className="cz-svg-hoist">
          <line x1="354" y1="82" x2="354" y2="196" stroke="#0b1f3f" strokeWidth="3" />
          <rect x="342" y="192" width="24" height="10" rx="2" fill="#0b1f3f" />
          <line x1="346" y1="202" x2="328" y2="216" stroke="#0b1f3f" strokeWidth="2" />
          <line x1="362" y1="202" x2="380" y2="216" stroke="#0b1f3f" strokeWidth="2" />
          <rect x="320" y="216" width="68" height="32" rx="4" fill="url(#czBlue)" />
          <rect x="328" y="223" width="52" height="5" rx="2" fill="#93c5fd" opacity="0.7" />
        </g>
      </g>
    </g>

    {/* GPS radar rings anchored to mobile crane */}
    <g transform="translate(415 360)">
      <circle r="24" fill="none" stroke="#1f6fd1" strokeWidth="2.5" className="cz-svg-radar-1" />
      <circle r="24" fill="none" stroke="#f59e0b" strokeWidth="2" className="cz-svg-radar-2" />
    </g>

    {/* ground & road stripes */}
    <rect x="10" y="415" width="540" height="45" rx="0" fill="#0b1f3f" />
    <rect x="10" y="415" width="540" height="6" fill="#f59e0b" />
    <line x1="28" y1="440" x2="532" y2="440" stroke="#334c75" strokeWidth="3" strokeDasharray="16 14" className="cz-svg-road" />

    {/* mobile crane */}
    <g className="cz-svg-crane-drive">
      {/* chassis & cab */}
      <rect x="290" y="372" width="230" height="30" rx="6" fill="#f59e0b" />
      <rect x="470" y="340" width="50" height="38" rx="6" fill="#ea7a0b" />
      <rect x="480" y="348" width="26" height="16" rx="3" fill="#dbeafe" />
      <rect x="300" y="360" width="150" height="16" rx="3" fill="#ea7a0b" />
      {/* pulsing warning beacon */}
      <circle cx="485" cy="336" r="5" fill="#fbbf24" className="cz-svg-beacon" />
      <circle cx="485" cy="336" r="12" fill="#fbbf24" opacity="0.35" className="cz-svg-beacon-glow" />

      {/* animated boom & hook */}
      <g className="cz-svg-boom" style={{ transformOrigin: '330px 366px' }}>
        <line x1="330" y1="366" x2="470" y2="222" stroke="#f59e0b" strokeWidth="14" strokeLinecap="round" />
        <line x1="330" y1="366" x2="470" y2="222" stroke="#ea7a0b" strokeWidth="4" strokeDasharray="10 8" strokeLinecap="round" />
        <line x1="470" y1="222" x2="470" y2="312" stroke="#0b1f3f" strokeWidth="3" />
        <rect x="452" y="310" width="36" height="22" rx="3" fill="url(#czBlue)" />
      </g>

      {/* wheels */}
      <circle cx="330" cy="408" r="17" fill="#0b1f3f" /><circle cx="330" cy="408" r="7" fill="#9bb4d6" />
      <circle cx="390" cy="408" r="17" fill="#0b1f3f" /><circle cx="390" cy="408" r="7" fill="#9bb4d6" />
      <circle cx="490" cy="408" r="17" fill="#0b1f3f" /><circle cx="490" cy="408" r="7" fill="#9bb4d6" />
    </g>
  </svg>
);

export default HeroArt;
