import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.main}>
      <Logo />
      <h1 className={styles.title}>This page isn’t in the ledger.</h1>
      <Link href="/" className={styles.link}>
        Back to Cutoff
      </Link>
    </main>
  );
}
