import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { navItems, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { EASE } from "./motion";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["top", ...navItems.map((n) => n.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id === "top" ? "" : entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    };
    desktop.addEventListener("change", close);
    window.addEventListener("keydown", onKey);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500",
        scrolled || open
          ? "border-line bg-background/85 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div
        data-build=""
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8"
      >
        <a
          href="#top"
          onClick={() => setOpen(false)}
          aria-label={`${profile.name} — back to top`}
          className="group flex items-center gap-3"
        >
          <span className="grid size-9 place-items-center rounded-lg border border-line-strong bg-deep font-mono text-sm text-cyan transition-colors duration-300 group-hover:border-cyan/60">
            {">_"}
          </span>
          <span className="font-display text-sm font-semibold tracking-wide">
            Sofyan<span className="text-dim"> Meziane</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "group relative block rounded-full px-3.5 py-2 text-[0.8rem] transition-colors duration-300",
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full border border-line-strong bg-elevated/60"
                        transition={{ duration: 0.5, ease: EASE }}
                      />
                    ) : null}
                    <span className="relative">
                      {item.label}
                      <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-cyan transition-transform duration-300 ease-out-expo group-hover:scale-x-100" />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          ref={toggle}
          className="grid size-11 cursor-pointer place-items-center rounded-lg border border-line text-foreground lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <nav
        hidden={!open}
        id="mobile-menu"
        aria-label="Mobile"
        className="max-h-[calc(100dvh-4.125rem)] overflow-y-auto overscroll-contain border-t border-line bg-background lg:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col px-5 py-4 sm:px-8">
          {navItems.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === item.id ? "location" : undefined}
                className={cn(
                  "flex items-center justify-between border-b border-line/60 py-4 font-display text-lg",
                  active === item.id ? "text-cyan" : "text-foreground",
                )}
              >
                {item.label}
                <span className="font-mono text-xs text-dim">{String(i + 1).padStart(2, "0")}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
