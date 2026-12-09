import CaseStudyLayout from "@/components/CaseStudy/CaseStudyLayout";
import { Cards, CsSection, Gallery, Outcomes, Prose, Statement, Stats, Steps } from "@/components/CaseStudy/blocks";
import MediaFrame from "@/components/ui/MediaFrame";

const img = (name: string, alt: string, width: number, height: number, caption?: string) => ({
  src: `/images/safeeats/${name}`,
  alt,
  width,
  height,
  caption,
});

const toc = [
  { id: "snapshot", label: "Snapshot" },
  { id: "research", label: "Research" },
  { id: "users", label: "Users" },
  { id: "solution", label: "Solution" },
  { id: "responsive", label: "Responsive design" },
  { id: "testing", label: "Usability testing" },
  { id: "outcomes", label: "Outcomes" },
  { id: "next", label: "Next steps" },
];

export default function SafeEatsContent() {
  return (
    <CaseStudyLayout
      id="safeeats"
      title="Awareness Where It Matters Most"
      summary="SafeEats: a responsive food recall platform built on user research and iterative testing."
      facts={[
        { label: "Role", value: "UX Designer & Researcher" },
        { label: "Timeline", value: "2 weeks" },
        { label: "Year", value: "2024" },
        { label: "Platform", value: "Responsive web" },
      ]}
      toc={toc}
    >
      <CsSection id="snapshot" label="Snapshot" title="Recalls made clear">
        <Prose>
          <p>
            <strong>SafeEats</strong> is a responsive web platform that makes food safety information accessible and
            actionable. I led the end-to-end design process — from competitive analysis and user research to prototyping
            and usability testing — creating a tool where anyone can quickly find and respond to food recalls.
          </p>
        </Prose>
      </CsSection>

      <CsSection id="research" label="Research" title="Existing sites fall short">
        <Prose>
          <p>
            I analyzed three major food recall platforms to identify gaps and opportunities. Government sites dominated
            the space, but user experience was largely overlooked.
          </p>
        </Prose>
        <Gallery
          columns={3}
          items={[
            img("cma-usda.png", "USDA recalls website", 494, 892, "USDA"),
            img("cma-usda-app.png", "USDA mobile app", 1170, 2532, "USDA mobile app"),
            img("cma-fda.png", "FDA recalls website", 562, 906, "FDA"),
          ]}
        />
        <Cards
          items={[
            {
              title: "Key finding",
              body: "All 3 platforms lacked mobile-friendly design, with dense text and no clear call to action for affected consumers.",
            },
            {
              title: "Opportunity",
              body: "A clean, searchable interface with personalized alerts could dramatically improve recall awareness and response.",
            },
          ]}
        />
        <Stats
          items={[
            {
              value: "27%",
              label: "of 1,022 surveyed Americans said more information during a recall would increase their confidence in the food supply",
              source: "Food Insight",
            },
            { value: "1 in 3", label: "respondents to an Australian survey were unaware of recent food recalls", source: "Choice" },
          ]}
        />
      </CsSection>

      <CsSection id="users" label="Users" title="Hearing from real users">
        <Prose>
          <p>
            I interviewed six people from diverse backgrounds about their experience with food recall resources. Three
            pain points came up in every conversation.
          </p>
        </Prose>
        <Steps
          items={[
            {
              title: "Food safety concerns",
              body: (
                <p>
                  Users rated food quality as highly important and stressed the need for accessible safety information —
                  especially for families with children or vulnerable individuals.
                </p>
              ),
              media: img("pain-1.png", "Survey chart: how important food quality is to participants, mostly rated 7 to 10 out of 10", 1666, 581),
            },
            {
              title: "Unclear information",
              body: (
                <p>
                  Most users were frustrated by the lack of clear, concise information on existing recall websites, which
                  led to confusion and uncertainty about product safety.
                </p>
              ),
              media: img("pain-2.png", "Survey chart: satisfaction with information available during a food recall, all answers in the lower half of the scale", 1666, 581),
            },
            {
              title: "Customizable notifications",
              body: (
                <p>
                  Users wanted timely, personalized notifications about recalls relevant to their location and shopping
                  habits.
                </p>
              ),
              media: img("pain-3.png", "Survey chart: likelihood of signing up for recall notifications, half rated 10 out of 10", 1666, 581),
            },
          ]}
        />
        <Gallery
          items={[
            img("image-7.png", "Persona: Kumal, 29, marketing manager in San Francisco", 780, 877, "Kumal — 29 · Marketing manager, San Francisco"),
            img("image-8.png", "Persona: Emily, 34, school teacher in Austin, Texas", 780, 877, "Emily — 34 · School teacher, Austin TX"),
          ]}
        />
        <Statement cite="Problem statement">
          Concerned consumers need quick access to reliable recall information to buy food safely.
        </Statement>
      </CsSection>

      <CsSection id="solution" label="Solution" title="Design iterations">
        <Prose>
          <p>
            Initial mockups were tested with real users and iterated based on their feedback. Each element went through
            several rounds of refinement before reaching the final version.
          </p>
        </Prose>
        <Steps
          items={[
            {
              title: "State selector",
              body: (
                <p>
                  First-time users were initially asked for both their state and favorite stores. Based on feedback, later
                  iterations asked for the state only — and added a skip option — reducing friction at the critical first
                  step.
                </p>
              ),
              media: img("state-selector.png", "State selector: initial design, iterations and latest version", 1324, 596),
            },
            {
              title: "Filters",
              body: (
                <p>
                  The first filters only covered “Case statuses” and “Types of alerts”, which users found confusing and
                  limiting. The redesign shows recall status upfront and puts the full filter list one click away.
                </p>
              ),
              media: img("filters.png", "Filter panel: initial design compared with latest version", 1158, 716),
            },
            {
              title: "Recall detail page",
              body: (
                <p>
                  Recall status and risk level now share one tag, a list of stores selling the recalled product was added,
                  and links to official sources appear on every page.
                </p>
              ),
              media: img("recall-page.png", "Recall detail page iterations from initial to latest", 2784, 1760),
            },
            {
              title: "Share button and links",
              body: (
                <p>
                  The Share button was hard to find at the bottom of the page, so it moved to the sticky header where it’s
                  always visible. The source link moved to the bottom as a natural extension of the product details.
                </p>
              ),
              media: img("recall-page-2.png", "Share button and source link iterations", 2912, 1760),
            },
          ]}
        />
      </CsSection>

      <CsSection id="responsive" label="Responsive design" title="Built for every screen">
        <Prose>
          <p>SafeEats was designed mobile-first, so the experience works across all devices.</p>
        </Prose>
        <div className="responsivePair">
          <MediaFrame {...img("desktop-mockup.png", "SafeEats on desktop", 1280, 832, "Desktop")} />
          <MediaFrame {...img("mobile-mockup.png", "SafeEats on mobile", 375, 812, "Mobile")} />
        </div>
      </CsSection>

      <CsSection id="testing" label="Usability testing" title="What testing showed">
        <Prose>
          <p>
            After several rounds of iteration, eight users tested the interactive prototype and answered questions about
            navigation, filtering and the overall experience.
          </p>
        </Prose>
        <Steps
          items={[
            {
              title: "Navigation and usability",
              body: (
                <p>
                  Most users found the site straightforward and liked the clear, uncluttered navigation. A few minor issues
                  surfaced: people expected the logo to go home, and some confused “Home” with “Search more recalls”.
                </p>
              ),
              media: img("usability-1.png", "Navigation and usability test findings", 1565, 703),
            },
            {
              title: "Filter functionality",
              body: (
                <p>
                  Users liked the filtering options — especially by food category and store. Filters were easy to apply,
                  though some noticed delays in the counter updating and had trouble clearing filters.
                </p>
              ),
              media: img("usability-2.png", "Filter functionality test findings", 1485, 701),
            },
            {
              title: "Overall experience",
              body: (
                <p>
                  Users appreciated the intuitive design, clear interface and quick access to information, and singled out
                  the shareable recall page and color-coded status. Suggestions included a search bar and loading more
                  items before requiring a refresh.
                </p>
              ),
              media: img("usability-3.png", "Overall experience test findings", 1489, 685),
            },
          ]}
        />
      </CsSection>

      <CsSection id="outcomes" label="Outcomes" title="Key outcomes">
        <Outcomes
          items={[
            "Eight usability participants found the site straightforward to navigate, with no clutter.",
            "Shareable recall pages and color-coded recall status were the most appreciated features.",
          ]}
        />
      </CsSection>

      <CsSection id="next" label="Next steps">
        <Cards
          items={[
            { title: "Push notifications", body: "Real-time alerts for new recalls that match the user’s saved product preferences." },
            { title: "Barcode scanning", body: "Scan a product barcode to instantly check for active recalls." },
            { title: "Accessibility audit", body: "A full WCAG 2.1 AA audit and remediation for inclusive access." },
          ]}
        />
      </CsSection>
    </CaseStudyLayout>
  );
}
