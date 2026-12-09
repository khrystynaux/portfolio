import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader/SiteHeader";
import PageHeader from "@/components/PageHeader/PageHeader";
import Footer from "@/components/Footer/Footer";
import { Container, Section } from "@/components/ui/Container";
import { site } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact — Khrystyna Arnoldy",
  description: "Get in touch with Khrystyna Arnoldy by email or LinkedIn.",
};

const links = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "LinkedIn", value: "linkedin.com/in/khrystyna-arnoldy-ux", href: site.linkedin, external: true },
  { label: "Resume", value: "Download PDF", href: site.resume.href, download: site.resume.filename },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHeader
          title="Contact"
          intro="The best way to reach me is by email. You can also find me on LinkedIn."
        />
        <Section>
          <Container>
            <ul className={styles.list}>
              {links.map((l) => (
                <li key={l.label} className={styles.item}>
                  <span className={styles.label}>{l.label}</span>
                  <a
                    href={l.href}
                    className={styles.value}
                    {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...(l.download ? { download: l.download } : {})}
                  >
                    {l.value}
                    {l.external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
