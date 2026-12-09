import type { ReactNode } from "react";
import styles from "./ui.module.css";

/** Highlights a decision or tradeoff inside a case study. */
export default function Callout({ label = "Decision", title, children }: { label?: string; title?: string; children: ReactNode }) {
  return (
    <aside className={styles.callout}>
      <p className={styles.calloutLabel}>{label}</p>
      {title && <p className={styles.calloutTitle}>{title}</p>}
      <div className={styles.calloutBody}>{children}</div>
    </aside>
  );
}
