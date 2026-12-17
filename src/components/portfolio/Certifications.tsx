import { motion } from "motion/react";
import { Award, ImageIcon } from "lucide-react";

import { certifications } from "@/data/portfolio";

import { BrandIcon } from "./BrandIcon";
import { fadeUp, stagger, viewportOnce } from "./motion";
import { Section } from "./Section";

export function Certifications() {
  return (
    <Section
      id="certifications"
      index="06"
      eyebrow="Certifications"
      title={
        <>
          Foundations, <span className="text-gradient">formally recognized</span>.
        </>
      }
      className="bg-deep/60"
      backdrop={<div className="bg-grid-fine mask-fade-y absolute inset-0" />}
    >
      <motion.ul
        variants={stagger(0, 0.12)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-6 md:grid-cols-2"
      >
        {certifications.map((c) => (
          <motion.li key={c.number} variants={fadeUp}>
            <article className="gradient-border group panel relative flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-500 ease-out-expo hover:-translate-y-1.5">
              {/* certificate preview placeholder */}
              <div className="relative m-3 overflow-hidden rounded-xl border border-dashed border-line-strong bg-deep">
                <div aria-hidden="true" className="bg-hatch absolute inset-0" />
                <div className="relative flex aspect-[16/8] flex-col items-center justify-center gap-4 p-6 text-center">
                  <BrandIcon
                    name={c.icon}
                    className="h-10 w-auto max-w-24 text-foreground/80 transition-transform duration-500 ease-out-expo group-hover:scale-110"
                  />
                  <p className="flex items-center gap-2 font-mono text-[0.65rem] tracking-wide text-dim">
                    <ImageIcon className="size-3.5" />
                    Certificate image to be added
                  </p>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6 pt-4 sm:p-8 sm:pt-5">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-[0.62rem] text-cyan">Certification {c.number}</span>
                  <Award className="size-4 text-violet-soft" />
                </div>
                <h3 className="mt-4 text-2xl leading-tight font-semibold">{c.title}</h3>
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
                  <div>
                    <dt className="eyebrow mb-1.5 text-[0.6rem] text-dim">Issuer</dt>
                    <dd className="text-foreground/90">{c.issuer}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow mb-1.5 text-[0.6rem] text-dim">Recipient</dt>
                    <dd className="text-foreground/90">{c.recipient}</dd>
                  </div>
                </dl>
              </div>
            </article>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}
