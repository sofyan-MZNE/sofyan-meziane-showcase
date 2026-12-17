import { useEffect, useRef } from "react";

/** A soft light that follows the pointer across the whole page. */
export function AmbientLight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let x = window.innerWidth * 0.65;
    let y = window.innerHeight * 0.35;
    const apply = () => {
      raf = 0;
      el.style.transform = `translate3d(${x - 320}px, ${y - 320}px, 0)`;
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = window.requestAnimationFrame(apply);
    };
    apply();
    el.style.opacity = "1";
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        ref={ref}
        className="size-[640px] rounded-full opacity-0 transition-[transform,opacity] duration-700 ease-out will-change-transform"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--cyan) 9%, transparent), color-mix(in oklab, var(--violet) 4%, transparent) 45%, transparent 70%)",
        }}
      />
    </div>
  );
}
