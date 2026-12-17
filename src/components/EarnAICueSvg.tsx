import type {UiDictionary} from '@/src/i18n/types';

interface EarnAICueSvgProps {
  dict: UiDictionary;
}

export function EarnAICueSvg({dict}: EarnAICueSvgProps) {
  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 print-break-inside-avoid">
      <svg
        viewBox="0 0 960 220"
        role="img"
        aria-label={`${dict.svgLeftTitle} -> ${dict.svgCenterTitle} -> ${dict.svgRightTitle}`}
        className="w-full h-auto block"
      >
        <defs>
          <marker
            id="earnaicue-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E40AF" />
          </marker>
        </defs>

        <rect x="0" y="0" width="960" height="220" rx="12" fill="#F8FAFC" />

        {/* Node 1: 5 AI Income Tracks */}
        <rect
          x="24"
          y="36"
          width="264"
          height="148"
          rx="10"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <rect x="24" y="36" width="264" height="32" rx="10" fill="#1E40AF" />
        <rect x="24" y="56" width="264" height="12" fill="#1E40AF" />
        <text
          x="156"
          y="57"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          01 · {dict.svgLeftTitle}
        </text>
        <text
          x="156"
          y="96"
          textAnchor="middle"
          fill="#0F172A"
          fontSize="12.5"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {dict.svgLeftSub}
        </text>
        <line x1="48" y1="116" x2="264" y2="116" stroke="#E2E8F0" strokeWidth="1" />
        <text
          x="156"
          y="140"
          textAnchor="middle"
          fill="#475569"
          fontSize="11.5"
          fontFamily="IBM Plex Mono, monospace"
        >
          01 · 02 · 03 · 04 · 05
        </text>
        <text
          x="156"
          y="162"
          textAnchor="middle"
          fill="#059669"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Problem-First Validation
        </text>

        {/* Connector 1 -> 2 */}
        <line
          x1="292"
          y1="110"
          x2="340"
          y2="110"
          stroke="#1E40AF"
          strokeWidth="2"
          markerEnd="url(#earnaicue-arrow)"
        />

        {/* Node 2: Tutorials, Templates & Margin Math */}
        <rect
          x="348"
          y="36"
          width="264"
          height="148"
          rx="10"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <rect x="348" y="36" width="264" height="32" rx="10" fill="#0F172A" />
        <rect x="348" y="56" width="264" height="12" fill="#0F172A" />
        <text
          x="480"
          y="57"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="12"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          02 · {dict.svgCenterTitle}
        </text>
        <text
          x="480"
          y="96"
          textAnchor="middle"
          fill="#0F172A"
          fontSize="12"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {dict.svgCenterSub}
        </text>
        <line x1="372" y1="116" x2="588" y2="116" stroke="#E2E8F0" strokeWidth="1" />
        <text
          x="480"
          y="140"
          textAnchor="middle"
          fill="#475569"
          fontSize="11.5"
          fontFamily="IBM Plex Mono, monospace"
        >
          QA Hours + Net $/hr Simulation
        </text>
        <text
          x="480"
          y="162"
          textAnchor="middle"
          fill="#D97706"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Human Review &amp; Copyable SOPs
        </text>

        {/* Connector 2 -> 3 */}
        <line
          x1="616"
          y1="110"
          x2="664"
          y2="110"
          stroke="#1E40AF"
          strokeWidth="2"
          markerEnd="url(#earnaicue-arrow)"
        />

        {/* Node 3: Local Progress & WhatsApp Share Link */}
        <rect
          x="672"
          y="36"
          width="264"
          height="148"
          rx="10"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <rect x="672" y="36" width="264" height="32" rx="10" fill="#059669" />
        <rect x="672" y="56" width="264" height="12" fill="#059669" />
        <text
          x="804"
          y="57"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="12"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          03 · {dict.svgRightTitle}
        </text>
        <text
          x="804"
          y="96"
          textAnchor="middle"
          fill="#0F172A"
          fontSize="12"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {dict.svgRightSub}
        </text>
        <line x1="696" y1="116" x2="912" y2="116" stroke="#E2E8F0" strokeWidth="1" />
        <text
          x="804"
          y="140"
          textAnchor="middle"
          fill="#475569"
          fontSize="11.5"
          fontFamily="IBM Plex Mono, monospace"
        >
          0%–100% · @media print
        </text>
        <text
          x="804"
          y="162"
          textAnchor="middle"
          fill="#1E40AF"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Zero Backend · Zero API Cost
        </text>
      </svg>
      <figcaption className="mt-3 text-xs text-slate-500 text-center">
        {dict.svgCaption}
      </figcaption>
    </figure>
  );
}
