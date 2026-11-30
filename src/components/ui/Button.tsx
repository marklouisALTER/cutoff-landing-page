import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "light" | "ghost-light";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  size?: "md" | "lg";
  icon?: IconName;
  /** Opens in a new tab with safe rel attributes (for Facebook). */
  external?: boolean;
  children: ReactNode;
}

/** Every call to action is a link: in-page anchors or the Facebook page. One shape, four tones. */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  icon,
  external = false,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={cn(styles.btn, styles[variant], size === "lg" && styles.lg, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {icon ? <Icon name={icon} size={size === "lg" ? 22 : 20} className={styles.icon} /> : null}
      <span>{children}</span>
      {external ? <span className="visually-hidden"> (opens Facebook in a new tab)</span> : null}
    </a>
  );
}
