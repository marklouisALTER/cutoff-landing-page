import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal, RevealItem } from "./Reveal";
import styles from "./SectionHead.module.css";

interface SectionHeadProps {
  /** The h2's id: the section points `aria-labelledby` at it. */
  id: string;
  title: ReactNode;
  sub?: ReactNode;
  tone?: "ink" | "light";
  align?: "start" | "split";
  className?: string;
}

/** The one heading pattern on the page: h2, then a single line under it (or beside it, `split`). */
export function SectionHead({ id, title, sub, tone = "ink", align = "start", className }: SectionHeadProps) {
  return (
    <Reveal group className={cn(styles.head, styles[tone], align === "split" && styles.split, className)}>
      <RevealItem as="h2" id={id} className={styles.title}>
        {title}
      </RevealItem>
      {sub ? (
        <RevealItem as="p" className={styles.sub}>
          {sub}
        </RevealItem>
      ) : null}
    </Reveal>
  );
}
