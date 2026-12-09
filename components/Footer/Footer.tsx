import { site } from "@/lib/site";
import styles from "./Footer.module.css";

/** Contact links on every content page */
export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.inner}>
        <div className={styles.contact}>
          <h2 className={styles.heading}>Let&apos;s talk</h2>
          <ul className={styles.links}>
            <li>
              <a className={styles.link} href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a className={styles.link} href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn<span className={styles.srOnly}> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a className={styles.link} href={site.resume.href} download={site.resume.filename}>
                Resume (PDF)
              </a>
            </li>
          </ul>
        </div>
        <div className={styles.bottom}>
          <p className={styles.credit}>Portfolio website has been crafted by {site.name} with Claude Code and Figma</p>
        </div>
      </div>
    </footer>
  );
}
