import { motion } from "motion/react";
import { ArrowRight, Download, Mail } from "lucide-react";

import { profile } from "@/data/portfolio";

import { downloadCv } from "./cv";
import { MagneticButton } from "./MagneticButton";
import { EASE, stagger } from "./motion";
import { Terminal } from "./Terminal";

const rise = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-grid mask-radial absolute inset-0 animate-drift" />
      <div className="absolute -top-40 right-[-10%] size-[720px] rounded-full bg-cyan/10 blur-[120px]" />
      <div className="absolute right-[18%] bottom-[-20%] size-[520px] rounded-full bg-violet/10 blur-[120px]" />
      <div className="absolute top-[30%] -left-40 size-[420px] rounded-full bg-blue/5 blur-[110px]" />

      {/* faint network */}
      <svg className="absolute inset-0 h-full w-full text-cyan opacity-[0.13]" preserveAspectRatio="none" viewBox="0 0 1200 800">
        <g fill="none" stroke="currentColor" strokeWidth="0.6">
          <path d="M80 620 L260 470 L430 560 L610 380 L820 450 L1010 250 L1160 330" />
          <path d="M260 470 L330 250 L610 380 L700 140 L1010 250" />
          <path d="M430 560 L560 700 L820 450 L930 640 L1160 560" />
        </g>
        <g fill="currentColor">
          {[
            [260, 470], [430, 560], [610, 380], [820, 450], [1010, 250], [330, 250], [700, 140], [560, 700], [930, 640],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.4" />
          ))}
        </g>
      </svg>

      {/* floating geometry */}
      <div className="absolute top-[18%] left-[46%] size-16 animate-float-slow rounded-xl border border-line-strong/60" />
      <div className="absolute top-[72%] left-[6%] size-10 rotate-45 animate-float-slow border border-violet/25 [animation-delay:-5s]" />
      <div className="absolute top-[12%] right-[6%] size-24 animate-float-slow rounded-full border border-dashed border-line-strong/50 [animation-delay:-9s]" />
      <div className="absolute right-[44%] bottom-[14%] size-2 animate-float-slow rounded-full bg-cyan/60 [animation-delay:-3s]" />
      <div className="absolute top-[40%] left-[3%] size-1.5 animate-float-slow rounded-full bg-violet-soft/60 [animation-delay:-7s]" />

      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-background" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-svh items-center pt-28 pb-24 lg:pt-24">
      <HeroBackdrop />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12">
        <motion.div variants={stagger(0.15, 0.1)} initial="hidden" animate="show" className="min-w-0">
          <motion.div variants={rise} className="mb-8 inline-flex items-center gap-3 rounded-full border border-line bg-deep/70 py-1.5 pr-4 pl-3" data-build="">
            <span className="size-2 animate-pulse-dot rounded-full bg-success text-success" />
            <span className="eyebrow text-[0.65rem] text-muted-foreground">{profile.status}</span>
          </motion.div>

          <motion.p variants={rise} className="font-display text-sm font-semibold tracking-[0.32em] text-foreground uppercase" data-build="">
            {profile.name}
          </motion.p>
          <motion.p variants={rise} className="mt-2 font-mono text-xs tracking-wide text-cyan sm:text-sm">
            {profile.title}
          </motion.p>

          <h1
            id="hero-title"
            data-build=""
            className="mt-7 text-[2.35rem] leading-[1.04] font-semibold sm:text-6xl xl:text-[4.25rem]"
          >
            {profile.headline.map((part, i) => (
              <span key={part} className="block overflow-hidden pb-1">
                <motion.span
                  className={i === 1 ? "text-gradient block" : "block"}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.35 + i * 0.12 }}
                >
                  {part}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            variants={rise}
            data-build=""
            className="mt-7 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
          >
            {profile.description}
          </motion.p>

          <motion.div variants={rise} className="mt-10 flex flex-wrap gap-3">
            <MagneticButton build href="#projects" variant="primary" icon={<ArrowRight className="size-4" />}>
              View My Projects
            </MagneticButton>
            <MagneticButton build href="#skills" icon={<ArrowRight className="size-4" />}>
              Explore My Skills
            </MagneticButton>
            <MagneticButton build onClick={downloadCv} icon={<Download className="size-4" />}>
              Download CV
            </MagneticButton>
            <MagneticButton build href="#contact" variant="ghost" icon={<Mail className="size-4" />}>
              Contact Me
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
          className="relative min-w-0"
        >
          <div aria-hidden="true" className="absolute -inset-10 -z-10 rounded-full bg-linear-to-br from-cyan/20 via-transparent to-violet/20 blur-3xl" />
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
