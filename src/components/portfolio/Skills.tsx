import { AnimatePresence, motion } from "motion/react";
import { Brain, Cloud, Code2, Database, ShieldCheck, type LucideIcon } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";

import { skillCategories, type SkillCategoryId } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { EASE, fadeUp, viewportOnce } from "./motion";
import { Section } from "./Section";

const icons: Record<SkillCategoryId, LucideIcon> = {
  languages: Code2,
  security: ShieldCheck,
  cloud: Cloud,
  databases: Database,
  "dev-ai": Brain,
};

export function Skills() {
  const [activeId, setActiveId] = useState<SkillCategoryId>("security");
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = skillCategories.find((c) => c.id === activeId) ?? skillCategories[0];
  if (!active) return null;
  const ActiveIcon = icons[active.id];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = skillCategories.findIndex((c) => c.id === activeId);
    let next = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % skillCategories.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + skillCategories.length) % skillCategories.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = skillCategories.length - 1;
    else return;
    e.preventDefault();
    const target = skillCategories[next];
    if (target) {
      setActiveId(target.id);
      tabs.current[next]?.focus();
    }
  };

  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Technical skills"
      title={
        <>
          A toolkit built around <span className="text-gradient">security, cloud and AI</span>.
        </>
      }
      lead="Explore the technologies I work with, grouped by domain."
      className="bg-deep/60"
      backdrop={
        <>
          <div className="bg-hatch mask-fade-y absolute inset-0" />
          <div className="absolute top-[-10%] right-[-8%] size-[520px] rounded-full bg-cyan/8 blur-[120px]" />
        </>
      }
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-6 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-10"
      >
        <div
          role="tablist"
          aria-label="Skill categories"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {skillCategories.map((cat, i) => {
            const Icon = icons[cat.id];
            const selected = cat.id === activeId;
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`skill-tab-${cat.id}`}
                aria-selected={selected}
                aria-controls="skill-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(cat.id)}
                className={cn(
                  "group relative flex shrink-0 cursor-pointer items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm transition-colors duration-300",
                  selected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId="skill-active"
                    className="absolute inset-0 rounded-xl border border-line-strong bg-elevated/70 shadow-[inset_2px_0_0_var(--cyan)]"
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                ) : null}
                <Icon
                  className={cn(
                    "relative size-4.5 shrink-0 transition-[color,transform] duration-300 group-hover:scale-110",
                    selected ? "text-cyan" : "text-dim",
                  )}
                />
                <span className="relative font-medium whitespace-nowrap">{cat.label}</span>
                <span className="relative ml-auto hidden font-mono text-[0.65rem] text-dim lg:inline">
                  {String(cat.skills.length).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="skill-panel"
          role="tabpanel"
          aria-labelledby={`skill-tab-${active.id}`}
          tabIndex={0}
          className="panel relative min-h-[340px] overflow-hidden rounded-2xl p-6 sm:p-10"
        >
          <div aria-hidden="true" className="bg-grid-fine absolute inset-0 opacity-50" />
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="relative"
            >
              <div className="mb-8 flex items-start gap-4">
                <motion.span
                  initial={{ rotate: -12, scale: 0.8 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="grid size-12 shrink-0 place-items-center rounded-xl border border-line-strong bg-deep text-cyan"
                >
                  <ActiveIcon className="size-5" />
                </motion.span>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold sm:text-2xl">{active.label}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{active.note}</p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {active.skills.map((skill, i) => (
                  <motion.li
                    key={skill}
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.45, ease: EASE, delay: 0.05 + i * 0.035 }}
                  >
                    <span className="gradient-border group/skill inline-flex items-center gap-2.5 rounded-lg border border-line bg-deep/80 px-4 py-2.5 text-sm text-foreground/90 transition-[color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:text-foreground hover:shadow-[0_8px_30px_-12px_var(--cyan)]">
                      <span className="size-1.5 rounded-full bg-cyan/70 transition-transform duration-300 group-hover/skill:scale-150" />
                      {skill}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </Section>
  );
}
