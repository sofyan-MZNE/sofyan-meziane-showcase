import { motion, useScroll, useSpring } from "motion/react";
import { GraduationCap, MapPin } from "lucide-react";
import { useRef } from "react";

import { education } from "@/data/portfolio";

import { EASE, viewportOnce } from "./motion";
import { Section, Tag } from "./Section";

export function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 45%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <Section
      id="education"
      index="07"
      eyebrow="Education"
      title={
        <>
          Academic <span className="text-gradient">path</span>.
        </>
      }
      backdrop={
        <>
          <div className="bg-dots mask-fade-y absolute inset-0 opacity-40" />
          <div className="absolute top-[20%] left-[20%] size-[420px] rounded-full bg-blue/6 blur-[120px]" />
        </>
      }
    >
      <div ref={ref} className="relative pl-10 sm:pl-16">
        {/* timeline rail */}
        <div aria-hidden="true" className="absolute top-0 bottom-0 left-3 w-px bg-line sm:left-5">
          <motion.div style={{ scaleY: progress }} className="h-full w-full origin-top bg-linear-to-b from-cyan via-blue to-violet-soft" />
        </div>
        <span
          aria-hidden="true"
          className="absolute top-9 left-3 grid size-5 -translate-x-1/2 place-items-center rounded-full border border-cyan bg-background sm:left-5"
        >
          <span className="size-2 animate-pulse-dot rounded-full bg-cyan text-cyan" />
        </span>

        <motion.article
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.9, ease: EASE }}
          className="panel relative overflow-hidden rounded-2xl p-6 sm:p-10"
        >
          <div aria-hidden="true" className="absolute -top-16 -right-16 size-56 rounded-full bg-cyan/10 blur-3xl" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
            <span className="grid size-14 shrink-0 place-items-center rounded-xl border border-line-strong bg-deep text-cyan">
              <GraduationCap className="size-6" />
            </span>
            <div className="min-w-0">
              <p className="eyebrow text-[0.62rem] text-cyan">Currently enrolled · Second year</p>
              <h3 className="mt-3 text-2xl leading-tight font-semibold text-balance sm:text-3xl">{education.degree}</h3>
              <p className="mt-4 text-lg text-foreground/90">{education.school}</p>
              <p className="text-muted-foreground">{education.university}</p>
              <p className="mt-4 flex items-center gap-2 font-mono text-xs text-dim">
                <MapPin className="size-3.5 text-cyan" />
                {education.country}
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {education.focus.map((f) => (
                  <Tag key={f}>{f}</Tag>
                ))}
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </Section>
  );
}
