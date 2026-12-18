import { motion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { EASE, fadeUp, stagger, viewportOnce } from "./motion";

interface SectionProps {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, index, eyebrow, title, lead, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("relative isolate py-16 sm:py-20 lg:py-24", className)}
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <motion.header
          variants={stagger()}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mb-8 max-w-4xl sm:mb-12"
        >
          <motion.div variants={fadeUp} className="mb-6 flex items-center gap-4">
            <span className="eyebrow text-cyan">{index}</span>
            <motion.span
              aria-hidden="true"
              className="h-px w-16 origin-left bg-linear-to-r from-cyan to-transparent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 1, ease: EASE, delay: 0.2 }}
            />
            <span className="eyebrow text-dim">{eyebrow}</span>
          </motion.div>
          <motion.h2
            id={`${id}-title`}
            variants={fadeUp}
            className="text-3xl leading-[1.12] font-semibold text-balance sm:text-4xl lg:text-5xl"
          >
            {title}
          </motion.h2>
          {lead ? (
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-3xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
            >
              {lead}
            </motion.p>
          ) : null}
        </motion.header>
        {children}
      </div>
    </section>
  );
}

/** Small pill used for technologies and topics. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-deep/70 px-3 py-1 font-mono text-[0.7rem] tracking-wide text-muted-foreground",
        "transition-colors duration-300 hover:border-line-strong hover:text-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Divider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto h-px w-full max-w-7xl bg-linear-to-r from-transparent via-line-strong to-transparent"
    />
  );
}
