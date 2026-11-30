"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { CTA, HERO, SITE } from "@/content/site";
import styles from "./Hero.module.css";

/** Entrance order: a CSS animation delay step, so the hero paints and animates before any JS runs. */
// reason: CSS custom properties are not in React's CSSProperties type.
const step = (n: number) => ({ "--d": n }) as CSSProperties;

/**
 * The approved Figma banner ("Cutoff — Hero banner 1920x1080") as live HTML: copy on the left, three
 * phones on a tilted 3D stage on the right. Everything enters once on load in CSS; while the hero scrolls
 * away the stage flattens and the side phones spread (Motion), so the depth reads without pointer tilt.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const rotateX = useTransform(scrollYProgress, [0, 1], [10, 2]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [-22, -8]);
  const spreadL = useTransform(scrollYProgress, [0, 1], ["0cqw", "-6cqw"]);
  const spreadR = useTransform(scrollYProgress, [0, 1], ["0cqw", "6cqw"]);
  const lift = useTransform(scrollYProgress, [0, 1], ["0cqw", "-8cqw"]);

  return (
    <section ref={ref} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.bg} aria-hidden="true">
        <span className={styles.rosette} />
        <span className={styles.glow} />
      </div>

      <div className={`wrap ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={`${styles.badge} ${styles.enter}`} style={step(0)}>
            <span className={styles.dot} aria-hidden="true" />
            {HERO.badge}
          </p>
          <h1 id="hero-title" className={`${styles.title} ${styles.enter}`} style={step(1)}>
            {HERO.headline[0]} <br className={styles.br} />
            {HERO.headline[1]} <span className={styles.mint}>{HERO.highlight}</span>
          </h1>
          <p className={`${styles.sub} ${styles.enter}`} style={step(2)}>
            {HERO.sub}
          </p>
          <div className={`${styles.actions} ${styles.enter}`} style={step(3)}>
            <ButtonLink href={SITE.facebook} external icon="messenger" variant="light" size="lg">
              {CTA.primary}
            </ButtonLink>
            <ButtonLink href={SITE.apk} download icon="android" variant="ghost-light" size="lg">
              {CTA.download}
            </ButtonLink>
          </div>
          <p className={`${styles.note} ${styles.enter}`} style={step(4)}>
            <Icon name="lock" size={16} />
            {HERO.note}
          </p>
          <p className={`${styles.meta} ${styles.enter}`} style={step(5)}>
            {SITE.apkMeta}
          </p>
        </div>

        <div className={styles.scene}>
          <m.div className={styles.stage} style={reduce ? undefined : { rotateX, rotateY, y: lift }}>
            <div className={`${styles.slot} ${styles.slotLeft}`}>
              <m.div style={reduce ? undefined : { x: spreadL }}>
                <div className={styles.rise} style={step(4)}>
                  <PhoneFrame className={styles.phone} label="Cutoff Quick add screen: logging a Loan payment">
                    <Image src="/screens/quickadd.webp" alt="" width={720} height={1558} sizes="380px" />
                  </PhoneFrame>
                </div>
              </m.div>
            </div>
            <div className={`${styles.slot} ${styles.slotRight}`}>
              <m.div style={reduce ? undefined : { x: spreadR }}>
                <div className={styles.rise} style={step(5)}>
                  <PhoneFrame className={styles.phone} label="Cutoff Summary screen: money received this year">
                    <Image src="/screens/summary.webp" alt="" width={720} height={1558} sizes="380px" />
                  </PhoneFrame>
                </div>
              </m.div>
            </div>
            <div className={`${styles.slot} ${styles.slotCenter}`}>
              <div className={styles.rise} style={step(2)}>
                <PhoneFrame className={styles.phone} label="Cutoff Home screen: ₱5,451.00 left to spend, 2 days to payday">
                  <Image src="/screens/home.webp" alt="" width={720} height={1558} sizes="380px" preload />
                </PhoneFrame>
              </div>
            </div>

            <div className={`${styles.slot} ${styles.chipLeft}`} aria-hidden="true">
              <div className={`${styles.chip} ${styles.rise}`} style={step(7)}>
                <span className={styles.chipIcon}>
                  <Icon name="calendar" size={24} />
                </span>
                <span className={styles.chipText}>
                  <span className={styles.chipLabel}>{HERO.chips.left.label}</span>
                  <span className={styles.chipValue}>{HERO.chips.left.value}</span>
                </span>
              </div>
            </div>
            <div className={`${styles.slot} ${styles.chipRight}`} aria-hidden="true">
              <div className={`${styles.chip} ${styles.rise}`} style={step(8)}>
                <span className={`${styles.chipIcon} ${styles.chipIconPink}`}>
                  <Icon name="card" size={24} />
                </span>
                <span className={styles.chipText}>
                  <span className={styles.chipLabel}>{HERO.chips.loan.label}</span>
                  <span className={styles.chipName}>{HERO.chips.loan.value}</span>
                </span>
                <span className={styles.radio} />
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
