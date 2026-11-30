import { Logo } from "@/components/ui/Logo";
import { NAV, SITE } from "@/content/site";
import styles from "./SiteFooter.module.css";

/** Static export: a computed year would freeze at build time anyway, so it is stated plainly. */
const YEAR = 2026;

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.top}`}>
        <div className={styles.brand}>
          <a href="#top" aria-label="Cutoff, back to top" className={styles.home}>
            <Logo />
          </a>
          <p className={styles.tag}>A salary cutoff tracker for the 15th and 30th. Android preview in development.</p>
        </div>
        <nav aria-label="Footer" className={styles.cols}>
          <div>
            <h3 className={styles.colHead}>Page</h3>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={styles.colHead}>Follow</h3>
            <ul>
              <li>
                <a href={SITE.facebook} target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <div className={`wrap ${styles.legal}`}>
        <p>© {YEAR} Cutoff</p>
        <p>Screens show the app’s demo data.</p>
      </div>
    </footer>
  );
}
