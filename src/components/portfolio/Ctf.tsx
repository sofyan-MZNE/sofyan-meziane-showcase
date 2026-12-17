import { motion } from "motion/react";
import { Flag, Users } from "lucide-react";

import { ctf } from "@/data/portfolio";

import { EASE, fadeUp, stagger, viewportOnce } from "./motion";
import { Section } from "./Section";

export function Ctf() {
  return (
    <Section
      id="ctf"
      index="05"
      eyebrow="CTF competitions"
      title={
        <>
          Capture The Flag — <span className="text-gradient">Learn, Analyze, Exploit</span>
        </>
      }
      lead={ctf.intro}
      backdrop={
        <>
          <div className="bg-hatch mask-fade-y absolute inset-0" />
          <div className="absolute top-[10%] right-[5%] size-[480px] rounded-full bg-violet/10 blur-[130px]" />
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
        <motion.article
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.9, ease: EASE }}
          className="gradient-border panel relative overflow-hidden rounded-2xl"
        >
          <div aria-hidden="true" className="bg-grid-fine absolute inset-0 opacity-60" />
          <div aria-hidden="true" className="absolute -top-24 -right-24 size-72 rounded-full bg-violet-soft/15 blur-3xl" />

          <header className="relative flex flex-wrap items-center justify-between gap-4 border-b border-line px-6 py-5 sm:px-9">
            <div className="flex items-center gap-4">
              <span className="grid size-11 place-items-center rounded-xl border border-line-strong bg-deep text-violet-soft">
                <Flag className="size-5" />
              </span>
              <div>
                <p className="eyebrow text-[0.62rem] text-dim">Verified achievement</p>
                <h3 className="text-xl font-semibold sm:text-2xl">{ctf.event}</h3>
              </div>
            </div>
            <p className="flex items-center gap-2 rounded-full border border-line bg-deep/70 px-4 py-2 font-mono text-xs text-muted-foreground">
              <Users className="size-3.5 text-cyan" />
              Team <span className="text-foreground">{ctf.team}</span>
            </p>
          </header>

          <dl className="relative grid sm:grid-cols-2 sm:divide-x sm:divide-line">
            {ctf.rankings.map((r, i) => (
              <div key={r.label} className={i === 0 ? "border-b border-line px-6 py-9 sm:border-b-0 sm:px-9 sm:py-12" : "px-6 py-9 sm:px-9 sm:py-12"}>
                <dt className="eyebrow text-[0.65rem] text-muted-foreground">{r.label}</dt>
                <dd className="mt-4 flex items-start font-display leading-none font-semibold">
                  <motion.span
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportOnce}
                    transition={{ duration: 1, ease: EASE, delay: 0.2 + i * 0.15 }}
                    className={i === 0 ? "text-7xl text-foreground sm:text-8xl" : "text-gradient text-7xl sm:text-8xl"}
                  >
                    {r.value}
                  </motion.span>
                  <span className="mt-2 ml-1 text-2xl text-muted-foreground">{r.suffix}</span>
                </dd>
                <div aria-hidden="true" className="mt-6 h-px w-full bg-linear-to-r from-line-strong to-transparent" />
              </div>
            ))}
          </dl>
        </motion.article>

        <motion.aside
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          aria-label="What CTF competitions develop"
          className="panel rounded-2xl p-6 sm:p-8"
        >
          <motion.h3 variants={fadeUp} className="eyebrow text-cyan">
            What competing develops
          </motion.h3>
          <ol className="mt-6 space-y-1">
            {ctf.develops.map((d, i) => (
              <motion.li
                key={d}
                variants={fadeUp}
                className="group flex items-center gap-4 border-b border-line py-4 last:border-b-0"
              >
                <span className="font-mono text-xs text-dim transition-colors duration-300 group-hover:text-cyan">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm text-foreground/90 sm:text-base">{d}</span>
              </motion.li>
            ))}
          </ol>
        </motion.aside>
      </div>
    </Section>
  );
}
