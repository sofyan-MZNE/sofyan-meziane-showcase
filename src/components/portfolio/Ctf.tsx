import { motion } from "motion/react";
import { ArrowUpRight, Globe, Linkedin, MapPin } from "lucide-react";

import { ctf } from "@/data/portfolio";

import { fadeUp, stagger, viewportOnce } from "./motion";
import { Section, Tag } from "./Section";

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
    >
      <motion.div
        variants={stagger()}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-5 md:grid-cols-2"
      >
        <motion.article variants={fadeUp} className="panel rounded-2xl p-5 lg:p-7">
          <h3 className="flex items-center gap-3 border-b border-line pb-4 font-mono text-sm text-cyan">
            <Globe aria-hidden="true" className="size-5" />
            Online CTFs
          </h3>
          <ul className="divide-y divide-line">
            {ctf.online.map(({ name, logo, url }) => (
              <li key={name} className="last:[&_img]:scale-125">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-24 items-center gap-4 rounded-lg py-4 transition-colors hover:text-cyan"
                >
                  <img
                    src={logo}
                    alt=""
                    width="48"
                    height="48"
                    className="size-12 shrink-0 object-contain"
                  />
                  <span className="font-display text-lg font-semibold lg:text-xl">{name}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="ml-auto size-4 shrink-0 text-dim group-hover:text-cyan"
                  />
                </a>
              </li>
            ))}
          </ul>
        </motion.article>
        <motion.article variants={fadeUp} className="panel rounded-2xl p-5 lg:p-7">
          <h3 className="flex items-center gap-3 border-b border-line pb-4 font-mono text-sm text-cyan">
            <MapPin aria-hidden="true" className="size-5" />
            In-person CTFs
          </h3>
          <ul className="divide-y divide-line">
            {ctf.inPerson.map(({ event, team, result, linkedinUrl }) => (
              <li key={event}>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-24 flex-col justify-center gap-2 rounded-lg py-4 transition-colors hover:text-cyan focus-visible:text-cyan"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-lg font-semibold text-balance lg:text-xl">{event}</h4>
                    <span className="flex shrink-0 items-center gap-1 text-cyan">
                      <Linkedin aria-hidden="true" className="size-4" />
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                      <span className="sr-only">View LinkedIn post (opens in a new tab)</span>
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <p className="text-sm text-muted-foreground">Team {team}</p>
                    <p className="font-display font-semibold text-violet-soft">
                      <span className="sr-only">Team ranking </span>
                      {result}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </motion.article>
      </motion.div>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {ctf.develops.map((skill) => (
          <Tag key={skill}>{skill}</Tag>
        ))}
      </div>
    </Section>
  );
}
