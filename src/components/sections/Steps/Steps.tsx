"use client";

import * as m from "motion/react-m";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { EASE_OUT, VIEWPORT } from "@/lib/motion";
import { STEPS } from "@/content/site";
import styles from "./Steps.module.css";

const ICONS: readonly IconName[] = ["calendar", "card", "plus"];

/** Quick add's four actions, in the app's own tints (Home screen). */
const ACTIONS = [
  { label: "Spent", tone: "spent" },
  { label: "Income", tone: "income" },
  { label: "Lend", tone: "lend" },
  { label: "Save", tone: "save" },
] as const;

interface StepVisualProps {
  index: number;
}

/** A small, real piece of the setup screen for each step. */
function StepVisual({ index }: StepVisualProps) {
  if (index === 0) {
    return (
      <div className={styles.chips} aria-hidden="true">
        <span className={`${styles.chip} ${styles.chipOn}`}>15th</span>
        <span className={`${styles.chip} ${styles.chipOn}`}>30th</span>
        <span className={styles.chip}>Weekend: day before</span>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className={styles.chips} aria-hidden="true">
        <span className={styles.chip}>
          <i className={styles.swatchLedger} /> Payroll
        </span>
        <span className={styles.chip}>
          <i className={styles.swatchBlue} /> GCash
        </span>
        <span className={styles.chip}>
          <i className={styles.swatchSand} /> Cash
        </span>
      </div>
    );
  }
  return (
    <div className={styles.tiles} aria-hidden="true">
      {ACTIONS.map((a) => (
        <span key={a.label} className={`${styles.tile} ${styles[a.tone]}`}>
          {a.label}
        </span>
      ))}
    </div>
  );
}

/** Three steps on one rule; the rule draws across as the section comes into view. */
export default function Steps() {
  return (
    <section className={styles.section} aria-labelledby="steps-title">
      <div className="wrap">
        <SectionHead id="steps-title" title={STEPS.heading} />
        <div className={styles.track}>
          <m.span
            className={styles.rule}
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.15 }}
          />
          <m.span
            className={styles.ruleV}
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.15 }}
          />
          <Reveal as="ol" group gap={0.14} delay={0.2} className={styles.list}>
            {STEPS.items.map((s, i) => (
              <RevealItem as="li" key={s.n} className={styles.item}>
                <span className={styles.badge}>
                  <Icon name={ICONS[i]} size={22} />
                </span>
                <span className={styles.num}>{s.n}</span>
                <h3 className={styles.title}>{s.title}</h3>
                <p className={styles.body}>{s.body}</p>
                <StepVisual index={i} />
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
