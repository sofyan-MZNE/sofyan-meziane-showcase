import { motion } from "motion/react";
import { ArrowUpRight, Award } from "lucide-react";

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
            <a
              href={c.credlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${c.title} by ${c.issuer} on Credly (opens in a new tab)`}
              className="gradient-border group panel relative flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-500 ease-out-expo motion-safe:hover:-translate-y-1"
            >
              <div className="relative m-3 grid h-36 place-items-center overflow-hidden rounded-xl border border-line bg-deep sm:h-44">
                <BrandIcon
                  name={c.icon}
                  className={`relative transition-transform duration-500 motion-safe:group-hover:scale-105 ${c.icon === "ibm" ? "size-32 text-[#78a9ff] sm:size-40" : "size-28 text-[#30c5f5] sm:size-36"}`}
                />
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
              <span className="mx-6 mb-6 inline-flex items-center gap-2 self-start text-sm font-medium text-cyan group-hover:underline sm:mx-8 sm:mb-8">
                View on Credly <ArrowUpRight aria-hidden="true" className="size-4" />
              </span>
            </a>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}
