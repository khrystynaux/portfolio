"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MACHINE_HREF, QUICK_HREF } from "@/lib/routes";
import { site } from "@/lib/site";
import styles from "./Chooser.module.css";

/** First-visit screen: who I am, then a choice between the quick view and the 3D machine */
export default function Chooser() {
  // Phones, small screens and reduced-motion users are steered (not forced) to the quick view
  const [suggestQuick, setSuggestQuick] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      setSuggestQuick(window.matchMedia("(max-width: 768px), (prefers-reduced-motion: reduce), (pointer: coarse)").matches),
    );
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.intro}>
          <h1 className={styles.name}>{site.name}</h1>
          <p className={styles.role}>Senior product designer for complex SaaS.</p>
          <p className={styles.question} id="choose-label">
            How would you like to explore my work?
          </p>
        </header>

        <ul className={styles.options} aria-labelledby="choose-label">
          <li>
            <Link href={QUICK_HREF} className={styles.option}>
              <div className={styles.media}>
                <Image src="/images/chooser-quick.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 520px" className={styles.img} priority />
              </div>
              <div className={styles.body}>
                <div className={styles.titleRow}>
                  <h2 className={styles.title}>Quick view</h2>
                  {suggestQuick && <span className={styles.badge}>Recommended on this device</span>}
                </div>
                <p className={styles.desc}>Case studies, about and references.</p>
                <span className={styles.cta}>
                  Start <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </li>
          <li>
            <Link href={MACHINE_HREF} prefetch={false} className={styles.option}>
              <div className={styles.media}>
                <Image src="/images/chooser-machine.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 520px" className={styles.img} priority />
              </div>
              <div className={styles.body}>
                <h2 className={styles.title}>Interactive</h2>
                <p className={styles.desc}>Go through my portfolio by interacting with a vending machine.</p>
                <span className={styles.cta}>
                  Start <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </li>
        </ul>

        <p className={styles.note}>You can switch anytime.</p>
      </div>
    </main>
  );
}
