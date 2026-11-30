"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { VIEWPORT, fadeUp, fadeUpAfter, stagger } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds between children when `group` is set. */
  gap?: number;
  delay?: number;
  /** Reveal direct `RevealItem` children one after another instead of the block at once. */
  group?: boolean;
  as?: "div" | "ul" | "ol";
}

/** Fades content up once as it scrolls into view. */
export function Reveal({ children, className, gap = 0.08, delay = 0, group = false, as = "div" }: RevealProps) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={group ? stagger(gap, delay) : delay ? fadeUpAfter(delay) : fadeUp}
    >
      {children}
    </Tag>
  );
}

interface RevealItemProps {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "div" | "li" | "p" | "h2" | "h3" | "span";
}

export function RevealItem({ children, className, id, as = "div" }: RevealItemProps) {
  const Tag = m[as];
  return (
    <Tag id={id} className={className} variants={fadeUp}>
      {children}
    </Tag>
  );
}
