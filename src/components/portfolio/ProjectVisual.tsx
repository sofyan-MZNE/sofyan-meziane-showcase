import type { ReactNode } from "react";

import type { ProjectVisualKind } from "@/data/portfolio";

/** Small technical illustrations, one per project. They inherit the card's accent via currentColor. */
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const visuals: Record<ProjectVisualKind, ReactNode> = {
  // documents -> chunks -> vector space -> answer
  rag: (
    <>
      {range(3).map((i) => (
        <rect key={i} x={22 + i * 6} y={48 + i * 8} width="46" height="60" rx="4" fill="var(--deep)" strokeOpacity={0.35 + i * 0.25} />
      ))}
      {range(4).map((i) => (
        <path key={i} d={`M44 ${82 + i * 9}h28`} strokeOpacity="0.5" />
      ))}
      <path d="M92 90h30" strokeDasharray="3 4" />
      {[[150, 60], [176, 96], [142, 118], [196, 62], [168, 136], [204, 112], [128, 86]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M168 92L${x} ${y}`} strokeOpacity="0.25" />
          <circle cx={x} cy={y} r={i % 3 === 0 ? 4 : 2.6} fill="currentColor" fillOpacity={i % 3 === 0 ? 0.9 : 0.45} stroke="none" />
        </g>
      ))}
      <path d="M220 90h22" strokeDasharray="3 4" />
      <rect x="250" y="62" width="52" height="40" rx="8" fill="currentColor" fillOpacity="0.08" />
      <path d="M260 76h30M260 86h18M262 102l-6 12 16-12" />
    </>
  ),
  // intercepted requests with a target reticle
  audit: (
    <>
      {range(6).map((i) => (
        <g key={i}>
          <rect x="24" y={34 + i * 20} width="30" height="10" rx="2" fill="currentColor" fillOpacity={i === 2 ? 0.6 : 0.14} stroke="none" />
          <path d={`M62 ${39 + i * 20}h${[120, 84, 150, 66, 110, 92][i]}`} strokeOpacity={i === 2 ? 0.9 : 0.3} />
        </g>
      ))}
      <circle cx="238" cy="90" r="38" strokeOpacity="0.3" />
      <circle cx="238" cy="90" r="22" strokeDasharray="4 5" />
      <path d="M238 40v24M238 116v24M188 90h24M264 90h24" />
      <circle cx="238" cy="90" r="4" fill="currentColor" stroke="none" />
    </>
  ),
  // lattice with a highlighted short vector
  pqc: (
    <>
      {range(9).map((c) =>
        range(5).map((r) => (
          <circle
            key={`${c}-${r}`}
            cx={40 + c * 30 + r * 8}
            cy={30 + r * 30}
            r="2"
            fill="currentColor"
            fillOpacity={(c + r) % 4 === 0 ? 0.9 : 0.28}
            stroke="none"
          />
        )),
      )}
      <path d="M116 90L154 60M116 90L176 120" strokeOpacity="0.85" />
      <path d="M154 60L214 90L176 120" strokeDasharray="3 4" strokeOpacity="0.5" />
      <circle cx="116" cy="90" r="5" />
    </>
  ),
  // domain tree
  directory: (
    <>
      <rect x="136" y="22" width="48" height="26" rx="5" fill="currentColor" fillOpacity="0.12" />
      <path d="M160 48v18M70 66h180M70 66v14M160 66v14M250 66v14" strokeOpacity="0.5" />
      {[70, 160, 250].map((x) => (
        <g key={x}>
          <rect x={x - 22} y="80" width="44" height="22" rx="4" fill="var(--deep)" />
          <path d={`M${x} 102v14M${x - 20} 116h40M${x - 20} 116v12M${x + 20} 116v12`} strokeOpacity="0.4" />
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
      {[[160, 30], [236, 62], [236, 122], [160, 152], [84, 122], [84, 62]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M160 91L${x} ${y}`} strokeOpacity="0.3" strokeDasharray={i % 2 ? "3 4" : undefined} />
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
        <ellipse key={i} cx="160" cy="124" rx={40 + i * 34} ry={10 + i * 9} strokeOpacity={0.6 - i * 0.13} strokeDasharray={i % 2 ? "3 5" : undefined} />
      ))}
      <path d="M160 122c-22-26-30-40-30-54a30 30 0 0 1 60 0c0 14-8 28-30 54z" fill="currentColor" fillOpacity="0.1" />
      <path d="M160 82c-10-2-14-10-12-20 10 0 16 6 12 20zM160 82c8-4 14-2 16 6" />
      <circle cx="76" cy="112" r="3" fill="currentColor" stroke="none" fillOpacity="0.6" />
      <circle cx="252" cy="134" r="3" fill="currentColor" stroke="none" fillOpacity="0.6" />
    </>
  ),
  // related tables
  relational: (
    <>
      {[[28, 30], [196, 62]].map(([x, y], t) => (
        <g key={t}>
          <rect x={x} y={y} width="96" height="92" rx="6" fill="var(--deep)" />
          <path d={`M${x} ${(y ?? 0) + 22}h96`} />
          <rect x={(x ?? 0) + 8} y={(y ?? 0) + 7} width="40" height="8" rx="2" fill="currentColor" fillOpacity="0.55" stroke="none" />
          {range(4).map((i) => (
            <path key={i} d={`M${(x ?? 0) + 8} ${(y ?? 0) + 36 + i * 15}h${[70, 52, 62, 40][i]}`} strokeOpacity="0.35" />
          ))}
        </g>
      ))}
      <path d="M124 66h36v42h36" strokeDasharray="3 4" />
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
          <circle cx={64 + (i % 2) * 10} cy={50 + i * 20} r="2.5" fill="currentColor" stroke="none" />
          <path d={`M${74 + (i % 2) * 10} ${50 + i * 20}h${[56, 38, 50, 30, 44][i]}`} strokeOpacity="0.4" />
        </g>
      ))}
      {range(5).map((i) => {
        const hgt = [34, 62, 46, 84, 58][i] ?? 0;
        return (
          <rect key={i} x={200 + i * 20} y={142 - hgt} width="11" height={hgt} rx="2" fill="currentColor" fillOpacity={0.15 + i * 0.12} stroke="none" />
        );
      })}
      <path d="M194 142h108" strokeOpacity="0.5" />
    </>
  ),
};

export function ProjectVisual({ kind, className }: { kind: ProjectVisualKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 320 180"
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
