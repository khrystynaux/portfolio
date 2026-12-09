"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CHOOSER_HREF, EXPERIENCE_COOKIE, MACHINE_HREF, QUICK_HREF } from "@/lib/routes";
import { site } from "@/lib/site";
import styles from "./SiteHeader.module.css";

/** Top bar on every content page: a way home + the main navigation */
export default function SiteHeader() {
  const pathname = usePathname() ?? "";
  const current = (prefix: string) => (pathname.startsWith(prefix) ? "page" : undefined);
  const onHome = pathname === QUICK_HREF;

  // Inner pages go back to the homepage of the version the visitor is using; the homepage
  // itself goes back one more step, to the experience chooser
  const [cameFromMachine, setCameFromMachine] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      setCameFromMachine(document.cookie.split("; ").includes(`${EXPERIENCE_COOKIE}=interactive`)),
    );
    return () => cancelAnimationFrame(id);
  }, []);
  const backHref = onHome ? CHOOSER_HREF : cameFromMachine ? MACHINE_HREF : QUICK_HREF;
  const backLabel = onHome ? "Go back to choose an experience" : cameFromMachine ? "Go back to the interactive homepage" : "Go back to the homepage";

  return (
    <header className={styles.bar}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <Link
            href={backHref}
            prefetch={backHref !== MACHINE_HREF}
            className={`${styles.back} ${onHome ? styles.backToChooser : ""}`}
            aria-label={backLabel}
          >
            <span aria-hidden="true">←</span>
            <span className={styles.backLabel}>Go Back</span>
          </Link>
        </div>
        <nav aria-label="Main" className={styles.nav}>
          <ul className={styles.links}>
            <li>
              <Link href={QUICK_HREF} className={styles.link} aria-current={onHome ? "page" : undefined}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className={styles.link} aria-current={current("/about")}>
                About
              </Link>
            </li>
            <li>
              <a href={site.resume.href} download={site.resume.filename} className={styles.link}>
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
