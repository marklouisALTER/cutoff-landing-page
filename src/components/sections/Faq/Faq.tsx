import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { FAQ } from "@/content/site";
import styles from "./Faq.module.css";

/** Answers stay open: five short questions read faster than five accordions. */
export default function Faq() {
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <div className={`wrap ${styles.grid}`}>
        <Reveal>
          <h2 id="faq-title" className={styles.title}>
            {FAQ.heading}
          </h2>
        </Reveal>
        <Reveal as="div" group gap={0.06} className={styles.list}>
          <dl className={styles.dl}>
            {FAQ.items.map((item) => (
              <RevealItem key={item.q} className={styles.item}>
                <dt className={styles.q}>{item.q}</dt>
                <dd className={styles.a}>{item.a}</dd>
              </RevealItem>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
