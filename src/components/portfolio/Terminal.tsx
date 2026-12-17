import { Terminal as TerminalIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

type Kind = "heading" | "system" | "ready" | "command" | "identity" | "status" | "gap" | "rule";

interface Segment {
  text: string;
  className?: string;
}

interface Line {
  kind: Kind;
  segments: Segment[];
  /** ms per character; 0 prints the line at once (command output). */
  speed: number;
  /** pause after the line completes, in ms */
  pause: number;
}

const line = (kind: Kind, segments: Segment[], speed = 26, pause = 320): Line => ({ kind, segments, speed, pause });

const LINES: Line[] = [
  line("heading", [{ text: "SYSTEM INITIALIZATION" }], 34, 420),
  line("rule", [], 0, 120),
  line("system", [{ text: "> Initializing environment..." }], 24, 380),
  line("system", [{ text: "> Loading security modules..." }], 24, 460),
  line("system", [{ text: "> Preparing AI components..." }], 24, 340),
  line("system", [{ text: "> Connecting infrastructure..." }], 24, 520),
  line("ready", [{ text: "> System ready." }], 30, 620),
  line("gap", [], 0, 0),
  line("command", [{ text: "$ ", className: "text-success" }, { text: "whoami" }], 95, 420),
  line(
    "identity",
    [{ text: "sofyan meziane : " }, { text: "Pentester", className: "font-semibold text-violet-soft" }],
    0,
    520,
  ),
  line("rule", [], 0, 160),
  line("status", [{ text: "STATUS: " }, { text: "ONLINE", className: "text-success" }], 40, 0),
];

const FULL_TEXT = LINES.filter((l) => l.segments.length > 0)
  .map((l) => l.segments.map((s) => s.text).join(""))
  .join("\n");

const kindClass: Record<Kind, string> = {
  heading: "text-foreground font-semibold tracking-[0.18em]",
  system: "text-muted-foreground",
  ready: "text-cyan-bright",
  command: "text-foreground",
  identity: "text-foreground",
  status: "text-foreground font-semibold tracking-[0.14em]",
  gap: "",
  rule: "",
};

const lengthOf = (l: Line) => l.segments.reduce((n, s) => n + s.text.length, 0);

const START_DELAY = 1500;

/**
 * Decorative terminal. It types its content once and then stays as it is:
 * there is no input and nothing here accepts commands.
 */
export function Terminal({ className }: { className?: string }) {
  // cursor = [index of the line being written, characters written on it]
  const [cursor, setCursor] = useState<[number, number]>([0, -1]);
  const [lineIndex, chars] = cursor;
  const done = lineIndex >= LINES.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCursor([LINES.length, 0]);
      return;
    }
    const start = window.setTimeout(() => setCursor([0, 0]), START_DELAY);
    return () => window.clearTimeout(start);
  }, []);

  useEffect(() => {
    if (chars < 0 || done) return;
    const current = LINES[lineIndex];
    if (!current) return;
    const total = lengthOf(current);
    let delay: number;
    let next: [number, number];
    if (chars < total && current.speed > 0) {
      delay = current.speed + (chars % 7 === 3 ? 38 : 0);
      next = [lineIndex, chars + 1];
    } else {
      delay = current.pause;
      next = [lineIndex + 1, 0];
    }
    const id = window.setTimeout(() => setCursor(next), delay);
    return () => window.clearTimeout(id);
  }, [lineIndex, chars, done]);

  return (
    <div
      data-build=""
      data-terminal-done={done ? "true" : "false"}
      role="img"
      aria-label={`Terminal window showing: ${FULL_TEXT.replace(/\n/g, ". ")}`}
      className={cn(
        "group/terminal relative w-full rounded-2xl border border-line-strong bg-deep",
        "shadow-[0_40px_120px_-40px_var(--cyan),0_30px_60px_-30px_oklch(0.1_0.03_264)]",
        "transition-[transform,border-color,box-shadow] duration-500 ease-out-expo",
        "hover:-translate-y-1 hover:border-cyan/50",
        done && "animate-online",
        className,
      )}
    >
      {/* Title bar */}
      <div
        aria-hidden="true"
        className="relative flex h-11 items-center gap-3 rounded-t-2xl border-b border-line bg-surface/80 px-4"
      >
        <div className="flex gap-2">
          <span className="size-3 rounded-full bg-danger/90" />
          <span className="size-3 rounded-full bg-warn/90" />
          <span className="size-3 rounded-full bg-success/90" />
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-center gap-2 font-mono text-xs text-muted-foreground">
          <TerminalIcon className="size-3.5 shrink-0 text-cyan" strokeWidth={2.2} />
          <span className="truncate">sofy@portfolio:~</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[0.65rem] text-dim">
          <span className="hidden sm:inline">bash · 80×24</span>
          <span className={cn("size-1.5 rounded-full", done ? "bg-success" : "bg-warn animate-blink")} />
        </div>
      </div>

      {/* Body */}
      <div aria-hidden="true" className="relative overflow-hidden rounded-b-2xl">
        <div className="bg-grid-fine absolute inset-0 opacity-70" />
        <div className="scanlines absolute inset-0" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-sheen bg-linear-to-r from-transparent via-foreground/[0.035] to-transparent" />

        <div className="relative flex gap-4 px-4 py-6 font-mono text-[0.78rem] leading-7 sm:px-6 sm:py-8 sm:text-sm sm:leading-8">
          {/* Line numbers */}
          <div className="hidden flex-col text-right text-dim/60 select-none sm:flex">
            {LINES.map((l, i) => (
              <span key={i} className={l.kind === "rule" ? "h-4" : "h-8"}>
                {l.kind === "rule" ? "" : String(i + 1).padStart(2, "0")}
              </span>
            ))}
          </div>

          <div className="min-w-0 flex-1">
            {LINES.map((l, i) => {
              const state = done || i < lineIndex ? "done" : i === lineIndex && chars >= 0 ? "active" : "pending";
              if (l.kind === "rule") {
                return (
                  <div key={i} className="flex h-4 items-center">
                    <div
                      className={cn(
                        "h-px w-full origin-left bg-linear-to-r from-line-strong via-line to-transparent transition-transform duration-700 ease-out-expo",
                        state === "pending" ? "scale-x-0" : "scale-x-100",
                      )}
                    />
                  </div>
                );
              }
              if (l.kind === "gap") return <div key={i} className="h-7 sm:h-8" />;

              const total = lengthOf(l);
              const shown = state === "done" ? total : state === "active" ? (l.speed === 0 ? total : chars) : 0;
              const typing = state === "active" && l.speed > 0 && shown < total;
              let remaining = shown;
              let cursorPlaced = false;

              return (
                <div
                  key={i}
                  className={cn(
                    "h-7 whitespace-nowrap sm:h-8",
                    kindClass[l.kind],
                    typing && "[text-shadow:0_0_14px_var(--cyan)]",
                  )}
                >
                  {l.kind === "status" ? (
                    <span
                      className={cn(
                        "mr-2.5 inline-block size-2 rounded-full bg-success text-success align-middle transition-opacity duration-500",
                        done ? "animate-pulse-dot opacity-100" : "opacity-0",
                      )}
                    />
                  ) : null}
                  {l.segments.map((seg, s) => {
                    const visible = seg.text.slice(0, Math.max(0, remaining));
                    const hidden = seg.text.slice(visible.length);
                    remaining -= seg.text.length;
                    const showCursor = typing && !cursorPlaced && hidden.length > 0;
                    if (showCursor) cursorPlaced = true;
                    return (
                      <span key={s} className={seg.className}>
                        {visible}
                        {showCursor ? (
                          <span className="relative">
                            <span className="absolute top-[0.1em] left-0 h-[1.15em] w-[0.55ch] animate-blink bg-cyan" />
                          </span>
                        ) : null}
                        {hidden ? <span className="opacity-0">{hidden}</span> : null}
                      </span>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {/* Status strip */}
        <div className="relative flex items-center justify-between border-t border-line bg-surface/50 px-4 py-2 font-mono text-[0.65rem] text-dim sm:px-6">
          <span>tty1 · utf-8</span>
          <span className="flex items-center gap-2">
            <span className={cn("size-1.5 rounded-full", done ? "bg-success" : "bg-dim")} />
            {done ? "session active" : "booting"}
          </span>
        </div>
      </div>
    </div>
  );
}
