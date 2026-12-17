import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  className?: string;
  build?: boolean;
}

type Props =
  | (BaseProps & { href: string; external?: boolean; onClick?: never })
  | (BaseProps & { onClick: () => void; href?: never; external?: never });

const styles: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-[0_10px_40px_-12px_var(--cyan)] hover:bg-cyan-bright",
  outline:
    "gradient-border border border-line-strong bg-surface/60 text-foreground hover:bg-elevated/70",
  ghost: "gradient-border border border-line text-muted-foreground hover:text-foreground",
};

/** Button with a very restrained magnetic pull toward the pointer. */
export function MagneticButton(props: Props) {
  const { children, variant = "outline", icon, className, build = false } = props;
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.18);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const shared = {
    style: { x, y },
    whileTap: { scale: 0.96 },
    onPointerMove: onMove,
    onPointerLeave: onLeave,
    className: cn(
      "group relative inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-6 text-sm font-medium",
      "cursor-pointer transition-colors duration-300 ease-out-expo select-none",
      styles[variant],
      className,
    ),
    ...(build ? { "data-build": "" } : {}),
  };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {icon ? (
        <span className="relative z-10 transition-transform duration-300 ease-out-expo group-hover:translate-x-1">
          {icon}
        </span>
      ) : null}
    </>
  );

  if (props.href !== undefined) {
    return (
      <motion.a
        href={props.href}
        {...(props.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
        {...shared}
      >
        {content}
      </motion.a>
    );
  }
  return (
    <motion.button type="button" onClick={props.onClick} {...shared}>
      {content}
    </motion.button>
  );
}
