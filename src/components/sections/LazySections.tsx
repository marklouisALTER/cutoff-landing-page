"use client";

import dynamic from "next/dynamic";
import { SectionSkeleton } from "@/components/ui/SectionSkeleton";

/*
 * Everything below the hero is split into its own chunk. `next/dynamic` only code-splits when it is
 * called from a Client Component (a Server Component's dynamic import is bundled with the page), so the
 * imports live here. Sections stay prerendered (ssr on) for search engines and no-JS visitors; the
 * skeletons hold each section's height while its chunk loads, so nothing jumps.
 */
const Tour = dynamic(() => import("./Tour/Tour"), {
  loading: () => <SectionSkeleton screens={5} phone />,
});
const Features = dynamic(() => import("./Features/Features"), {
  loading: () => <SectionSkeleton screens={1.4} />,
});
const Steps = dynamic(() => import("./Steps/Steps"), {
  loading: () => <SectionSkeleton screens={0.8} />,
});
const Privacy = dynamic(() => import("./Privacy/Privacy"), {
  loading: () => <SectionSkeleton tone="dark" />,
});
const Faq = dynamic(() => import("./Faq/Faq"), {
  loading: () => <SectionSkeleton screens={0.9} />,
});
const Closing = dynamic(() => import("./Closing/Closing"), {
  loading: () => <SectionSkeleton screens={0.8} />,
});

export function LazySections() {
  return (
    <>
      <Tour />
      <Features />
      <Steps />
      <Privacy />
      <Faq />
      <Closing />
    </>
  );
}
