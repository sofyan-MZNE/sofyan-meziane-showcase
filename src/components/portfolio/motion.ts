import type { Transition, Variants } from "motion/react";

/** One easing curve and a small set of durations for the whole site. */
export const EASE = [0.16, 1, 0.3, 1] as const;

export const transition = {
  fast: { duration: 0.35, ease: EASE },
  base: { duration: 0.7, ease: EASE },
  slow: { duration: 1, ease: EASE },
} satisfies Record<string, Transition>;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: transition.base },
};

export const stagger = (delayChildren = 0, staggerChildren = 0.07): Variants => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
});

export const viewportOnce = { once: true, margin: "0px 0px -12% 0px" } as const;
