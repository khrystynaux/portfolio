import Image from "next/image";
import SiteHeader from "@/components/SiteHeader/SiteHeader";
import PageHeader from "@/components/PageHeader/PageHeader";
import Footer from "@/components/Footer/Footer";
import Button from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { tools, categories } from "@/lib/tools";
import { recommendations } from "@/lib/recommendations";
import { site } from "@/lib/site";
import styles from "./page.module.css";

const domains = ["Enterprise B2B SaaS", "Program management", "Onboarding", "Sourcing solutions", "Data-heavy tools", "E-commerce"];

// From the resume — keep in sync with public/resume.pdf
const highlights = [
  "Designed complex, business-critical features that scale across multiple products, removing the need for third-party tools.",
  "Pioneered AI-augmented design workflows and coached the team on AI tools.",
  "Lead an enterprise design system, with accessibility (WCAG) built in.",
  "Mentored a direct report and represented UX at an internal global tech conference in London.",
];

export default function AboutContent() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHeader title="Hi, I’m Khrystyna." intro="Senior product designer and a humble traveler from Ukraine." />

        <Section labelledBy="bio-heading">
          <Container className={styles.bio}>
            <div className={styles.photo}>
              <Image
                src="/images/about-photo.jpg"
                alt="Khrystyna looking out over a lake toward misty mountains"
                fill
                sizes="(max-width: 900px) 100vw, 560px"
                className={styles.photoImg}
                priority
              />
            </div>
            <div className={styles.bioText}>
              <h2 id="bio-heading" className="sr-only">
                About me
              </h2>
              <p>
                Senior product designer with five years of experience in complex, data-heavy SaaS. At TransPerfect I
                lead design across multiple enterprise platforms, from discovery to delivery, and pioneered our team’s
                AI-augmented design workflow.
              </p>
              <p>
                I studied translation in Kyiv, and I still do it every day: turning complex systems into language people
                understand. Outside of work you’ll find me escaping into the world of video gaming and building intricate
                book nooks.
              </p>
              <div className={styles.actions}>
                <Button href={site.resume.href} download={site.resume.filename}>
                  Download resume
                </Button>
                <Button href="/contact" variant="secondary">
                  Get in touch
                </Button>
              </div>
            </div>
          </Container>
        </Section>

        <Section tinted labelledBy="highlights-heading">
          <Container>
            <h2 id="highlights-heading" className={styles.h2}>
              Highlights
            </h2>
            <ul className={styles.highlights}>
              {highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </Container>
        </Section>

        <Section labelledBy="toolkit-heading">
          <Container>
            <h2 id="toolkit-heading" className={styles.h2}>
              Toolkit
            </h2>
            <div className={styles.toolGroups}>
              {categories.map((category) => {
                const list = tools.filter((t) => t.category === category);
                if (!list.length) return null;
                return (
                  <div key={category}>
                    <h3 className={styles.groupLabel}>{category}</h3>
                    <ul className={styles.pills}>
                      {list.map((tool) => (
                        <li key={tool.id} className={styles.pill}>
                          {tool.Icon && (
                            <span className={styles.icon} aria-hidden="true">
                              <tool.Icon size={18} />
                            </span>
                          )}
                          {tool.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
            <div className={styles.domains}>
              <h3 className={styles.groupLabel}>Domains</h3>
              <ul className={styles.pills}>
                {domains.map((d) => (
                  <li key={d} className={styles.pill}>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </Section>

        <Section tinted id="references" labelledBy="references-heading">
          <Container>
            <h2 id="references-heading" className={styles.h2}>
              References
            </h2>
            <div className={styles.quotes}>
              {recommendations.map((rec) => (
                <figure key={rec.id} className={styles.quote}>
                  <blockquote>“{rec.quote}”</blockquote>
                  <figcaption>
                    <span className={styles.name}>{rec.name}</span>
                    <span className={styles.role}>{rec.title}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
