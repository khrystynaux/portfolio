import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import styles from "./ui.module.css";

type Variant = "primary" | "secondary";

interface Common {
  variant?: Variant;
  /** Set false for heavy routes (the 3D machine) so they only load when clicked */
  prefetch?: boolean;
  children: ReactNode;
  className?: string;
}

/** Link styled as a button. Internal hrefs use next/link; anything else is a plain <a>. */
export default function Button({
  href,
  variant = "primary",
  prefetch,
  className = "",
  children,
  ...rest
}: Common & Omit<ComponentProps<"a">, "className" | "children"> & { href: string }) {
  const cls = `${styles.button} ${styles[variant]} ${className}`.trim();
  const internal = href.startsWith("/") && !href.endsWith(".pdf");
  return internal ? (
    <Link href={href} className={cls} prefetch={prefetch} {...rest}>
      {children}
    </Link>
  ) : (
    <a href={href} className={cls} {...rest}>
      {children}
    </a>
  );
}
