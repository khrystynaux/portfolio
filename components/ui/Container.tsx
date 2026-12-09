import type { ReactNode } from "react";
import styles from "./ui.module.css";

/** Page-width wrapper (max 1200px with side gutters). `narrow` = the 640px reading column. */
export function Container({ children, narrow = false, className = "" }: { children: ReactNode; narrow?: boolean; className?: string }) {
  return <div className={`${styles.container} ${narrow ? styles.narrow : ""} ${className}`.trim()}>{children}</div>;
}

/** Vertical rhythm for a page section (64–96px padding). `tinted` uses the surface colour. */
export function Section({
  children,
  tinted = false,
  id,
  labelledBy,
  className = "",
}: {
  children: ReactNode;
  tinted?: boolean;
  id?: string;
  labelledBy?: string;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${styles.section} ${tinted ? styles.tinted : ""} ${className}`.trim()}>
      {children}
    </section>
  );
}
