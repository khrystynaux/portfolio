import type { ReactNode } from "react";
import styles from "./PageHeader.module.css";

/** Top band of every standard page (Work, About, Contact, Side projects) */
export default function PageHeader({ title, intro, children }: { title: string; intro?: ReactNode; children?: ReactNode }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1 className={styles.title}>{title}</h1>
        {intro && <p className={styles.intro}>{intro}</p>}
        {children}
      </div>
    </header>
  );
}
