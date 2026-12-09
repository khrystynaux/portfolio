import type { ReactNode } from "react";
import styles from "./ui.module.css";

/** Side-by-side (stacked on mobile) comparison. Pass a MediaFrame or text into each slot. */
export default function BeforeAfter({ before, after, beforeLabel = "Before", afterLabel = "After" }: {
  before: ReactNode;
  after: ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  return (
    <div className={styles.beforeAfter}>
      <div>
        <p className={styles.baLabel}>{beforeLabel}</p>
        {before}
      </div>
      <div>
        <p className={`${styles.baLabel} ${styles.baAfter}`}>{afterLabel}</p>
        {after}
      </div>
    </div>
  );
}
