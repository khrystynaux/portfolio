export interface CaseStudy {
  id: string;
  title: string;
  /** One line on the Work page: what the project achieved */
  teaser: string;
  /** Domain · platform tags, shown on the Work page and the case study header */
  tags: string[];
  year: string;
  slug: string;
  /** Carton colour on the vending machine */
  bgColor: string;
  /** Card cover: a UI screenshot from the case study (or its illustration) */
  thumbnail: string;
  /** "contain" for illustrations so they aren't cropped */
  thumbnailFit?: "cover" | "contain";
}

/** Most relevant and recent first */
export const caseStudies: CaseStudy[] = [
  {
    id: "ai-workflow",
    title: "Creating More UX Space with AI",
    teaser: "Turned scattered AI experiments into a five-phase design workflow I now use on every project.",
    tags: ["AI", "Process design"],
    year: "2025 – 2026",
    slug: "/work/ai-workflow",
    bgColor: "#0e4749",
    thumbnail: "/images/ai-workflow-cover.png",
    thumbnailFit: "contain",
  },
  {
    id: "ai-search",
    title: "Complex Search Made Easy",
    teaser: "Redesigned an enterprise query builder so anyone can search complex data — manually or in plain language with AI.",
    tags: ["Enterprise SaaS", "AI", "Web"],
    year: "2024",
    slug: "/work/ai-search",
    bgColor: "#f8fcf7",
    thumbnail: "/images/ai-search/visibility.png",
  },
  {
    id: "safeeats",
    title: "SafeEats",
    teaser: "Designed a responsive food recall platform from user research and iterative testing.",
    tags: ["Consumer", "Responsive web", "User research"],
    year: "2024",
    slug: "/work/safeeats",
    bgColor: "#2c2c2c",
    thumbnail: "/images/safeeats/desktop-mockup.png",
  },
];
