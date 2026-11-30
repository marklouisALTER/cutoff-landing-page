"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { AnimatePresence, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import * as m from "motion/react-m";
import { Icon } from "@/components/ui/Icon";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";
import { TOUR } from "@/content/site";
import styles from "./Tour.module.css";

const STEPS = TOUR.steps;
const LAST = STEPS.length - 1;

/**
 * The phone simulator. The section is one screen per step tall; inside it a sticky stage holds the
 * phone while the page scrolls, and the scroll position picks the screen. Clicking a step scrolls to
 * it, so the tour also works by keyboard and without scrolling through every step.
 */
export default function Tour() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const sync = useCallback((p: number) => {
    const pos = Math.min(STEPS.length - 0.0001, Math.max(0, p * STEPS.length));
    const next = Math.min(LAST, Math.floor(pos));
    // The active step's progress bar follows the scroll without re-rendering React.
    ref.current?.style.setProperty("--step-p", (pos - next).toFixed(3));
    setActive((prev) => (prev === next ? prev : next));
  }, []);

  useMotionValueEvent(scrollYProgress, "change", sync);
  // A reload or anchor jump can land mid-tour: pick the right step before the first scroll event.
  // Read it on the next frame, once layout has measured the section.
  useEffect(() => {
    const id = requestAnimationFrame(() => sync(scrollYProgress.get()));
    return () => cancelAnimationFrame(id);
  }, [scrollYProgress, sync]);

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + span * ((i + 0.5) / STEPS.length), behavior: reduce ? "auto" : "smooth" });
  };

  const step = STEPS[active];

  return (
    <section
      ref={ref}
      id="tour"
      className={styles.tour}
      // reason: CSS custom properties are not in React's CSSProperties type.
      style={{ "--steps": STEPS.length } as CSSProperties}
      aria-labelledby="tour-title"
    >
      <div className={styles.sticky}>
        <div className={cn("wrap", styles.grid)}>
          <div className={styles.copy}>
            <h2 id="tour-title" className={styles.title}>
              {TOUR.heading}
            </h2>
            <p className={styles.sub}>{TOUR.sub}</p>

            <ol className={styles.steps}>
              {STEPS.map((s, i) => {
                const on = i === active;
                return (
                  <li key={s.id} className={cn(styles.step, on && styles.stepOn, i < active && styles.stepPast)}>
                    <button
                      type="button"
                      className={styles.stepHead}
                      aria-current={on ? "step" : undefined}
                      onClick={() => goTo(i)}
                    >
                      <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                      <span className={styles.stepKicker}>{s.kicker}</span>
                      <span className={styles.stepTrack} aria-hidden="true">
                        <span className={styles.stepFill} />
                      </span>
                    </button>
                    <div className={styles.stepBody}>
                      <div>
                        <h3 className={styles.stepTitle}>{s.title}</h3>
                        <p className={styles.stepText}>{s.body}</p>
                        <ul className={styles.points}>
                          {s.points.map((p) => (
                            <li key={p}>
                              <Icon name="check" size={16} strokeWidth={2.4} />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className={styles.device}>
            <span className={styles.halo} aria-hidden="true" />
            <PhoneFrame className={styles.phone} label={step.alt}>
              {STEPS.map((s, i) => (
                <Image
                  key={s.id}
                  src={`/screens/${s.id}.webp`}
                  alt=""
                  width={720}
                  height={1558}
                  sizes="340px"
                  loading={i <= 1 ? "eager" : "lazy"}
                  className={cn(styles.screen, i === active && styles.screenOn, i < active && styles.screenPast)}
                />
              ))}
            </PhoneFrame>

            <AnimatePresence mode="wait" initial={false}>
              <m.p
                key={step.id}
                className={cn(styles.chip, active % 2 === 1 && styles.chipAlt)}
                initial={reduce ? false : { opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                aria-hidden="true"
              >
                <span className={styles.chipDot} />
                {step.chip}
              </m.p>
            </AnimatePresence>

            <p className={styles.counter} aria-live="polite">
              <span className="visually-hidden">Showing step </span>
              {String(active + 1).padStart(2, "0")}
              <span className={styles.counterOf}> / {String(STEPS.length).padStart(2, "0")}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
