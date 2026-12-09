import ProjectCard, { ProjectGrid } from "@/components/ui/ProjectCard";
import type { CaseStudy } from "@/lib/caseStudies";

/** Case studies as project cards — same layout as Side projects */
export default function WorkList({ studies }: { studies: CaseStudy[] }) {
  return (
    <ProjectGrid columns={3}>
      {studies.map((s, i) => (
        <li key={s.id}>
          <ProjectCard
            href={s.slug}
            image={s.thumbnail}
            imageFit={s.thumbnailFit}
            eyebrow={s.tags.join(" · ")}
            title={s.title}
            teaser={s.teaser}
            cta="Open case study"
            priority={i === 0}
          />
        </li>
      ))}
    </ProjectGrid>
  );
}
