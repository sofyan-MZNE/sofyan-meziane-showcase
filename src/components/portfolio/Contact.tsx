import { motion } from "motion/react";
import { ArrowUpRight, Download, Github, Linkedin, Mail, type LucideIcon } from "lucide-react";

import { profile } from "@/data/portfolio";

import { downloadCv } from "./cv";
import { MagneticButton } from "./MagneticButton";
import { EASE, fadeUp, stagger, viewportOnce } from "./motion";

const channels: Array<{
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
  external: boolean;
}> = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/sofyan-meziane",
    href: profile.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/sofyan-MZNE",
    href: profile.github,
    icon: Github,
    external: true,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      <motion.div
        variants={stagger(0, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mx-auto w-full max-w-7xl px-5 text-center sm:px-8"
      >
        <motion.p variants={fadeUp} className="eyebrow text-cyan">
          08 — Contact
        </motion.p>
        <h2
          id="contact-title"
          className="mt-6 text-[2.6rem] leading-[1.02] font-semibold text-balance sm:text-7xl"
        >
          <span className="block overflow-hidden pb-2">
            <motion.span
              className="block"
              initial={{ y: "110%" }}
              whileInView={{ y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 1.1, ease: EASE }}
            >
              Let's Build Something <span className="text-gradient">Secure.</span>
            </motion.span>
          </span>
        </h2>
        <motion.p
          variants={fadeUp}
          className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
        >
          Interested in cybersecurity, penetration testing, AI, or collaborative technical projects?
          Feel free to get in touch.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap justify-center gap-3">
          <MagneticButton
            href={`mailto:${profile.email}`}
            variant="primary"
            icon={<Mail className="size-4" />}
          >
            Send an Email
          </MagneticButton>
          <MagneticButton onClick={downloadCv} icon={<Download className="size-4" />}>
            Download CV
          </MagneticButton>
        </motion.div>

        <motion.ul
          variants={stagger(0.2, 0.08)}
          className="mt-16 grid gap-4 text-left lg:grid-cols-3"
        >
          {channels.map((c) => (
            <motion.li key={c.label} variants={fadeUp}>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                className="gradient-border group panel flex h-full items-center gap-4 rounded-2xl p-5 transition-transform duration-500 ease-out-expo hover:-translate-y-1"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line-strong bg-deep text-cyan transition-transform duration-500 ease-out-expo group-hover:scale-110">
                  <c.icon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="eyebrow block text-[0.6rem] text-dim">{c.label}</span>
                  <span className="mt-1 block wrap-anywhere text-sm text-foreground">
                    {c.value}
                  </span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-dim transition-[color,transform] duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan" />
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}
