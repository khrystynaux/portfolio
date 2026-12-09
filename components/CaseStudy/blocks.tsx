import type { ReactNode } from "react";
import MediaFrame from "@/components/ui/MediaFrame";
import styles from "./CaseStudy.module.css";

/* Building blocks for case study pages. Every page uses the same pieces so they read alike. */

/** One major section. `id` and `label` must match an entry in the layout's `toc`. */
export function CsSection({ id, label, title, children }: { id: string; label: string; title?: string; children: ReactNode }) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-heading`}>
      {/* The small label is skipped when it would just repeat the heading */}
      {label !== title && (
        <p className={styles.eyebrow} aria-hidden={title ? true : undefined}>
          {label}
        </p>
      )}
      {title ? (
        <h2 id={`${id}-heading`} className={styles.h2}>
          {title}
        </h2>
      ) : (
        <h2 id={`${id}-heading`} className={styles.srOnly}>
          {label}
        </h2>
      )}
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}

/** Reading text, capped at a comfortable line length */
export function Prose({ children }: { children: ReactNode }) {
  return <div className={`${styles.prose} prose`}>{children}</div>;
}

/** Sub-heading inside a section */
export function H3({ children }: { children: ReactNode }) {
  return <h3 className={styles.h3}>{children}</h3>;
}

interface Media {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

/** One strong visual. `size`: full content width, text width, or narrow (tall phone screens). */
export function Figure({ size = "full", ...media }: Media & { size?: "full" | "text" | "narrow" }) {
  return (
    <div className={styles[`fig-${size}`]}>
      <MediaFrame {...media} />
    </div>
  );
}

/** Several visuals side by side (stacked on mobile) */
export function Gallery({ items, columns = 2 }: { items: Media[]; columns?: 2 | 3 }) {
  return (
    <div className={`${styles.gallery} ${columns === 3 ? styles.gallery3 : ""}`}>
      {items.map((m) => (
        <MediaFrame key={m.src} {...m} />
      ))}
    </div>
  );
}

/** Key numbers with their source */
export function Stats({ items }: { items: { value: string; label: string; source?: string }[] }) {
  return (
    <ul className={styles.stats}>
      {items.map((s) => (
        <li key={s.value + s.label} className={styles.stat}>
          <span className={styles.statValue}>{s.value}</span>
          <span className={styles.statLabel}>{s.label}</span>
          {s.source && <span className={styles.statSource}>Source: {s.source}</span>}
        </li>
      ))}
    </ul>
  );
}

/** Small cards: goals, findings, pain points, next steps */
export function Cards({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <ul className={`${styles.cards} ${items.length % 3 === 0 ? styles.cards3 : styles.cards2}`}>
      {items.map((c) => (
        <li key={c.title} className={styles.card}>
          <h3 className={styles.cardTitle}>{c.title}</h3>
          <div className={styles.cardBody}>{c.body}</div>
        </li>
      ))}
    </ul>
  );
}

/**
 * Numbered walkthrough. `stack` (default): short text, then its visual underneath — best for
 * wide screenshots. `split`: text beside the visual on desktop — best for tall or medium ones.
 */
export function Steps({
  items,
  layout = "stack",
}: {
  items: { title: string; body: ReactNode; media?: Media; mediaSize?: "full" | "text" | "narrow" }[];
  layout?: "stack" | "split";
}) {
  return (
    <ol className={`${styles.steps} ${layout === "split" ? styles.stepsSplit : ""}`}>
      {items.map((s) => (
        <li key={s.title} className={styles.step}>
          <div className={styles.stepText}>
            <h3 className={`${styles.h3} ${styles.stepTitle}`}>{s.title}</h3>
            <div className={styles.prose}>{s.body}</div>
          </div>
          {s.media && <Figure size={s.mediaSize ?? "full"} {...s.media} />}
        </li>
      ))}
    </ol>
  );
}

/** Problem statement or key quote */
export function Statement({ children, cite }: { children: ReactNode; cite?: string }) {
  return (
    <figure className={styles.statement}>
      <blockquote>{children}</blockquote>
      {cite && <figcaption>{cite}</figcaption>}
    </figure>
  );
}

/** Key outcomes list */
export function Outcomes({ items }: { items: ReactNode[] }) {
  return (
    <ul className={styles.outcomes}>
      {items.map((o, i) => (
        <li key={i} className={styles.outcome}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          <span>{o}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Marks content still to be written. Deliberately loud so nothing ships with it —
 * search the code for <Placeholder to find every gap.
 */
export function Placeholder({ children }: { children: ReactNode }) {
  return <span className={styles.placeholder}>To add: {children}</span>;
}
