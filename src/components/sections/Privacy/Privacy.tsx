"use client";

import { useRef } from "react";
import { useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { PRIVACY } from "@/content/site";
import styles from "./Privacy.module.css";

const FACT_ICONS: readonly IconName[] = ["lock", "wifiOff", "download"];

interface WordProps {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function Word({ children, progress, range }: WordProps) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <m.span className={styles.word} style={{ opacity }}>
      {children}
    </m.span>
  );
}

/** The dark band. The statement lights up word by word as it scrolls through the middle of the screen. */
export default function Privacy() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: textRef, offset: ["start 0.85", "end 0.45"] });
  const words = PRIVACY.statement.split(" ");

  return (
    <section id="privacy" className={styles.section} aria-labelledby="privacy-title">
      <div className={`wrap ${styles.inner}`}>
        <Reveal>
          <h2 id="privacy-title" className={styles.title}>
            <span className={styles.lock} aria-hidden="true">
              <Icon name="lock" size={28} />
            </span>
            {PRIVACY.heading}
          </h2>
        </Reveal>

        <p ref={textRef} className={styles.statement}>
          <span className="visually-hidden">{PRIVACY.statement}</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <Word key={`${w}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>
            ))}
          </span>
        </p>

        <Reveal as="ul" group className={styles.facts}>
          {PRIVACY.facts.map((f, i) => (
            <RevealItem as="li" key={f.title} className={styles.fact}>
              <Icon name={FACT_ICONS[i]} size={22} className={styles.factIcon} />
              <h3 className={styles.factTitle}>{f.title}</h3>
              <p className={styles.factBody}>{f.body}</p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
