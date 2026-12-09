import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader/SiteHeader";
import Footer from "@/components/Footer/Footer";
import WorkList from "@/components/WorkList/WorkList";
import RememberExperience from "@/components/Experience/RememberExperience";
import Button from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { caseStudies } from "@/lib/caseStudies";
import { recommendations } from "@/lib/recommendations";
import { MACHINE_HREF } from "@/lib/routes";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Khrystyna Arnoldy — Senior Product Designer",
  description:
    "Senior product designer for complex, data-heavy SaaS. Case studies on enterprise search, AI-augmented design workflows and consumer research.",
};

const pillars = [
  {
    title: "Complex SaaS features",
    body: "Business-critical features that scale across products, like advanced search and configurable forms.",
  },
  {
    title: "Design systems",
    body: "Leading an enterprise design system with accessibility built in, so teams ship consistent UI faster.",
  },
  {
    title: "AI workflows",
    body: "A repeatable AI-augmented process that frees up time for research and UX thinking.",
  },
  {
    title: "Prototyping in code",
    body: "I build working prototypes and apps in React, including this portfolio and my side projects.",
    link: { href: "/fun", label: "See side projects" },
  },
];

const quote = recommendations[0];

/** The quick-view homepage: who I am, my work, and how to reach me */
export default function QuickHome() {
  return (
    <>
      <RememberExperience value="quick" />
      <SiteHeader />
      <main id="main-content">
        <section className={styles.hero} aria-labelledby="hero-heading">
          <Container>
            <p className={styles.eyebrow}>Senior Product Designer</p>
            <h1 id="hero-heading" className={styles.headline}>
              Khrystyna Arnoldy
            </h1>
            <p className={styles.sub}>
              Product designer who starts with research, scales with systems and builds with AI.
            </p>
            <div className={styles.ctas}>
              <Button href="#work">See my work</Button>
              <Button href="/about" variant="secondary">
                About me
              </Button>
            </div>
          </Container>
        </section>

        <Section id="work" labelledBy="work-heading" className={styles.anchor}>
          <Container>
            <h2 id="work-heading" className={styles.h2}>
              Selected work
            </h2>
            <WorkList studies={caseStudies} />
          </Container>
        </Section>

        <Section tinted labelledBy="do-heading">
          <Container>
            <h2 id="do-heading" className={styles.h2}>
              What I do
            </h2>
            <ul className={styles.pillars}>
              {pillars.map((p) => (
                <li key={p.title}>
                  <h3 className={styles.pillarTitle}>{p.title}</h3>
                  <p className={styles.pillarBody}>{p.body}</p>
                  {"link" in p && p.link && (
                    <Link href={p.link.href} className={`text-link ${styles.pillarLink}`}>
                      {p.link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </Container>
        </Section>

        <Section labelledBy="ref-heading">
          <Container>
            <div className={styles.refs}>
              <h2 id="ref-heading" className={styles.h2}>
                References
              </h2>
              <figure className={styles.quote}>
                <blockquote>“{quote.quote}”</blockquote>
                <figcaption>
                  <span className={styles.quoteName}>{quote.name}</span> · {quote.title}
                </figcaption>
              </figure>
              <Link href="/about#references" className="text-link">
                Read all references
              </Link>
            </div>
          </Container>
        </Section>

        <Section tinted labelledBy="play-heading">
          <Container className={styles.playBand}>
            <div>
              <h2 id="play-heading" className={styles.h2}>
                Prefer something playful?
              </h2>
              <p className={styles.aboutText}>Explore the same portfolio as an interactive experience.</p>
            </div>
            <Button href={MACHINE_HREF} variant="secondary" prefetch={false}>
              Try the interactive version
            </Button>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
