import SiteHeader from "@/components/SiteHeader/SiteHeader";
import PageHeader from "@/components/PageHeader/PageHeader";
import Footer from "@/components/Footer/Footer";
import ProjectCard, { ProjectGrid } from "@/components/ui/ProjectCard";
import { Container, Section } from "@/components/ui/Container";
import { funProjects } from "@/lib/funProjects";

export default function FunContent() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHeader
          title="Side projects & experiments"
          intro="Apps I’ve designed and built with React. Each one opens live in a new tab."
        />
        <Section>
          <Container>
            <ProjectGrid>
              {funProjects.map((project) => (
                <li key={project.id}>
                  <ProjectCard
                    href={project.url}
                    external
                    image={project.thumbnail}
                    eyebrow={project.category}
                    title={project.cardTitle}
                    teaser={project.teaser}
                    cta="Try it live"
                  />
                </li>
              ))}
            </ProjectGrid>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
