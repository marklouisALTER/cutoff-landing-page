import type { Transition, Variants } from "motion/react";

/** Shared easing: a fast start that settles softly (matches --ease-out in globals.css). */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const enter: Transition = { duration: 0.7, ease: EASE_OUT };

/** Scroll reveals run once, a little before the element is fully in view. */
export const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: enter },
};

export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** fadeUp that waits `delay` seconds (a variant's own transition wins over the component's). */
export const fadeUpAfter = (delay: number): Variants => ({
  hidden: fadeUp.hidden,
  visible: { opacity: 1, y: 0, transition: { ...enter, delay } },
});
