"use client";

import { useRef } from "react";
import Image from "next/image";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { ButtonLink } from "@/components/ui/Button";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { CLOSING, CTA, SITE } from "@/content/site";
import styles from "./Closing.module.css";

/** The close: a ledger-green panel with the one main action, and the Home screen rising out of it. */
export default function Closing() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["22%", "0%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [8, -4]);

  return (
    <section className={styles.section} aria-labelledby="closing-title">
      <div className="wrap">
        <div ref={ref} className={styles.panel}>
          <span className={styles.rosette} aria-hidden="true" />
          <Reveal group className={styles.copy}>
            <RevealItem as="h2" id="closing-title" className={styles.title}>
              {CLOSING.heading}
            </RevealItem>
            <RevealItem as="p" className={styles.body}>
              {CLOSING.body}
            </RevealItem>
            <RevealItem className={styles.actions}>
              <ButtonLink href={SITE.apk} download icon="android" variant="light" size="lg">
                {CTA.download}
              </ButtonLink>
              <ButtonLink href={SITE.facebook} external icon="messenger" variant="ghost-light" size="lg">
                {CTA.primaryShort}
              </ButtonLink>
            </RevealItem>
            <RevealItem as="p" className={styles.meta}>
              {SITE.apkMeta}
            </RevealItem>
          </Reveal>
          <m.div className={styles.device} style={reduce ? undefined : { y, rotate }}>
            <PhoneFrame className={styles.phone} label="Cutoff Savings screen: ₱97,350.00 across MP2, emergency fund and more">
              <Image src="/screens/savings.webp" alt="" width={720} height={1558} sizes="300px" />
            </PhoneFrame>
          </m.div>
        </div>
      </div>
    </section>
  );
}
