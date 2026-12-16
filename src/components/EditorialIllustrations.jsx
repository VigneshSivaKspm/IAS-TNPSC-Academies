import React from 'react';

/**
 * Refined Civic Architecture Linework (Non-governmental classical academic hall motif)
 */
export function CivicArchitectureSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Simplified conceptual civic architecture line illustration"
      role="img"
    >
      <line x1="20" y1="162" x2="340" y2="162" stroke="#C28B55" strokeWidth="1.2" />
      <line x1="36" y1="152" x2="324" y2="152" stroke="#103E46" strokeWidth="1.2" opacity="0.55" />
      <polygon points="56,64 180,26 304,64" stroke="#103E46" strokeWidth="1.3" fill="none" opacity="0.65" />
      <line x1="50" y1="72" x2="310" y2="72" stroke="#C28B55" strokeWidth="1.2" />
      {[80, 120, 160, 200, 240, 280].map((x) => (
        <g key={x}>
          <line x1={x} y1="72" x2={x} y2="152" stroke="#103E46" strokeWidth="1.2" opacity="0.55" />
          <line x1={x - 6} y1="76" x2={x + 6} y2="76" stroke="#C28B55" strokeWidth="1" />
          <line x1={x - 6} y1="148" x2={x + 6} y2="148" stroke="#C28B55" strokeWidth="1" />
        </g>
      ))}
      <circle cx="180" cy="48" r="6" stroke="#C28B55" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * Simplified Conceptual Tamil Nadu Geographic & Administrative Illustration
 * Clearly labelled as a simplified conceptual educational diagram, not a cartographic survey.
 */
export function ConceptualTamilNaduSvg({ activeAreaTitle, className = '' }) {
  return (
    <svg
      viewBox="0 0 340 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Simplified conceptual illustration representing Tamil Nadu regional learning themes"
      role="img"
    >
      <defs>
        <pattern id="tnGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#C28B55" strokeWidth="0.4" opacity="0.28" />
        </pattern>
      </defs>
      <rect x="8" y="8" width="324" height="384" rx="6" fill="#F2EDE2" stroke="#D8D9D0" />
      <rect x="8" y="8" width="324" height="384" rx="6" fill="url(#tnGrid)" />

      {/* Simplified Conceptual Regional Polygon */}
      <path
        d="M178 44 L236 52 L248 92 L232 145 L246 188 L224 238 L194 276 L168 320 L132 346 L112 332 L114 282 L88 226 L68 176 L88 128 L124 94 L152 62 Z"
        fill="#E2EFF0"
        stroke="#103E46"
        strokeWidth="1.6"
      />
      {/* Conceptual River / Ghat Lines */}
      <path
        d="M96 142 C136 160, 178 158, 232 178"
        stroke="#24656D"
        strokeWidth="1.3"
        strokeDasharray="4 3"
      />
      <path
        d="M116 254 C146 256, 172 262, 200 264"
        stroke="#24656D"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />

      {/* Conceptual Learning Nodes */}
      {[
        { cx: 228, cy: 76, label: 'Northern Coast' },
        { cx: 102, cy: 162, label: 'Western Corridor' },
        { cx: 178, cy: 176, label: 'Cauvery Basin' },
        { cx: 154, cy: 256, label: 'Southern Heritage' },
        { cx: 130, cy: 332, label: 'Peninsular Coast' },
      ].map((node) => (
        <g key={node.label}>
          <circle cx={node.cx} cy={node.cy} r="5" fill="#8A4032" stroke="#F8F5ED" strokeWidth="1.5" />
          <text
            x={node.cx + 9}
            y={node.cy + 3}
            fill="#20282A"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            {node.label}
          </text>
        </g>
      ))}

      <text x="22" y="32" fill="#8D592C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        SIMPLIFIED CONCEPTUAL ILLUSTRATION
      </text>
      {activeAreaTitle && (
        <text x="22" y="376" fill="#103E46" fontSize="10.5" fontWeight="600" fontFamily="Hanken Grotesk, sans-serif">
          Theme: {activeAreaTitle}
        </text>
      )}
    </svg>
  );
}

/**
 * Interactive 8-Value Public Service Compass SVG
 */
export function PublicServiceCompassSvg({ values, activeId, onSelect }) {
  const cx = 200;
  const cy = 200;
  const outerR = 148;
  const innerR = 54;

  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full max-w-[380px] mx-auto select-none"
      role="img"
      aria-label="Conceptual Public Service Compass displaying eight ethical values"
    >
      <circle cx={cx} cy={cy} r={outerR + 22} fill="none" stroke="#D8D9D0" strokeWidth="1" />
      <circle cx={cx} cy={cy} r={outerR} fill="#F2EDE2" stroke="#103E46" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={104} fill="none" stroke="#C28B55" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx={cx} cy={cy} r={innerR} fill="#103E46" stroke="#C28B55" strokeWidth="1.5" />

      <text
        x={cx}
        y={cy - 4}
        textAnchor="middle"
        fill="#F8F5ED"
        fontSize="10"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1.5"
      >
        PUBLIC
      </text>
      <text
        x={cx}
        y={cy + 11}
        textAnchor="middle"
        fill="#C28B55"
        fontSize="10"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1.5"
      >
        SERVICE
      </text>

      {values.map((val, idx) => {
        const rad = ((val.angle - 90) * Math.PI) / 180;
        const x1 = cx + innerR * Math.cos(rad);
        const y1 = cy + innerR * Math.sin(rad);
        const x2 = cx + outerR * Math.cos(rad);
        const y2 = cy + outerR * Math.sin(rad);
        const lx = cx + (outerR - 22) * Math.cos(rad);
        const ly = cy + (outerR - 22) * Math.sin(rad);
        const isActive = val.id === activeId;

        return (
          <g
            key={val.id}
            onClick={() => onSelect(val.id)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`Select value ${val.name}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(val.id);
              }
            }}
          >
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isActive ? '#8A4032' : '#C28B55'}
              strokeWidth={isActive ? '2.2' : '1'}
              opacity={isActive ? 1 : 0.65}
            />
            <circle
              cx={lx}
              cy={ly}
              r={isActive ? 17 : 13}
              fill={isActive ? '#8A4032' : '#F8F5ED'}
              stroke={isActive ? '#F8F5ED' : '#103E46'}
              strokeWidth="1.5"
            />
            <text
              x={lx}
              y={ly + 3.5}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
              fill={isActive ? '#F8F5ED' : '#103E46'}
            >
              {String(idx + 1).padStart(2, '0')}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
