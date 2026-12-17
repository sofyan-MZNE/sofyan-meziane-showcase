import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";

import { labs } from "@/data/portfolio";

import { BrandIcon } from "./BrandIcon";
import { EASE, fadeUp, stagger, viewportOnce } from "./motion";
import { Section, Tag } from "./Section";

export function Labs() {
  return (
    <Section
      id="labs"
      index="04"
      eyebrow="Hands-on security labs"
      title={
        <>
          Beyond the Classroom — <span className="text-gradient">Hands-on Security Labs</span>
        </>
      }
      lead={labs.description}
      className="bg-deep/60"
      backdrop={
        <>
          <div className="bg-dots mask-fade-y absolute inset-0 opacity-50" />
          <div className="absolute bottom-[-20%] left-[30%] size-[520px] rounded-full bg-cyan/6 blur-[130px]" />
        </>
      }
    >
      <motion.ul
        variants={stagger(0, 0.09)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
      >
        {labs.platforms.map((p, i) => (
          <motion.li key={p.id} variants={fadeUp}>
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer noopener"
              style={{ "--brand": `var(--brand-${p.id})` } as CSSProperties}
              className="group panel relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-[transform,border-color] duration-500 ease-out-expo hover:-translate-y-1.5 hover:border-(--brand)/50"
            >
              <span
                aria-hidden="true"
                className="absolute -top-20 -right-20 size-48 rounded-full bg-(--brand) opacity-[0.07] blur-3xl transition-opacity duration-500 group-hover:opacity-20"
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-(--brand) transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
              />
              <div className="flex items-start justify-between">
                <span className="grid size-14 place-items-center rounded-xl border border-line bg-deep text-(color:--brand) transition-transform duration-500 ease-out-expo group-hover:scale-105 group-hover:-rotate-3">
                  {p.icon ? (
                    <BrandIcon name={p.icon} className="size-7" />
                  ) : (
                    <span className="font-mono text-sm font-semibold">OTW</span>
                  )}
                </span>
                <span className="font-mono text-xs text-dim">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-8 text-lg leading-snug font-semibold">{p.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              <span className="mt-auto flex items-center gap-2 pt-8 font-mono text-xs text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                {new URL(p.url).hostname.replace("www.", "")}
                <ArrowUpRight className="size-3.5 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </motion.li>
        ))}
      </motion.ul>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.8, ease: EASE }}
        className="mt-12 flex flex-col gap-5 border-t border-line pt-8 lg:flex-row lg:items-center"
      >
        <h3 className="eyebrow shrink-0 text-cyan">Learning areas</h3>
        <ul className="flex flex-wrap gap-2">
          {labs.areas.map((a) => (
            <li key={a}>
              <Tag>{a}</Tag>
            </li>
          ))}
        </ul>
      </motion.div>
    </Section>
  );
}
