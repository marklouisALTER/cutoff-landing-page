import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import Hero from "@/components/sections/Hero/Hero";
import { LazySections } from "@/components/sections/LazySections";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        {/* Above the fold: in the first bundle. */}
        <Hero />
        {/* Below the fold: one chunk per section. */}
        <LazySections />
      </main>
      <SiteFooter />
    </>
  );
}
