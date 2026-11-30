import { cn } from "@/lib/cn";
import styles from "./Logo.module.css";

interface LogoProps {
  tone?: "ink" | "light";
  className?: string;
}

/** The app icon (two ledger bars) beside the name, as in the app's splash screen. */
export function Logo({ tone = "ink", className }: LogoProps) {
  return (
    <span className={cn(styles.logo, styles[tone], className)}>
      <svg className={styles.mark} viewBox="0 0 60 60" aria-hidden="true" focusable="false">
        <rect width="60" height="60" rx="14" className={styles.tile} />
        <rect x="13.8" y="19.2" width="32.4" height="8.4" rx="4.2" className={styles.barTop} />
        <rect x="13.8" y="32.4" width="18" height="8.4" rx="4.2" fill="#8FD3C3" />
      </svg>
      <span className={styles.name}>Cutoff</span>
    </span>
  );
}
