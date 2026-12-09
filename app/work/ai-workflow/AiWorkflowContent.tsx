import CaseStudyLayout from "@/components/CaseStudy/CaseStudyLayout";
import { Cards, CsSection, Outcomes, Prose, Statement, Steps } from "@/components/CaseStudy/blocks";
import Callout from "@/components/ui/Callout";

const toc = [
  { id: "snapshot", label: "Snapshot" },
  { id: "problem", label: "Problem" },
  { id: "process", label: "Process" },
  { id: "outcomes", label: "Outcomes" },
  { id: "reflection", label: "Reflection" },
];

const bottlenecks = [
  { title: "Synthesis", body: "Turning raw, messy input into structured insight." },
  { title: "Design solutions", body: "Producing and pressure-testing design variations rigorously." },
  { title: "Scalability", body: "Scoping features against the roadmap so future scalability is taken into account." },
  { title: "Documentation", body: "Organizing handoffs and keeping decisions alive, so the next feature starts smarter." },
];

const phases = [
  {
    title: "The knowledge base",
    body: (
      <>
        <p>
          Before any design work, every project gets a living knowledge base: product vision, roadmap, personas, past
          research, design decisions and why they were made, technical constraints, naming conventions, you name it.
        </p>
        <p>
          This is the essential phase that makes everything else work. When a new feature comes in, AI isn’t reasoning
          in a vacuum — it’s reasoning inside the product.
        </p>
      </>
    ),
  },
  {
    title: "Input synthesis",
    body: (
      <p>
        Raw input goes in: meeting notes, stakeholder opinions, scattered feedback, requirements. AI does the organizing —
        grouping themes, surfacing pain points, summarizing discussions, flagging gaps. The designer still does the
        thinking and acting based on the output: validating with stakeholders, mapping workflows, deciding UX direction.
      </p>
    ),
  },
  {
    title: "Design solutions",
    body: (
      <p>
        Instead of one careful solution, multiple variants get drafted. A well-structured design system speeds up this
        step, with AI leveraging established guidelines to generate relevant solutions alongside the designer. Rough
        prototypes make the options tangible early, before any high-fidelity investment.
      </p>
    ),
  },
  {
    title: "Structured critique",
    body: (
      <p>
        Every variation gets pressure-tested: gap and scalability analysis against the knowledge base, A/B testing to
        settle genuine uncertainty, peer review when time allows, and when it doesn’t — an AI critique against a
        consistent rubric: usability heuristics, accessibility, brand consistency, dev feasibility, plus pros and cons
        per variant.
      </p>
    ),
  },
  {
    title: "Validation & loop-back.",
    body: (
      <p>
        Stakeholder validation, dev handoff and decisions are all human-led, with AI handling the documentation. Every
        decision and its rationale flows back into the knowledge base, so the next feature starts smarter than the last.
      </p>
    ),
  },
];

export default function AiWorkflowContent() {
  return (
    <CaseStudyLayout
      id="ai-workflow"
      title="Creating More UX Space with AI"
      summary="How I turned scattered AI experiments into a design methodology my whole workflow now runs on."
      facts={[
        { label: "Role", value: "Design Team Lead" },
        { label: "Timeframe", value: "2025 – 2026" },
        { label: "Scope", value: "My end-to-end design workflow" },
      ]}
      toc={toc}
    >
      <CsSection id="snapshot" label="Snapshot" title="From chaos to a system">
        <Prose>
          <p>
            Like most designers, starting in 2025 I was testing AI everywhere — synthesizing notes, generating
            variations, sanity-checking my own work at midnight. It helped. But it was frantic: no structure, no
            consistency, and no way to tell which parts actually made my work better.
          </p>
          <p>
            So I audited where AI genuinely added value, cut where it didn’t, and consolidated what remained into a
            multi-phase system I now use on every project.
          </p>
        </Prose>
      </CsSection>

      <CsSection id="problem" label="Problem" title="Finding the bottlenecks">
        <Prose>
          <p>
            I stopped guessing “where can I use AI?” and started asking where my process turns into a bottleneck. Four
            areas stood out:
          </p>
        </Prose>
        <Cards items={bottlenecks} />
        <Prose>
          <p>
            Handing these tasks to AI sometimes produced good output — but often it was generic, because the AI had no
            idea what product it was designing for.
          </p>
        </Prose>
        <Statement>“AI made me faster at everything — including going in the wrong direction.”</Statement>
      </CsSection>

      <CsSection id="process" label="Process" title="Designer leads, AI executes.">
        <Prose>
          <p>Through trial and error, a five-phase process emerged.</p>
        </Prose>
        <Steps items={phases} />
        <Callout title="Context first">
          <p>
            Generic output was the biggest failure of my early experiments. Giving AI the product’s context up front
            trades a little setup time for answers that fit the product, instead of answers that fit any product.
          </p>
        </Callout>
      </CsSection>

      <CsSection id="outcomes" label="Outcomes" title="Key outcomes">
        <Outcomes
          items={[
            "Research synthesis went from days to hours.",
            "Multiple solution variations tested per sprint — instead of one.",
            "Technical constraints surfaced before high-fidelity design, not after.",
            "Every design reviewed against a consistent standard, even under deadline pressure.",
          ]}
        />
      </CsSection>

      <CsSection id="reflection" label="Reflection" title="What I learned">
        <Prose>
          <p>
            The most valuable thing AI gave me wasn’t speed. Yes, it proved capable of handling the heavy lifting — and
            doing it well — once I invested the time to “train” it. But its greatest value was forcing me to take a hard
            look at my own design process and question long-held assumptions.
          </p>
          <p>
            AI is the most powerful tool we’ve had access to yet, but its true potential isn’t in replacing our work —
            it’s in knowing what to delegate, how to delegate it, and where human judgment still matters most.
          </p>
        </Prose>
        <Statement>AI isn’t replacing UX thinking. It’s creating more space for it.</Statement>
      </CsSection>
    </CaseStudyLayout>
  );
}
