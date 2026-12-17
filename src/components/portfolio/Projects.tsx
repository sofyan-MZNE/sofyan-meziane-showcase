import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState, type PointerEvent } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { projects, type Project, type ProjectAccent } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { EASE, viewportOnce } from "./motion";
import { ProjectVisual } from "./ProjectVisual";
import { Section, Tag } from "./Section";

const accentText: Record<ProjectAccent, string> = {
  cyan: "text-cyan",
  violet: "text-violet-soft",
  blue: "text-blue",
};

const accentWash: Record<ProjectAccent, string> = {
  cyan: "from-cyan/12",
  violet: "from-violet-soft/12",
  blue: "from-blue/12",
};

/** Grid rhythm: 2 wide / 3 even / 2 wide (mirrored) / 2 even. */
const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });
  const wide = index === 0 || index === 6;

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--px", `${px * 100}%`);
    el.style.setProperty("--py", `${py * 100}%`);
    if (reduce || e.pointerType !== "mouse") return;
    ry.set((px - 0.5) * 7);
    rx.set((0.5 - py) * 7);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.8, ease: EASE, delay: (index % 3) * 0.08 }}
      className={cn("[perspective:1200px]", spans[index] ?? "lg:col-span-4")}
    >
      <motion.button
        type="button"
        onClick={onOpen}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry }}
        whileTap={{ scale: 0.985 }}
        aria-label={`${project.title} — view details`}
        data-build=""
        className={cn(
          "gradient-border spotlight group panel relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl text-left",
          "transition-shadow duration-500 hover:shadow-[0_40px_80px_-40px_var(--cyan)]",
          wide && "sm:flex-row",
        )}
      >
        {/* visual */}
        <div
          className={cn(
            "relative overflow-hidden bg-linear-to-br to-transparent",
            accentWash[project.accent],
            accentText[project.accent],
            wide ? "sm:w-[46%] sm:shrink-0" : "",
          )}
        >
          <div className={cn("absolute inset-0", index % 3 === 0 ? "bg-grid-fine" : index % 3 === 1 ? "bg-dots" : "bg-hatch")} />
          <ProjectVisual
            kind={project.visual}
            className="relative aspect-[16/9] h-full w-full p-4 transition-transform duration-700 ease-out-expo group-hover:scale-[1.07]"
          />
          <span className="absolute top-4 left-5 font-mono text-xs tracking-widest text-foreground/70">
            {project.number}
          </span>
        </div>

        {/* copy */}
        <div className="relative flex flex-1 flex-col p-6 sm:p-7">
          <p className={cn("eyebrow mb-3 text-[0.62rem] leading-relaxed", accentText[project.accent])}>
            {project.categories.join(" / ")}
          </p>
          <h3 className="text-xl leading-snug font-semibold text-balance sm:text-[1.4rem]">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.slice(0, wide ? 6 : 4).map((t, i) => (
              <span
                key={t}
                style={{ transitionDelay: `${i * 35}ms` }}
                className="transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5"
              >
                <Tag>{t}</Tag>
              </span>
            ))}
            {project.stack.length > (wide ? 6 : 4) ? (
              <Tag className="text-dim">+{project.stack.length - (wide ? 6 : 4)}</Tag>
            ) : null}
          </div>
          <span className="mt-auto flex items-center gap-2 pt-7 text-sm font-medium text-foreground">
            View Details
            <ArrowUpRight className="size-4 text-cyan transition-transform duration-300 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1" />
            <span className="ml-2 h-px flex-1 origin-left scale-x-0 bg-linear-to-r from-cyan/60 to-transparent transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
          </span>
        </div>
      </motion.button>
    </motion.li>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      <div className={cn("relative overflow-hidden border-b border-line bg-linear-to-br to-transparent", accentWash[project.accent], accentText[project.accent])}>
        <div className="bg-grid-fine absolute inset-0" />
        <ProjectVisual kind={project.visual} className="relative mx-auto h-44 w-full max-w-md p-4 sm:h-56" />
      </div>
      <div className="p-6 sm:p-10">
        <p className={cn("eyebrow mb-3 text-[0.65rem] leading-relaxed", accentText[project.accent])}>
          Project {project.number} — {project.categories.join(" / ")}
        </p>
        <DialogTitle className="font-display text-2xl leading-tight font-semibold text-balance sm:text-3xl">
          {project.title}
        </DialogTitle>
        <DialogDescription asChild>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {project.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </DialogDescription>

        {project.groups.length > 0 ? (
          <div className={cn("mt-8 grid gap-8", project.groups.length > 1 && "sm:grid-cols-2")}>
            {project.groups.map((group) => (
              <section key={group.label} aria-label={group.label}>
                <h4 className="eyebrow mb-4 text-[0.65rem] text-foreground">{group.label}</h4>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className={cn("mt-2 size-1 shrink-0 rounded-full bg-current", accentText[project.accent])} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ) : null}

        <div className="mt-8 border-t border-line pt-6">
          <h4 className="eyebrow mb-4 text-[0.65rem] text-foreground">Technologies</h4>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export function Projects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [last, setLast] = useState<Project | null>(null);
  const open = (p: Project) => {
    setLast(p);
    setOpenId(p.id);
  };

  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Featured projects"
      title={
        <>
          Engineering work, presented as <span className="text-gradient">case studies</span>.
        </>
      }
      lead="Academic, internship and personal projects across security, AI, cloud and data engineering. Open any card for the full breakdown."
      backdrop={
        <>
          <div className="bg-grid mask-fade-y absolute inset-0 opacity-60" />
          <div className="absolute top-[20%] left-[-10%] size-[560px] rounded-full bg-blue/6 blur-[130px]" />
          <div className="absolute right-[-10%] bottom-[10%] size-[520px] rounded-full bg-violet/8 blur-[130px]" />
        </>
      }
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onOpen={() => open(p)} />
        ))}
      </ul>

      <Dialog open={openId !== null} onOpenChange={(v) => (v ? undefined : setOpenId(null))}>
        <DialogContent className="max-h-[90svh] w-[calc(100%-1.5rem)] max-w-3xl gap-0 overflow-y-auto rounded-2xl border-line-strong bg-popover p-0 sm:rounded-2xl [&>button]:top-4 [&>button]:right-4 [&>button]:z-10 [&>button]:grid [&>button]:size-9 [&>button]:place-items-center [&>button]:rounded-full [&>button]:border [&>button]:border-line-strong [&>button]:bg-deep [&>button]:opacity-100">
          {last ? <ProjectDetails project={last} /> : null}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
