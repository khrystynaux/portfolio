import Image from "next/image";
import Link from "next/link";
import styles from "./ProjectCard.module.css";

export interface ProjectCardProps {
  href: string;
  /** Opens in a new tab (live side projects) */
  external?: boolean;
  image?: string;
  /** "contain" shows the whole image (illustrations); default crops to fill (UI screenshots) */
  imageFit?: "cover" | "contain";
  /** Small line above the title: category or Domain · Platform */
  eyebrow: string;
  title: string;
  teaser: string;
  cta: string;
  priority?: boolean;
}

/** One card style for every project on the site: Work and Side projects */
export default function ProjectCard({ href, external, image, imageFit = "cover", eyebrow, title, teaser, cta, priority }: ProjectCardProps) {
  const content = (
    <>
      {image && (
        <div className={`${styles.media} ${imageFit === "contain" ? styles.contain : ""}`}>
          <Image src={image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 400px" className={styles.img} priority={priority} />
        </div>
      )}
      <div className={styles.body}>
        <p className={styles.category}>{eyebrow}</p>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.teaser}>{teaser}</p>
        <span className={styles.cta}>
          {cta} <span aria-hidden="true">{external ? "↗" : "→"}</span>
          {external && <span className="sr-only"> (opens in a new tab)</span>}
        </span>
      </div>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles.card}>
      {content}
    </a>
  ) : (
    <Link href={href} className={styles.card}>
      {content}
    </Link>
  );
}

export function ProjectGrid({ children, columns = 2 }: { children: React.ReactNode; columns?: 2 | 3 }) {
  return <ul className={`${styles.grid} ${columns === 3 ? styles.grid3 : ""}`}>{children}</ul>;
}
