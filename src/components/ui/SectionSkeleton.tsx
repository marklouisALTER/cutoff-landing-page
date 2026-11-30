import { cn } from "@/lib/cn";
import styles from "./SectionSkeleton.module.css";

interface SectionSkeletonProps {
  /** Screens tall, so the placeholder holds the section's space and nothing jumps when it loads. */
  screens?: number;
  tone?: "ground" | "dark";
  /** Show a phone-shaped block (the tour). */
  phone?: boolean;
}

/** Placeholder shown while a section's code chunk loads. Shapes echo the real layout. */
export function SectionSkeleton({ screens = 1, tone = "ground", phone = false }: SectionSkeletonProps) {
  return (
    <div
      className={cn(styles.skeleton, tone === "dark" && styles.dark)}
      style={{ minHeight: `${screens * 100}svh` }}
      aria-busy="true"
      aria-label="Loading section"
      role="status"
    >
      <div className={cn("wrap", styles.inner)}>
        <div className={styles.copy}>
          <span className={cn(styles.bar, styles.h)} />
          <span className={cn(styles.bar, styles.h2)} />
          <span className={styles.bar} />
          <span className={cn(styles.bar, styles.short)} />
        </div>
        {phone ? <span className={styles.phone} /> : <span className={styles.block} />}
      </div>
    </div>
  );
}
