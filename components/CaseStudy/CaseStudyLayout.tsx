"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader/SiteHeader";
import Footer from "@/components/Footer/Footer";
import Tag from "@/components/ui/Tag";
import { caseStudies } from "@/lib/caseStudies";
import styles from "./CaseStudy.module.css";

export interface Fact {
  label: string;
  value: ReactNode;
}

export interface TocItem {
  id: string;
  label: string;
}

interface CaseStudyLayoutProps {
  /** Id in lib/caseStudies — used to find the next case study */
  id: string;
  title: string;
  /** One or two sentences under the title */
  summary: string;
  /** Project header facts: role, timeframe, team, platform… (3–4 max) */
  facts: Fact[];
  /** One entry per <CsSection>, in page order — drives the sticky table of contents */
  toc: TocItem[];
  children: ReactNode;
}

/** Highlights the section currently being read */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join(",");
  useEffect(() => {
    const els = key.split(",").map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    let frame = 0;
    // The current section is the last one whose top has passed 30% of the viewport height
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current = els[0]?.id;
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id;
      if (current) setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [key]);
  return active;
}

export default function CaseStudyLayout({ id, title, summary, facts, toc, children }: CaseStudyLayoutProps) {
  const ids = toc.map((t) => t.id);
  const active = useActiveSection(ids);
  const index = caseStudies.findIndex((c) => c.id === id);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const tags = caseStudies[index]?.tags ?? [];

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <header className={styles.header}>
          <div className={styles.container}>
            <ul className={styles.tags} aria-label="Project type">
              {tags.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.summary}>{summary}</p>
            <dl className={styles.facts}>
              {facts.map((f) => (
                <div key={f.label} className={styles.fact}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className={`${styles.container} ${styles.body}`}>
          <nav className={styles.toc} aria-label="On this page">
            <p className={styles.tocTitle}>On this page</p>
            <ol>
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className={styles.tocLink} aria-current={active === t.id ? "location" : undefined}>
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className={styles.content}>{children}</div>
        </div>

        <nav className={styles.nextNav} aria-label="More case studies">
          <div className={`${styles.container} ${styles.nextInner}`}>
            <Link href="/home#work" className={styles.backLink}>
              ← All work
            </Link>
            {next && next.id !== id && (
              <Link href={next.slug} className={styles.nextLink}>
                <span className={styles.nextLabel}>Next case study</span>
                <span className={styles.nextTitle}>{next.title} →</span>
              </Link>
            )}
          </div>
        </nav>
      </main>
      <Footer />
    </>
  );
}
