import styles from "./ui.module.css";

/** Small label for domain · platform, e.g. <Tag>SaaS</Tag> */
export default function Tag({ children }: { children: React.ReactNode }) {
  return <span className={styles.tag}>{children}</span>;
}
