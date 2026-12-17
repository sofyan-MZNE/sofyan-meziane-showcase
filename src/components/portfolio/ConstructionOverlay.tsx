import { useEffect, useRef, useState } from "react";

/**
 * Opening sequence: a handful of autonomous light points travel across the
 * page and trace the outlines of the real interface, then vanish for good.
 *
 * INITIALIZING (0-1s) -> BUILDING (1-4s) -> COMPLETED (fade 4-5s, then removed).
 * Runs once per browser session, never follows the mouse, never takes clicks.
 */
export type BuildPhase = "INITIALIZING" | "BUILDING" | "COMPLETED";

const STORAGE_KEY = "sm-portfolio-build-played";
const DURATION = 5000;
let playedThisLoad = false;

interface Point {
  x: number;
  y: number;
}

interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

/** Layout box in viewport coordinates, ignoring entrance transforms still in flight. */
function layoutBox(el: HTMLElement): Box {
  let left = 0;
  let top = 0;
  let fixed = false;
  let node: HTMLElement | null = el;
  while (node) {
    left += node.offsetLeft;
    top += node.offsetTop;
    if (getComputedStyle(node).position === "fixed") fixed = true;
    node = node.offsetParent as HTMLElement | null;
  }
  if (!fixed) {
    left -= window.scrollX;
    top -= window.scrollY;
  }
  const width = el.offsetWidth;
  const height = el.offsetHeight;
  return { left, top, width, height, right: left + width, bottom: top + height };
}

interface Target {
  rect: Box;
  /** distance along the owning cursor's path where tracing starts / ends */
  from: number;
  to: number;
  corners: Point[];
  doneAt: number | null;
}

interface Cursor {
  color: string;
  points: Point[];
  /** cumulative distance at each point */
  dist: number[];
  total: number;
  delay: number;
  trail: Point[];
  targets: Target[];
}

interface Particle extends Point {
  vx: number;
  vy: number;
  born: number;
  color: string;
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function pointAt(c: Cursor, d: number): Point {
  const pts = c.points;
  for (let i = 1; i < pts.length; i++) {
    const end = c.dist[i] ?? 0;
    if (d <= end) {
      const start = c.dist[i - 1] ?? 0;
      const a = pts[i - 1];
      const b = pts[i];
      if (!a || !b) break;
      const f = end === start ? 0 : (d - start) / (end - start);
      return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
    }
  }
  return pts[pts.length - 1] ?? { x: 0, y: 0 };
}

function buildCursors(colors: string[], count: number, w: number, h: number): Cursor[] {
  const rects = Array.from(document.querySelectorAll<HTMLElement>("[data-build]"))
    .map(layoutBox)
    .filter((r) => r.width > 10 && r.height > 6 && r.bottom > 0 && r.top < h && r.right > 0 && r.left < w)
    .sort((a, b) => a.left + a.top * 0.6 - (b.left + b.top * 0.6));

  const entries: Point[] = [
    { x: -30, y: h * 0.18 },
    { x: w + 30, y: h * 0.3 },
    { x: w * 0.32, y: -30 },
    { x: w * 0.7, y: h + 30 },
    { x: -30, y: h * 0.82 },
    { x: w + 30, y: h * 0.75 },
  ];

  const cursors: Cursor[] = [];
  for (let i = 0; i < count; i++) {
    const start = entries[i % entries.length] ?? { x: 0, y: 0 };
    const cursor: Cursor = {
      color: colors[i % colors.length] ?? "white",
      points: [start],
      dist: [0],
      total: 0,
      delay: i * 0.07,
      trail: [],
      targets: [],
    };
    const push = (p: Point) => {
      const last = cursor.points[cursor.points.length - 1] ?? p;
      cursor.total += Math.hypot(p.x - last.x, p.y - last.y);
      cursor.points.push(p);
      cursor.dist.push(cursor.total);
    };

    rects
      .filter((_, index) => index % count === i)
      .forEach((rect) => {
        const pad = 5;
        const l = rect.left - pad;
        const t = rect.top - pad;
        const r = rect.right + pad;
        const b = rect.bottom + pad;
        const ring: Point[] = [
          { x: l, y: t },
          { x: r, y: t },
          { x: r, y: b },
          { x: l, y: b },
        ];
        // start tracing from the corner nearest to where the cursor already is
        const here = cursor.points[cursor.points.length - 1] ?? start;
        let nearest = 0;
        let best = Infinity;
        ring.forEach((p, k) => {
          const d = Math.hypot(p.x - here.x, p.y - here.y);
          if (d < best) {
            best = d;
            nearest = k;
          }
        });
        const corners = [0, 1, 2, 3, 4].map((k) => ring[(nearest + k) % 4] ?? start);
        const first = corners[0] ?? start;
        push(first);
        const from = cursor.total;
        corners.slice(1).forEach(push);
        cursor.targets.push({ rect, from, to: cursor.total, corners, doneAt: null });
      });

    // drift a little past the last outline so the exit does not stop dead
    const last = cursor.points[cursor.points.length - 1] ?? start;
    push({ x: last.x + (i % 2 === 0 ? 60 : -60), y: last.y - 40 });
    cursors.push(cursor);
  }
  return cursors;
}

export function ConstructionOverlay() {
  const [active, setActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Decide once, on the client, whether the sequence should play.
  useEffect(() => {
    const root = document.documentElement;
    let seen = playedThisLoad;
    try {
      seen = seen || window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      // storage unavailable: fall back to the in-memory flag
    }
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.dataset["build"] = "COMPLETED" satisfies BuildPhase;
      return;
    }
    setActive(true);
  }, []);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const root = document.documentElement;
    const setPhase = (phase: BuildPhase) => {
      if (root.dataset["build"] !== phase) root.dataset["build"] = phase;
    };
    setPhase("INITIALIZING");

    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.scale(dpr, dpr);

    const css = getComputedStyle(root);
    const token = (name: string) => css.getPropertyValue(name).trim() || "white";
    const colors = [token("--cyan"), token("--violet-soft"), token("--blue"), token("--cyan-bright"), token("--violet")];
    const cursors = buildCursors(colors, w < 768 ? 4 : 5, w, h);
    const particles: Particle[] = [];
    const maxParticles = w < 768 ? 24 : 60;

    let raf = 0;
    let startTime = 0;
    let frame = 0;

    const finish = () => {
      ctx.clearRect(0, 0, w, h);
      playedThisLoad = true;
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // ignore
      }
      setPhase("COMPLETED");
      setActive(false);
    };

