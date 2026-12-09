"use client";

import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Tag from "@/components/ui/Tag";
import Callout from "@/components/ui/Callout";
import BeforeAfter from "@/components/ui/BeforeAfter";
import { Container, Section } from "@/components/ui/Container";
import Footer from "@/components/Footer/Footer";
import styles from "./page.module.css";

const COLORS = [
  "--color-bg",
  "--color-surface",
  "--color-border",
  "--color-text",
  "--color-text-secondary",
  "--color-accent",
  "--color-accent-hover",
  "--color-on-accent",
];

/** Text/background pairs the site actually uses; each must reach 4.5:1 (WCAG AA body text) */
const PAIRS: [fg: string, bg: string][] = [
  ["--color-text", "--color-bg"],
  ["--color-text", "--color-surface"],
  ["--color-text-secondary", "--color-bg"],
  ["--color-text-secondary", "--color-surface"],
  ["--color-accent", "--color-bg"],
  ["--color-accent", "--color-surface"],
  ["--color-on-accent", "--color-accent"],
  ["--color-on-accent", "--color-accent-hover"],
  ["--color-bg", "--color-text"],
];

const TYPE = [
  { token: "h1", label: "H1 · 48/1.2 · Semibold", sample: "Designing for clarity" },
  { token: "h2", label: "H2 · 32/1.25 · Semibold", sample: "Problem & context" },
  { token: "h3", label: "H3 · 24/1.3 · Semibold", sample: "Live result feedback" },
  { token: "body-lg", label: "Body large · 18/1.6 · Regular", sample: "Case study reading text. Users built complex boolean queries by hand and lost track of what they were searching for." },
  { token: "body", label: "Body · 16/1.6 · Regular", sample: "Interface text, cards and secondary paragraphs." },
  { token: "caption", label: "Caption · 14/1.5 · Regular", sample: "Captions, tags and meta information." },
];

function hexToRgb(value: string): [number, number, number] | null {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = value;
  const hex = ctx.fillStyle; // normalised to #rrggbb
  if (!hex.startsWith("#")) return null;
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
}

function luminance([r, g, b]: [number, number, number]) {
  const c = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

function useTokens() {
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    // Read after the first paint so the stylesheet's values are resolved
    const id = requestAnimationFrame(() => {
      const cs = getComputedStyle(document.documentElement);
      setValues(Object.fromEntries(COLORS.map((name) => [name, cs.getPropertyValue(name).trim()])));
    });
    return () => cancelAnimationFrame(id);
  }, []);
  return values;
}

function ratio(a?: string, b?: string) {
  if (!a || !b) return null;
  const ra = hexToRgb(a);
  const rb = hexToRgb(b);
  if (!ra || !rb) return null;
  const [l1, l2] = [luminance(ra), luminance(rb)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

export default function StyleguideContent() {
  const tokens = useTokens();

  return (
    <>
      <main id="main-content">
        <Section>
          <Container>
            <p className={styles.eyebrow}>Internal · not linked from the site</p>
            <h1>Styleguide</h1>
            <p className={styles.lead}>
              Every page is built from these tokens and components. Change a value in{" "}
              <code>app/globals.css</code> or the font in <code>app/layout.tsx</code> and this page shows the result.
            </p>
          </Container>
        </Section>

        <Section tinted labelledBy="colour-heading">
          <Container>
            <h2 id="colour-heading" className={styles.h2}>Colour</h2>
            <ul className={styles.swatches}>
              {COLORS.map((name) => (
                <li key={name} className={styles.swatch}>
                  <span className={styles.chip} style={{ background: `var(${name})` }} />
                  <code>{name}</code>
                  <span className={styles.meta}>{tokens[name]}</span>
                </li>
              ))}
            </ul>

            <h3 className={styles.h3}>Contrast checks (AA needs 4.5:1)</h3>
            <ul className={styles.pairs}>
              {PAIRS.map(([fg, bg]) => {
                const r = ratio(tokens[fg], tokens[bg]);
                const pass = r !== null && r >= 4.5;
                return (
                  <li key={fg + bg} className={styles.pair} style={{ color: `var(${fg})`, background: `var(${bg})` }}>
                    <span>
                      {fg.replace("--color-", "")} on {bg.replace("--color-", "")}
                    </span>
                    <strong className={pass ? styles.pass : styles.fail}>
                      {r ? `${r.toFixed(2)}:1 ${pass ? "Pass" : "Fail"}` : "…"}
                    </strong>
                  </li>
                );
              })}
            </ul>
          </Container>
        </Section>

        <Section labelledBy="type-heading">
          <Container>
            <h2 id="type-heading" className={styles.h2}>Typography</h2>
            <p className={styles.meta}>One family, two weights (400 Regular, 600 Semibold).</p>
            <div className={styles.typeList}>
              {TYPE.map((t) => (
                <div key={t.token} className={styles.typeRow}>
                  <span className={styles.meta}>{t.label}</span>
                  <p className={styles[`t-${t.token}`]}>{t.sample}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <Section tinted labelledBy="components-heading">
          <Container>
            <h2 id="components-heading" className={styles.h2}>Components</h2>

            <h3 className={styles.h3}>Buttons</h3>
            <div className={styles.row}>
              <Button href="/work/ai-search">See my work</Button>
              <Button href="/about" variant="secondary">About me</Button>
            </div>

            <h3 className={styles.h3}>Tags</h3>
            <div className={styles.row}>
              <Tag>SaaS</Tag>
              <Tag>Web</Tag>
              <Tag>AI</Tag>
            </div>

            <h3 className={styles.h3}>Text link</h3>
            <p className={styles["t-body-lg"]}>
              Read the <a className="text-link" href="/work/ai-search">search case study</a> for the full story.
            </p>

            <h3 className={styles.h3}>Callout</h3>
            <Callout title="Guided builder over a single query field">
              <p>
                Power users wanted speed, new users needed guardrails. A structured builder served both, and natural
                language input became the shortcut instead of the only path.
              </p>
            </Callout>

            <h3 className={styles.h3}>Before / After</h3>
            <BeforeAfter
              before={<div className={styles.placeholder}>Screenshot</div>}
              after={<div className={styles.placeholder}>Screenshot</div>}
            />
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
