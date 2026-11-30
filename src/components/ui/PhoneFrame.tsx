import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import styles from "./PhoneFrame.module.css";

interface PhoneFrameProps {
  /** Screen content: usually one or more stacked <img> screens. */
  children: ReactNode;
  className?: string;
  /** Accessible description of what the phone shows. */
  label?: string;
}

/**
 * A device frame drawn in CSS (no bitmap bezel), sized by its width: the screen keeps the app's
 * 390x844 ratio. Matches the Figma "Phone" component (radius 64 at 380 wide, 10px bezel).
 */
export function PhoneFrame({ children, className, label }: PhoneFrameProps) {
  return (
    <div className={cn(styles.phone, className)} role={label ? "img" : undefined} aria-label={label}>
      <div className={styles.screen}>{children}</div>
      <span className={styles.island} aria-hidden="true" />
      <span className={styles.sheen} aria-hidden="true" />
    </div>
  );
}
