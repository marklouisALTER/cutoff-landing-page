import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { FEATURES } from "@/content/site";
import { VISUALS } from "./visuals";
import styles from "./Features.module.css";

/** Bento of five: each card carries a small live piece of the app's UI, filled with its demo data. */
export default function Features() {
  return (
    <section id="features" className={styles.section} aria-labelledby="features-title">
      <div className="wrap">
        <SectionHead id="features-title" title={FEATURES.heading} sub={FEATURES.sub} align="split" />
        <Reveal as="ul" group gap={0.07} className={styles.bento}>
          {FEATURES.items.map((f) => {
            const Visual = VISUALS[f.id];
            return (
              <RevealItem as="li" key={f.id} className={cn(styles.card, styles[`card_${f.id}`])}>
                <div className={styles.visual}>
                  <Visual />
                </div>
                <div className={styles.text}>
                  <h3 className={styles.cardTitle}>{f.title}</h3>
                  <p className={styles.cardBody}>{f.body}</p>
                </div>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
