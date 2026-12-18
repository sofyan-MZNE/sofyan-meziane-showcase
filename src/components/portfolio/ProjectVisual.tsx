import type { ReactNode } from "react";

import type { ProjectVisualKind } from "@/data/portfolio";

/** Small technical illustrations, one per project. They inherit the card's accent via currentColor. */
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const visuals: Record<ProjectVisualKind, ReactNode> = {
  vision: (
    <g color="#42ed91" stroke="currentColor">
      <path
        d="M90 52V24h28m84 0h28v28m0 76v28h-28m-84 0H90v-28"
        strokeWidth="2"
        strokeOpacity=".7"
      />
      <path
        d="M160 21C122 21 108 43 110 78L116 112Q118 126 135 140L148 151Q160 158 172 151L185 140Q202 126 204 112L210 78C212 43 198 21 160 21Z"
        fill="currentColor"
        fillOpacity=".045"
        strokeWidth="1.8"
      />
      <g strokeOpacity=".27">
        <path d="M160 21V63M120 40L160 63 200 40M110 78L135 49H185L210 78M135 49L160 21 185 49M116 112L137 91 140 121 135 140M204 112L183 91 180 121 185 140M140 121L160 142 180 121M137 91L151 104 140 121M183 91L169 104 180 121M110 78L137 91 160 63 183 91 210 78" />
      </g>
      <path
        d="M120 67Q132 59 150 67M170 67Q188 59 200 67M122 79Q135 67 149 79Q135 88 122 79ZM171 79Q185 67 198 79Q185 88 171 79ZM157 79L151 104 160 107 169 104M140 121Q153 116 160 118Q167 116 180 121Q160 136 140 121ZM140 121H180"
        strokeWidth="1.6"
      />
      <g fill="currentColor" stroke="none">
        <circle cx="135" cy="78" r="3.7" />
        <circle cx="185" cy="78" r="3.7" />
        {[
          [135, 49],
          [185, 49],
          [160, 63],
          [122, 79],
          [149, 79],
          [171, 79],
          [198, 79],
          [137, 91],
          [183, 91],
          [151, 104],
          [169, 104],
          [140, 121],
          [180, 121],
          [160, 142],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />
        ))}
      </g>
      <g className="diagram-face-scan">
        <path d="M85 88H235" strokeWidth="12" strokeOpacity=".09" />
        <path d="M85 88H235" strokeWidth="5" strokeOpacity=".3" />
        <path d="M85 88H235" strokeWidth="1.8" stroke="#92ffb9" />
      </g>
    </g>
  ),
  // documents -> chunks -> vector space -> answer
  rag: (
    <>
      {range(3).map((i) => (
        <rect
          key={i}
          x={22 + i * 6}
          y={48 + i * 8}
          width="46"
          height="60"
          rx="4"
          fill="var(--deep)"
          strokeOpacity={0.35 + i * 0.25}
        />
      ))}
      {range(4).map((i) => (
        <path key={i} d={`M44 ${82 + i * 9}h28`} strokeOpacity="0.5" />
      ))}
      <path className="diagram-flow" d="M92 90h30" strokeDasharray="3 4" />
      {[
        [150, 60],
        [176, 96],
        [142, 118],
        [196, 62],
        [168, 136],
        [204, 112],
        [128, 86],
      ].map(([x, y], i) => (
        <g key={i}>
          <path d={`M168 92L${x} ${y}`} strokeOpacity="0.25" />
          <circle
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 4 : 2.6}
            fill="currentColor"
            fillOpacity={i % 3 === 0 ? 0.9 : 0.45}
            stroke="none"
          />
        </g>
      ))}
      <path className="diagram-flow" d="M220 90h22" strokeDasharray="3 4" />
      <rect x="250" y="62" width="52" height="40" rx="8" fill="currentColor" fillOpacity="0.08" />
      <path d="M260 76h30M260 86h18M262 102l-6 12 16-12" />
    </>
  ),
  // intercepted requests with a target reticle
  audit: (
    <>
      {range(6).map((i) => (
        <g key={i}>
          <rect
            x="24"
            y={34 + i * 20}
            width="30"
            height="10"
            rx="2"
            fill="currentColor"
            fillOpacity={i === 2 ? 0.6 : 0.14}
            stroke="none"
          />
          <path
            d={`M62 ${39 + i * 20}h${[120, 84, 150, 66, 110, 92][i]}`}
            strokeOpacity={i === 2 ? 0.9 : 0.3}
          />
        </g>
      ))}
      <circle cx="238" cy="90" r="38" strokeOpacity="0.3" />
      <circle className="diagram-rotate" cx="238" cy="90" r="22" strokeDasharray="4 5" />
      <path d="M238 40v24M238 116v24M188 90h24M264 90h24" />
      <circle cx="238" cy="90" r="4" fill="currentColor" stroke="none" />
    </>
  ),
  pqc: (
    <g strokeWidth="2.5">
      <path
        d="M128 80V56a32 32 0 0 1 64 0v24h-12V56a20 20 0 0 0-40 0v24Z"
        fill="currentColor"
        fillOpacity=".18"
      />
      <rect x="108" y="73" width="104" height="82" rx="14" fill="var(--deep)" />
      <rect
        x="114"
        y="79"
        width="92"
        height="70"
        rx="9"
        fill="currentColor"
        fillOpacity=".12"
        strokeOpacity=".22"
        strokeWidth="1"
      />
      <path
        className="diagram-pulse"
        d="M155 115a11 11 0 1 1 10 0l2 17h-14Z"
        fill="var(--cyan-bright)"
        stroke="none"
      />
    </g>
  ),
  // domain tree
  directory: (
    <>
      <rect x="136" y="22" width="48" height="26" rx="5" fill="currentColor" fillOpacity="0.12" />
      <path d="M160 48v18M70 66h180M70 66v14M160 66v14M250 66v14" strokeOpacity="0.5" />
      {[70, 160, 250].map((x) => (
        <g key={x}>
          <rect
            className="diagram-pulse"
            style={{ animationDelay: `${-x / 90}s` }}
            x={x - 22}
            y="80"
            width="44"
            height="22"
            rx="4"
            fill="var(--deep)"
          />
          <path
            d={`M${x} 102v14M${x - 20} 116h40M${x - 20} 116v12M${x + 20} 116v12`}
            strokeOpacity="0.4"
          />
          <circle cx={x - 20} cy="136" r="7" strokeOpacity="0.7" />
          <circle cx={x + 20} cy="136" r="7" strokeOpacity="0.7" />
        </g>
      ))}
      <path d="M148 35h24" />
    </>
  ),
  // stacked cloud layers behind a policy lock
  cloud: (
    <>
      {range(3).map((i) => (
        <path
          key={i}
          className="diagram-lift"
          style={{ animationDelay: `${-i * 0.55}s` }}
          d={`M60 ${118 - i * 26}l80 -22 80 22 -80 22z`}
          fill="currentColor"
          fillOpacity={0.05 + i * 0.05}
          strokeOpacity={0.35 + i * 0.25}
        />
      ))}
      <path d="M232 60a22 22 0 0 1 44 0v10" />
      <rect x="226" y="70" width="56" height="42" rx="7" fill="var(--deep)" />
      <circle cx="254" cy="88" r="5" fill="currentColor" stroke="none" />
      <path d="M254 92v10M220 96h-20" />
    </>
  ),
  // gateway with services around it
  microservices: (
    <>
      {[
        [160, 30],
        [236, 62],
        [236, 122],
        [160, 152],
        [84, 122],
        [84, 62],
      ].map(([x, y], i) => (
        <g key={i}>
          <path
            className="diagram-flow"
            d={`M160 91L${x} ${y}`}
            strokeOpacity="0.3"
            strokeDasharray={i % 2 ? "3 4" : undefined}
          />
          <path
            d={`M${x} ${(y ?? 0) - 14}l12 7v14l-12 7-12-7v-14z`}
            fill="var(--deep)"
            strokeOpacity="0.75"
          />
        </g>
      ))}
      <path d="M160 69l19 11v22l-19 11-19-11v-22z" fill="currentColor" fillOpacity="0.16" />
      <circle cx="160" cy="91" r="4" fill="currentColor" stroke="none" />
    </>
  ),
  // report pin over campus contour lines
  campus: (
    <>
      {range(4).map((i) => (
        <ellipse
          key={i}
          cx="160"
          cy="124"
          rx={40 + i * 34}
          ry={10 + i * 9}
          strokeOpacity={0.6 - i * 0.13}
          strokeDasharray={i % 2 ? "3 5" : undefined}
        />
      ))}
      <g className="diagram-lift">
        <path
          d="M160 122c-22-26-30-40-30-54a30 30 0 0 1 60 0c0 14-8 28-30 54z"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <path d="M160 82c-10-2-14-10-12-20 10 0 16 6 12 20zM160 82c8-4 14-2 16 6" />
      </g>
      <circle cx="76" cy="112" r="3" fill="currentColor" stroke="none" fillOpacity="0.6" />
      <circle cx="252" cy="134" r="3" fill="currentColor" stroke="none" fillOpacity="0.6" />
    </>
  ),
  // related tables
  relational: (
    <>
      {[
        [28, 30],
        [196, 62],
      ].map(([x, y], t) => (
        <g key={t}>
          <rect x={x} y={y} width="96" height="92" rx="6" fill="var(--deep)" />
          <path d={`M${x} ${(y ?? 0) + 22}h96`} />
          <rect
            x={(x ?? 0) + 8}
            y={(y ?? 0) + 7}
            width="40"
            height="8"
            rx="2"
            fill="currentColor"
            fillOpacity="0.55"
            stroke="none"
          />
          {range(4).map((i) => (
            <path
              key={i}
              d={`M${(x ?? 0) + 8} ${(y ?? 0) + 36 + i * 15}h${[70, 52, 62, 40][i]}`}
              strokeOpacity="0.35"
            />
          ))}
        </g>
      ))}
      <path className="diagram-flow" d="M124 66h36v42h36" strokeDasharray="3 4" />
      <circle cx="124" cy="66" r="3.5" fill="currentColor" stroke="none" />
      <circle cx="196" cy="108" r="3.5" fill="currentColor" stroke="none" />
    </>
  ),
  // nested document beside aggregated bars
  document: (
    <>
      <path d="M52 30c-12 0-14 8-14 18v24c0 8-4 12-10 14 6 2 10 6 10 14v24c0 10 2 18 14 18" />
      <path d="M150 30c12 0 14 8 14 18v24c0 8 4 12 10 14-6 2-10 6-10 14v24c0 10-2 18-14 18" />
      {range(5).map((i) => (
        <g key={i}>
          <circle
            cx={64 + (i % 2) * 10}
            cy={50 + i * 20}
            r="2.5"
            fill="currentColor"
            stroke="none"
          />
          <path
            d={`M${74 + (i % 2) * 10} ${50 + i * 20}h${[56, 38, 50, 30, 44][i]}`}
            strokeOpacity="0.4"
          />
        </g>
      ))}
      {range(5).map((i) => {
        const hgt = [34, 62, 46, 84, 58][i] ?? 0;
        return (
          <rect
            key={i}
            className="diagram-bar"
            style={{ animationDelay: `${-i * 0.45}s` }}
            x={200 + i * 20}
            y={142 - hgt}
            width="11"
            height={hgt}
            rx="2"
            fill="currentColor"
            fillOpacity={0.15 + i * 0.12}
            stroke="none"
          />
        );
      })}
      <path d="M194 142h108" strokeOpacity="0.5" />
    </>
  ),
};

export function ProjectVisual({
  kind,
  className,
}: {
  kind: ProjectVisualKind;
  className?: string;
}) {
  return (
    <svg
      viewBox={kind === "vision" ? "60 0 200 180" : "0 0 320 180"}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {visuals[kind]}
    </svg>
  );
}
