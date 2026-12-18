import { motion } from "motion/react";
import { MapPin } from "lucide-react";

import { about, profile } from "@/data/portfolio";

import { fadeUp, stagger, viewportOnce } from "./motion";
import { Section, Tag } from "./Section";

function Radar() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="size-full text-cyan"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {[30, 55, 80].map((r) => (
        <circle
          key={r}
          cx="100"
          cy="100"
          r={r}
          strokeOpacity="0.22"
          strokeDasharray={r === 55 ? "2 5" : undefined}
        />
      ))}
      <path d="M100 10v180M10 100h180" strokeOpacity="0.14" />
      <path d="M100 100 L168 58" strokeOpacity="0.7" />
      <path
        d="M100 100 L168 58 A80 80 0 0 0 132 27 Z"
        fill="currentColor"
        fillOpacity="0.07"
        stroke="none"
      />
      <g fill="currentColor" stroke="none">
        <circle cx="142" cy="72" r="3" />
        <circle cx="70" cy="128" r="2.2" fillOpacity="0.6" />
        <circle cx="118" cy="150" r="2.2" fillOpacity="0.4" />
        <circle cx="100" cy="100" r="2.5" />
      </g>
    </svg>
  );
}

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
        <motion.div
          variants={stagger()}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.div variants={fadeUp} className="mb-8 flex items-center gap-4">
            <span className="eyebrow text-cyan">01</span>
            <span className="h-px w-16 bg-linear-to-r from-cyan to-transparent" />
            <span className="eyebrow text-dim">About me</span>
          </motion.div>
          <motion.h2
            id="about-title"
            variants={fadeUp}
            className="text-3xl leading-[1.12] font-semibold text-balance sm:text-4xl lg:text-5xl"
          >
            Learning security by <span className="text-gradient">breaking things apart</span> —
            carefully.
          </motion.h2>
          <div className="mt-10 space-y-6">
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                className={
                  i === 0
                    ? "text-lg leading-relaxed text-pretty text-foreground sm:text-xl"
                    : "text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
                }
              >
                {p}
              </motion.p>
            ))}
          </div>
          <motion.div
            variants={fadeUp}
            className="mt-10 flex items-center gap-3 font-mono text-xs text-dim"
          >
            <MapPin className="size-4 text-cyan" />
            {profile.location}
          </motion.div>
        </motion.div>

        <motion.aside
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          aria-label="Profile summary"
          className="panel relative self-start overflow-hidden rounded-2xl"
        >
          <div className="flex items-center justify-between border-b border-line px-6 py-4">
            <span className="eyebrow text-muted-foreground">Profile.dossier</span>
            <span className="size-16 opacity-80">
              <Radar />
            </span>
          </div>
          <dl className="divide-y divide-line">
            {about.panel.map((row) => (
              <motion.div key={row.label} variants={fadeUp} className="px-6 py-5">
                <dt className="eyebrow mb-2 text-[0.62rem] text-cyan">{row.label}</dt>
                <dd className="text-sm leading-relaxed text-foreground/90">{row.value}</dd>
              </motion.div>
            ))}
            <motion.div variants={fadeUp} className="px-6 py-5">
              <dt className="eyebrow mb-3 text-[0.62rem] text-cyan">Main technical interests</dt>
              <dd className="flex flex-wrap gap-2">
                {about.interests.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </dd>
            </motion.div>
          </dl>
        </motion.aside>
      </div>
    </section>
  );
}
