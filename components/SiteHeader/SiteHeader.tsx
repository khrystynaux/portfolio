"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CHOOSER_HREF } from "@/lib/routes";
import { site } from "@/lib/site";
import styles from "./SiteHeader.module.css";

/** Top bar on every content page: a way home + the main navigation */
export default function SiteHeader() {
  const pathname = usePathname() ?? "";
  const current = (prefix: string) => (pathname.startsWith(prefix) ? "page" : undefined);

  return (
    <header className={styles.bar}>
      <div className={styles.inner}>
        <div className={styles.left}>
          {/* Same as the machine's Go Back: return to the experience chooser */}
          <Link href={CHOOSER_HREF} className={styles.back} aria-label="Go back to choose an experience">
            <span aria-hidden="true">←</span>
            <span className={styles.backLabel}>Go Back</span>
          </Link>
        </div>
        <nav aria-label="Main" className={styles.nav}>
          <ul className={styles.links}>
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
            <li>
              <Link href="/contact" className={styles.link} aria-current={current("/contact")}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
