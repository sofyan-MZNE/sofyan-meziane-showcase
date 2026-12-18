import { motion } from "motion/react";
import { ArrowRight, Download, Mail } from "lucide-react";

import { profile } from "@/data/portfolio";

import { downloadCv } from "./cv";
import { MagneticButton } from "./MagneticButton";
import { EASE, stagger } from "./motion";
import { Terminal } from "./Terminal";

const rise = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center pt-20 pb-14 sm:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-9 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12">
        <motion.div
          variants={stagger(0, 0.055)}
          initial="hidden"
          animate="show"
          className="min-w-0"
        >
          <motion.div
            variants={rise}
            className="mb-5 inline-flex items-center gap-3 rounded-full border border-line bg-deep/70 py-1.5 pr-4 pl-3"
            data-build=""
          >
            <span className="size-2 animate-pulse-dot rounded-full bg-success text-success" />
            <span className="eyebrow text-[0.65rem] text-muted-foreground max-[360px]:tracking-[0.09em]">
              {profile.status}
            </span>
          </motion.div>

          <motion.h1
            id="hero-title"
            variants={rise}
            data-build=""
            className="text-[clamp(2.25rem,11vw,4.75rem)] leading-[1.08] font-bold tracking-[-0.055em] lg:text-[clamp(3.5rem,5.8vw,4.75rem)]"
          >
            {profile.name}
          </motion.h1>
          <motion.p
            variants={rise}
            className="mt-3 font-mono text-xs text-balance text-cyan sm:text-base"
          >
            {profile.title}
          </motion.p>

          <motion.p
            variants={rise}
            data-build=""
            className="mt-6 font-display text-[clamp(1rem,5vw,1.75rem)] leading-[1.3] font-medium tracking-tight text-balance sm:text-3xl lg:text-[clamp(1.5rem,2.2vw,1.875rem)]"
          >
            {profile.headline.map((part, i) => (
              <span key={part} className={i === 1 ? "text-gradient block" : "block"}>
                {part}
              </span>
            ))}
          </motion.p>

          <motion.p
            variants={rise}
            data-build=""
            className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed max-[360px]:text-sm text-pretty text-muted-foreground sm:text-base"
          >
            {profile.description}
          </motion.p>

          <motion.div
            variants={rise}
            className="mt-6 grid max-w-md grid-cols-2 gap-3 max-sm:[&>*]:gap-1.5 max-sm:[&>*]:px-1 max-sm:[&>*]:text-xs"
          >
            <MagneticButton
              build
              href="#projects"
              variant="primary"
              icon={<ArrowRight className="size-4" />}
            >
              View Projects
            </MagneticButton>
            <MagneticButton build href="#skills" icon={<ArrowRight className="size-4" />}>
              Explore Skills
            </MagneticButton>
            <MagneticButton build onClick={downloadCv} icon={<Download className="size-4" />}>
              Download CV
            </MagneticButton>
            <MagneticButton
              build
              href="#contact"
              variant="ghost"
              icon={<Mail className="size-4" />}
            >
              Contact Me
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: EASE, delay: 0.12 }}
          className="relative min-w-0"
        >
          <Terminal />
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        data-build=""
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-dim transition-colors hover:text-foreground sm:flex"
      >
        <span className="eyebrow text-[0.6rem]">Scroll</span>
        <span className="relative block h-10 w-px overflow-hidden bg-line-strong">
          <span className="absolute inset-x-0 top-0 h-1/3 animate-scroll-hint bg-cyan" />
        </span>
      </a>
    </section>
  );
}
