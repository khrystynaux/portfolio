import CaseStudyLayout from "@/components/CaseStudy/CaseStudyLayout";
import { Cards, CsSection, Figure, Gallery, H3, Outcomes, Prose, Statement, Stats, Steps } from "@/components/CaseStudy/blocks";
import Callout from "@/components/ui/Callout";

const img = (name: string, alt: string, width: number, height: number, caption?: string) => ({
  src: `/images/ai-search/${name}`,
  alt,
  width,
  height,
  caption,
});

const toc = [
  { id: "snapshot", label: "Snapshot" },
  { id: "problem", label: "Problem" },
  { id: "goals", label: "Goals" },
  { id: "solution", label: "Solution" },
  { id: "manual", label: "Manual search" },
  { id: "ai", label: "AI search" },
  { id: "outcomes", label: "Outcomes" },
  { id: "next", label: "Next steps" },
];

export default function AiSearchContent() {
  return (
    <CaseStudyLayout
      id="ai-search"
      title="Complex Search Made Easy"
      summary="A redesign of a classic query builder — enhanced with AI — to make complex data searches accessible to everyone."
      facts={[
        { label: "Role", value: "Product Designer" },
        { label: "Year", value: "2024" },
        { label: "Team", value: "PMs, developers, QA" },
        { label: "Platform", value: "Web application" },
      ]}
      toc={toc}
    >
      <CsSection id="snapshot" label="Snapshot" title="Complex search, simplified.">
        <Prose>
          <p>
            Enterprise query builders assume users understand boolean logic, operators and data relationships. This
            redesign keeps that power for experts while giving non-technical staff two easier paths: a guided builder,
            and plain-language search powered by AI.
          </p>
        </Prose>
      </CsSection>

      <CsSection id="problem" label="Problem" title="Consumer vs. enterprise search.">
        <Statement>
          “Non-technical users need a simplified way to perform complex searches, to ensure the most accurate results.”
        </Statement>
        <Prose>
          <p>Searching and filtering is second nature in consumer apps.</p>
        </Prose>
        <Gallery
          items={[
            img("ikea.png", "IKEA product filter panel", 874, 454, "IKEA"),
            img("carvana.png", "Carvana vehicle filter panel", 1024, 778, "Carvana"),
          ]}
        />
        <Prose>
          <p>
            But enterprise query builders require an understanding of boolean logic, operators and data relationships.
            For non-technical staff, that’s a wall.
          </p>
        </Prose>
        <Gallery
          items={[
            img("devops.png", "Azure DevOps query builder with And/Or, field, operator and value columns", 992, 389, "Azure DevOps"),
            img("github.png", "GitHub-style query builder with nested rule groups", 974, 389, "GitHub"),
          ]}
        />
        <Stats
          items={[
            { value: "29%", label: "of users found traditional query builders challenging without training", source: "Datapine" },
            { value: "25%", label: "of businesses needed extra training for complex data tools", source: "Modern BI" },
            { value: "42%", label: "of analysts believe organizations underutilize data due to tool complexity", source: "Prisma" },
          ]}
        />
      </CsSection>

      <CsSection id="goals" label="Goals" title="What success looks like">
        <Cards
          items={[
            {
              title: "Intuitive design",
              body: "Simplify query-building through more intuitive visual interfaces — accessible to both technical and non-technical users via AI integration.",
            },
            {
              title: "Efficient tool",
              body: "Enhance productivity through faster, more accurate data queries. Reduce the learning curve with in-context guidance and help content.",
            },
          ]}
        />
      </CsSection>

      <CsSection id="solution" label="Solution" title="Flexible approach">
        <Prose>
          <p>
            Instead of forcing all users through the same complex query interface, the redesign opens with a clear
            choice: build the search yourself, or describe it in plain language and let AI handle the logic.
          </p>
        </Prose>
        <Figure size="text" {...img("frame-87.jpg", "Advanced Search modal offering Search Manually or Search with AI", 883, 843)} />
        <Callout title="Why two paths">
          <p>
            Power users want precise control; non-technical staff just want results. Splitting the entry point serves
            both without compromising either experience.
          </p>
        </Callout>
        <H3>The sample database</H3>
        <Prose>
          <p>To show what the feature can do, the walkthrough below uses a simple animal shelter database.</p>
        </Prose>
        <Figure {...img("img-4.png", "Pets database: a table with columns for name, species, breed, sex and status", 1734, 682)} />
      </CsSection>

      <CsSection id="manual" label="Manual search" title="Guided filters">
        <Steps
          layout="split"
          items={[
            {
              title: "Start with everything",
              body: (
                <p>
                  The panel opens showing the full record count — 100 total. Placeholder text suggests what to filter by
                  before a single selection is made. No blank-slate anxiety.
                </p>
              ),
              media: img("frame-144.png", "Empty search state showing 100 total records and placeholder text", 913, 1110),
                          },
            {
              title: "Live result feedback",
              body: (
                <p>
                  Each filter narrows the count in real time — 41 results for “Species: Cat”. Users always know how broad
                  or narrow their search is before running it, and can course-correct at any point.
                </p>
              ),
              media: img("results.png", "One filter applied, Species is Cat, showing 41 results", 913, 338),
                          },
            {
              title: "Groups and boolean logic",
              body: (
                <p>
                  For conditions like “Cat — if female, must be neutered”, filters can be grouped. AND/OR connectors are
                  visual and togglable, making logical relationships explicit without SQL knowledge.
                </p>
              ),
              media: img("frame-157.png", "Grouped query using AND and OR logic, showing 21 results", 913, 1110),
                          },
            {
              title: "Help when you need it",
              body: (
                <p>
                  A persistent help icon opens contextual guidance that explains Is/Is Not and AND/OR in plain language —
                  for users who learn while doing, not by reading a manual.
                </p>
              ),
              media: img("help.png", "Help panel explaining Is, Is Not, AND and OR", 913, 312),
                          },
          ]}
        />
      </CsSection>

      <CsSection id="ai" label="AI search" title="Search in plain language">
        <Prose>
          <p>
            For users who don’t want to think in fields and operators, AI search accepts natural language. Describe the
            records you need, and the system builds the query.
          </p>
        </Prose>
        <Steps
          layout="split"
          items={[
            {
              title: "Natural language input",
              body: (
                <p>
                  Users describe what they’re searching for in plain text. Recent searches appear as clickable chips, so
                  repeat lookups are one click, not a re-typed sentence.
                </p>
              ),
              media: img("recent-searches.png", "AI search input with recent searches shown as chips", 913, 514),
                          },
            {
              title: "Real-time visibility.",
              body: (
                <p>
                  As AI processes the prompt, the query builds visibly in the familiar filter UI. There’s no black-box
                  moment — users follow along as each filter is constructed. Trust is built through transparency.
                </p>
              ),
              media: img("visibility.png", "AI building the query filter by filter in real time", 913, 651),
                          },
            {
              title: "Edit after generation",
              body: (
                <p>
                  Once AI has built the query, users can change it directly — adjust values, add filters, change
                  operators. AI is the starting point, not a locked output.
                </p>
              ),
              media: img("editing.png", "Editing the AI-generated query", 913, 612),
                          },
          ]}
        />
        <H3>Quick demo</H3>
        <Figure size="text" {...img("ai-demo.gif", "Animated demo: typing a request and watching the AI build and run the query", 1000, 747)} />
      </CsSection>

      <CsSection id="outcomes" label="Outcomes" title="Key outcomes">
        {/* DRAFT outcomes drawn from the study — replace with measured results when available */}
        <Outcomes
          items={[
            "One search, two entry points: manual for power users, plain language for non-technical staff.",
            "Live result counts let users check a query’s scope before running it — no more guessing.",
            "Boolean logic made visual: AND/OR groups replace SQL knowledge.",
            "AI-built queries stay transparent and editable, so users keep control of the final result.",
          ]}
        />
      </CsSection>

      <CsSection id="next" label="Next steps">
        <Cards
          items={[
            {
              title: "Operator flexibility",
              body: "Allow multiple values per filter row — reducing the number of filters needed for common searches.",
            },
            {
              title: "Empty field search",
              body: "Search for empty fields, so users can find records with missing data — a common data-quality need.",
            },
            {
              title: "User testing",
              body: "Continue usability testing to validate the AI flow and surface edge cases in query interpretation before wider rollout.",
            },
          ]}
        />
      </CsSection>
    </CaseStudyLayout>
  );
}