    const draw = (now: number) => {
      if (!startTime) startTime = now;
      const ms = now - startTime;
      const t = ms / 1000;
      if (ms >= DURATION) {
        finish();
        return;
      }
      if (t >= 1) setPhase("BUILDING");
      frame++;

      const fade = t < 4 ? 1 : clamp(1 - (t - 4) / 0.9);
      ctx.clearRect(0, 0, w, h);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      // soft scanning band while things are being built
      if (t > 0.8 && t < 3.6) {
        const sy = ((t - 0.8) / 2.8) * (h + 160) - 80;
        const band = ctx.createLinearGradient(0, sy - 80, 0, sy + 2);
        band.addColorStop(0, "transparent");
        band.addColorStop(1, colors[0] ?? "white");
        ctx.globalAlpha = 0.05 * fade;
        ctx.fillStyle = band;
        ctx.fillRect(0, sy - 80, w, 82);
        ctx.globalAlpha = 0.22 * fade;
        ctx.fillStyle = colors[0] ?? "white";
        ctx.fillRect(0, sy, w, 1);
      }

      for (const c of cursors) {
        const progress = easeInOut(clamp((t - 0.12 - c.delay) / 3.7));
        const d = progress * c.total;
        const head = pointAt(c, d);

        // outlines of the interface elements this cursor is responsible for
        for (const target of c.targets) {
          const f = clamp((d - target.from) / (target.to - target.from));
          if (f <= 0) continue;
          if (f >= 1 && target.doneAt === null) target.doneAt = t;
          const since = target.doneAt === null ? 0 : t - target.doneAt;
          const perimeter = target.to - target.from;
          let budget = f * perimeter;

          ctx.beginPath();
          const firstCorner = target.corners[0];
          if (!firstCorner) continue;
          ctx.moveTo(firstCorner.x, firstCorner.y);
          for (let k = 1; k < target.corners.length && budget > 0; k++) {
            const a = target.corners[k - 1];
            const b = target.corners[k];
            if (!a || !b) break;
            const len = Math.hypot(b.x - a.x, b.y - a.y);
            const part = Math.min(1, budget / len);
            ctx.lineTo(a.x + (b.x - a.x) * part, a.y + (b.y - a.y) * part);
            budget -= len;
          }
          ctx.strokeStyle = c.color;
          ctx.lineWidth = 1;
          ctx.shadowColor = c.color;
          ctx.shadowBlur = target.doneAt === null ? 10 : 4;
          ctx.globalAlpha = (target.doneAt === null ? 0.85 : Math.max(0.16, 0.85 - since * 0.9)) * fade;
          ctx.stroke();
          ctx.shadowBlur = 0;

          // brief light pulse when an element is completed
          if (target.doneAt !== null && since < 0.5) {
            const r = target.rect;
            ctx.globalAlpha = 0.07 * (1 - since / 0.5) * fade;
            ctx.fillStyle = c.color;
            ctx.fillRect(r.left - 5, r.top - 5, r.width + 10, r.height + 10);
          }
        }

        // trail
        c.trail.push(head);
        if (c.trail.length > 26) c.trail.shift();
        const appear = clamp((t - c.delay) / 0.5);
        ctx.strokeStyle = c.color;
        for (let i = 1; i < c.trail.length; i++) {
          const a = c.trail[i - 1];
          const b = c.trail[i];
          if (!a || !b) continue;
          ctx.globalAlpha = (i / c.trail.length) * 0.55 * fade * appear;
          ctx.lineWidth = 0.6 + (i / c.trail.length) * 1.2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        // particles shed along the way
        if (frame % 3 === 0 && fade === 1 && particles.length < maxParticles) {
          particles.push({
            x: head.x,
            y: head.y,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            born: t,
            color: c.color,
          });
        }

        // the point itself: a small diamond with a halo
        ctx.globalAlpha = 0.18 * fade * appear;
        ctx.fillStyle = c.color;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = fade * appear;
        ctx.shadowColor = c.color;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.moveTo(head.x, head.y - 4);
        ctx.lineTo(head.x + 4, head.y);
        ctx.lineTo(head.x, head.y + 4);
        ctx.lineTo(head.x - 4, head.y);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (!p) continue;
        const age = t - p.born;
        if (age > 0.7) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        ctx.globalAlpha = (1 - age / 0.7) * 0.6 * fade;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 1.5, 1.5);
      }
      ctx.globalAlpha = 1;

      raf = window.requestAnimationFrame(draw);
    };

    raf = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(raf);
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="construction-overlay"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
}
