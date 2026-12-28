"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import NameWithBlob from "@/components/NameWithBlob";
import ProjectPreview from "@/components/ProjectPreview";
import type { Project } from "@/components/ProjectPreview";
import StoryPreview from "@/components/StoryPreview";
import type { Story } from "@/components/StoryPreview";

const PROJECTS: Project[] = [
  {
    id: "he-will-teach-us",
    title: "He will teach us",
    status: "Live",
    year: "2027",
    role: "solo, design + build",
    listDescription: "Scroll through Bible-based visual teachings.",
    previewDescription:
      "A growing library of Bible-based teaching shared as visual stories. Each teaching walks through concepts line upon line with infographics that communicate complex theology, geography, and hebraic world-views.",
    url: "https://hewillteach.us/",
    screenshot: "/screenshots/hewillteachus.mp4",
    shadow: true,
    aspect: "1654 / 1080",
  },
  {
    id: "family-tree",
    title: "Family Tree",
    status: "Private",
    year: "2026",
    role: "solo, design + build",
    listDescription: "Explore generations of family history.",
    previewDescription:
      "A private, local app shared only with family. Browse ancestors as a fan or tree, look through old photos and records, follow family stories along a timeline, and see the places they lived on a map.",
    screenshot: "/screenshots/family-tree.mp4",
    shadow: true,
    aspect: "1654 / 1080",
  },
  {
    id: "data-backed-design",
    title: "Data Backed Design",
    status: "Live",
    year: "2026",
    role: "solo, design + build",
    listDescription: "Get evidence-backed answers to UI/UX questions.",
    previewDescription:
      "Ask a UI/UX or design-process question. Get one clear direction, the reasoning, cited evidence from named companies, and the tradeoffs.",
    url: "https://databacked.design/",
    screenshot: "/screenshots/databacked-studio-blk.mp4",
    shadow: true,
  },
  {
    id: "reactions",
    title: "Reactions",
    status: "Live",
    year: "2026",
    role: "solo, design + build",
    listDescription: "Collect early feedback from within your product.",
    previewDescription:
      "Collecting early product feedback from real users is difficult. Planning time with customers that already have busy schedules often leads to no-shows, rescheduling, and time lost. Reactions helps get early feature designs in front of users from within your product.",
    url: "https://getreactions.app/",
    screenshot: "/screenshots/reactions-studio-blk.mp4",
    shadow: true,
  },
  {
    id: "molokan-timeline",
    title: "Molokan Timeline",
    status: "Private",
    year: "2025",
    role: "solo, design + build",
    listDescription: "Step through the history of the Molokans.",
    previewDescription:
      "An offline desktop app for Mac and Windows, built for my religious community. Step around a circular timeline of Molokan history, from the 1550s to today, and open each entry for its story, photos, and documents.",
    screenshot: "/screenshots/molokan-timeline.mp4",
    shadow: true,
    aspect: "1654 / 1080",
  },
  {
    id: "word-upon-word",
    title: "Word Upon Word",
    status: "Live",
    year: "2025",
    role: "solo, design + build",
    listDescription: "Learn Russian through comprehensible input.",
    previewDescription:
      "An interactive language learning app that teaches Russian through comprehensible input, with inline word definitions and pronunciation guides.",
    url: "https://worduponword.app/",
    screenshot: "/screenshots/word-mobile.jpg",
  },
  {
    id: "tolkovanye",
    title: "Tолкование",
    status: "Live",
    year: "2024",
    role: "solo, design + build",
    listDescription: "Read insightful commentary on Bible verses.",
    previewDescription:
      "A commentary platform for Bible chapters, offering deeper insights into Scripture through the perspective of the original Hebrew authors.",
    url: "https://tolkovanye.netlify.app/",
    screenshot: "/screenshots/tolkovanye-studio-blk.mp4",
    shadow: true,
  },
  {
    id: "eat-your-greens",
    title: "Eat Your Greens",
    status: "Live",
    year: "2024",
    role: "solo, design + build",
    listDescription: "Track food nutrients by color.",
    previewDescription:
      "A nutrition tracking app that encourages a balanced diet by categorizing food by color for a more intuitive approach to healthy eating.",
    url: "https://eatyourgreens.app/",
    screenshot: "/screenshots/greens-mobile.jpg",
  },
  {
    id: "typefaces",
    title: "Typefaces",
    status: "Live",
    year: "2024",
    role: "solo, design + build",
    listDescription: "Try out a few typefaces I designed.",
    previewDescription:
      "A collection of custom-designed typefaces exploring geometric forms and modular letter construction.",
    url: "https://mapk.gumroad.com/",
    typeSpecimen: true,
  },
];

/** Leadership work, opened from links in the intro bio. */
const STORIES: Story[] = [
  {
    id: "shopmonkey",
    title: "Shopmonkey",
    listDescription: "Auto repair, Express Lane, & fleet management",
    meta: "Sr. Manager of Product Design",
    url: "https://www.shopmonkey.io/",
    comparisons: [
      {
        label: "Order",
        before: "/screenshots/shopmonkey/order-before.png",
        after: "/screenshots/shopmonkey/order-after.png",
      },
    ],
    stats: [
      {
        value: "28\u00d7",
        label: "usage increase on most recent feature this year ",
      },
      { value: "11\u00d7", label: "more repair orders every year" },
      { value: "290+", label: "pull requests across 5+ repos" },
      { value: "65", label: "design system components, 40+ patterns" },
    ],
    description:
      "When joining Shopmonkey in 2021, I began building the new design system to enforce coherence and usability. This improved efficiency of our designers in Figma and gave us a foundation for a full re-platform of the app. Since then I've updated the design system for AI agents while keeping it tightly synced with our codebase.\n\nI directly impacted the culture at Shopmonkey by encouraging open communication, healthy conflict, and enabling designers to submit PRs.\n\nAs the company focused on enterprise and the quick-lube market, I led design on Express Lane, a tablet-first UX flow that introduced a POS-like experience for building orders. Today, I’m redesigning how shops serve fleets and keep track of their vehicles.",
  },
  {
    id: "shopmonkey-playground",
    title: "Shopmonkey Playground",
    listDescription: "How Shopmonkey prototypes and tests ideas with AI",
    meta: "AI vibe coding tool for early prototypes",
    url: "https://shopmonkey-playground.vercel.app/",
    image: {
      src: "/screenshots/shopmonkey/playground.png",
      alt: "Shopmonkey Playground prototype gallery",
      aspect: "2880 / 1798",
    },
    stats: [
      { value: "675+", label: "pull requests from 22 contributors" },
      {
        value: "45+",
        label: "users tested prototypes and gave direct feedback",
      },
      { value: "2 hrs", label: "avg time between prototype changes" },
      { value: "18", label: "prototypes created per week, on average" },
    ],
    description:
      "In March 2026 I built Shopmonkey's prototyping system and AI harness. In about eight months it grew from a design tool into how product, engineering and research explore ideas and test with users. Even our VP of Product and CTO use it to try out ideas.\n\nUsers create a new prototype by invoking a skill that requests a PRD and offers a template starting point. The skill pulls the latest component updates from our frontend and lists the prototype in a library. Each prototype can hold several variations and states to help convey the story. Another skill publishes the prototype and hosts it live with its own access code for user testing.\n\nAutomated tests check each PR and merge it without human intervention. All prototypes run through a skill that assumes a user persona that provides quality feedback before we test with actual humans.",
  },
];

type Talk = { year: string; title: string; url?: string };

const TALKS: Talk[] = [
  { year: "2025", title: "The Influence of Language on Worldviews" },
  { year: "2024", title: "Too Much Function, Not Enough Form" },
  {
    year: "2023",
    title: "You say potato, I say GHOUGHPHTHEIGHTTEEAU",
    url: "https://docs.google.com/presentation/d/1HyoJ74OBLZ5WdAV3_4zt8uFQVWjQPHW2uIGYsRoyeTE/edit?usp=sharing",
  },
  { year: "2023", title: "ECHOS Design Leadership Firesession" },
  {
    year: "2020",
    title: "Disrupting Innovation",
    url: "https://wordpress.tv/2020/05/30/mark-uraine-gutenberg-and-how-its-disrupting-wordpress/",
  },
  {
    year: "2019",
    title: "Disrupting Innovation",
    url: "https://www.youtube.com/watch?v=8R8x7Oj9f5w",
  },
  {
    year: "2019",
    title: "Designing in the Open, Remotely",
    url: "https://wordpress.tv/2019/09/08/mark-uraine-designing-in-the-open-remotely/",
  },
  {
    year: "2019",
    title: "Panelist: Growing Beyond Gutenberg",
    url: "https://wordpress.tv/2019/09/05/panel-growing-beyond-gutenberg-from-block-based-editing-to-site-administration/",
  },
  {
    year: "2018",
    title: "Designing with the API",
    url: "https://wordpress.tv/2018/08/17/mark-uraine-designing-with-the-api-p1-of-3/",
  },
  {
    year: "2017",
    title: "Visual Data Using the WordPress API",
    url: "https://europe.wordcamp.org/2017/session/workshop-visual-data-using-the-wordpress-api/",
  },
  {
    year: "2017",
    title: "Visual Data + Computational Design",
    url: "https://speakerdeck.com/mapk/visual-data-plus-computational-design",
  },
  {
    year: "2017",
    title: "Designing in the Open",
    url: "https://wordpress.tv/2017/05/09/mark-uraine-designing-in-the-open/",
  },
  {
    year: "2016",
    title: "Design for Telepathy",
    url: "https://wordpress.tv/2016/10/08/mark-uraine-design-for-telepathy/",
  },
  {
    year: "2016",
    title: "Design Thinking",
    url: "https://wordpress.tv/2016/06/06/mark-uraine-design-thinking-thinking-like-a-designer/",
  },
];

const SOCIAL_LINKS = [
  { label: "Email", url: "mailto:uraine@gmail.com" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/uraine/" },
  { label: "Github", url: "https://github.com/mapk" },
  { label: "ADPList", url: "https://adplist.org/mentors/mark-uraine" },
];

/** Dim gutter glyph (tree branch, year) in a list row. */
const Marker = ({ children }: { children: React.ReactNode }) => (
  <span className="tree-marker text-zinc-600" aria-hidden="true">
    {children}
  </span>
);

const PortfolioGrid = () => {
  // One preview at a time: a project or a leadership story.
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedProject = PROJECTS.find((p) => p.id === selectedId) ?? null;
  const selectedStory = STORIES.find((s) => s.id === selectedId) ?? null;

  const handleProjectClick = useCallback((id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  const panelRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const handleOverlayClose = useCallback(() => {
    setSelectedId(null);
  }, []);

  const handleOverlayKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") handleOverlayClose();
    },
    [handleOverlayClose],
  );

  useEffect(() => {
    if (!selectedId) return;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (panelRef.current?.contains(target)) return;
      if (target.closest("[data-project-button]")) return;
      setSelectedId(null);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [selectedId]);

  // Each line gets the next slot in the load-in stagger, in document order.
  let lineIndex = 0;
  const nextLine = () => ({ "--i": lineIndex++ }) as CSSProperties;

  /** Bio link that opens a story in the preview panel instead of leaving. */
  const storyButton = (id: string, text: string) => {
    const isActive = selectedId === id;
    return (
      <button
        type="button"
        data-project-button
        onClick={() => handleProjectClick(id)}
        aria-pressed={isActive}
        className={`cursor-pointer transition-colors ${
          isActive ? "text-[#eeff0d]" : "text-white hover:text-[#eeff0d]"
        }`}
      >
        {text}
      </button>
    );
  };

  /** Middle-column row: title + one-line description, opens the preview panel. */
  const listItem = (
    id: string,
    title: string,
    description: string,
    titleClassName = "",
    year?: string,
  ) => {
    const isActive = selectedId === id;
    return (
      <li key={id} className="glitch-in" style={nextLine()}>
        <button
          type="button"
          data-project-button
          onClick={() => handleProjectClick(id)}
          className={`year-row w-full cursor-pointer text-left transition-colors ${
            isActive ? "text-[#eeff0d]" : "text-white hover:text-[#eeff0d]"
          }`}
          aria-label={`Preview ${title}`}
          aria-pressed={isActive}
        >
          {year && (
            <span
              data-no-scramble
              className={`year-cell text-sm ${isActive ? "text-[#eeff0d]" : "text-zinc-400"}`}
            >
              {year}
            </span>
          )}
          {/* Title and description share the second column (hanging indent). */}
          <span data-item-title className={`col-start-2 ${titleClassName}`}>
            {title}
          </span>
          <span
            className={`col-start-2 text-sm ${isActive ? "text-[#eeff0d]" : "text-zinc-400"}`}
          >
            {description}
          </span>
        </button>
      </li>
    );
  };

  return (
    <>
      <div className="portfolio-grid grid min-h-screen gap-0">
        {/* Left Column — Bio & Links */}
        <div className="portfolio-col-left w-full min-w-0 pt-12">
          <div>
            <NameWithBlob nameStyle={nextLine()} />

            <p
              className="glitch-in mb-[calc(var(--baseline)*2)] text-sm"
              style={nextLine()}
            >
              Founder of{" "}
              <a
                href="https://lastpicked.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Last Picked
              </a>
              , where I build products that help product teams build
              products.(╯°□°)╯ ┻━┻ <br />
              <br />
              Sr. Manager of Product Design at{" "}
              {storyButton("shopmonkey", "Shopmonkey")} where I lead the product
              design team and multiple squads. I built{" "}
              {storyButton("shopmonkey-playground", "Shopmonkey Playground")},
              an AI harness for rapid prototyping and testing ideas with users.
              <br />
              <br />
              Previously, Design Director at{" "}
              <a
                href="https://automattic.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Automattic
              </a>{" "}
              where I led design teams for{" "}
              <a
                href="https://wordpress.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                WordPress
              </a>
              , and collaborated with a global community to integrate the block
              editor.
            </p>
          </div>

          <section>
            <ul className="text-sm">
              {SOCIAL_LINKS.map((link, i) => (
                <li
                  key={link.url}
                  className="glitch-in list-row"
                  style={nextLine()}
                >
                  <Marker>{i === SOCIAL_LINKS.length - 1 ? "└─" : "├─"}</Marker>
                  {link.url.startsWith("mailto:") ? (
                    // Shows the label; on hover/focus swaps to the address.
                    // GlitchScramble scrambles the link's visible text on
                    // enter, so the address decodes in.
                    <a
                      href={link.url}
                      aria-label={`${link.label} ${link.url.slice(7)}`}
                      className="group w-fit"
                    >
                      <span className="email-label group-hover:hidden group-focus-visible:hidden">
                        {link.label}
                      </span>
                      <span className="email-address hidden group-hover:inline group-focus-visible:inline">
                        {link.url.slice(7)}
                      </span>
                    </a>
                  ) : (
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="external-link w-fit"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Middle Column — Projects & Talks */}
        <div className="portfolio-col-right w-full min-w-0">
          <section>
            <h2
              className="glitch-in mb-[var(--baseline)] pl-(--title-x) text-sm uppercase"
              style={nextLine()}
            >
              Projects
            </h2>
            <ul className="space-y-[var(--baseline)] text-sm">
              {PROJECTS.map((project) =>
                listItem(
                  project.id,
                  project.title,
                  project.listDescription,
                  project.id === "tolkovanye"
                    ? "text-xs leading-[var(--baseline)]"
                    : "",
                  project.year,
                ),
              )}
            </ul>
          </section>

          <section className="mt-[calc(var(--baseline)*2)]">
            <h2
              className="glitch-in mb-[var(--baseline)] pl-(--title-x) text-sm uppercase"
              style={nextLine()}
            >
              Talks
            </h2>
            <ul className="text-sm">
              {TALKS.map((talk) => (
                <li
                  key={`${talk.year}-${talk.title}-${talk.url ?? ""}`}
                  className="glitch-in year-row"
                  style={nextLine()}
                >
                  <span className="year-cell">{talk.year}</span>
                  {talk.url ? (
                    <a
                      href={talk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="external-link w-fit"
                    >
                      {talk.title}
                    </a>
                  ) : (
                    <span>{talk.title}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* Preview Panel — docked beside the content at split+, slide-over below */}
      <AnimatePresence>
        {(selectedProject || selectedStory) && (
          <motion.div
            className="fixed inset-0 z-50 flex justify-end split:pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onKeyDown={handleOverlayKeyDown}
          >
            <motion.div
              className="absolute inset-0 bg-black/60 block split:hidden"
              onClick={handleOverlayClose}
              aria-label="Close preview"
              role="button"
              tabIndex={0}
              onKeyDown={handleOverlayKeyDown}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Docked (split+): the panel's edge rule, and the rule one gap in
                along the media and text's left edge, are drawn top to bottom in
                place instead of sliding in with the panel. clip-path reveals
                them without stretching the notches. */}
            {[
              "left-(--main-w)",
              "left-[calc(var(--main-w)+var(--gutter)-1px)]",
            ].map((position) => (
              <motion.div
                key={position}
                aria-hidden="true"
                className={`notched-rule pointer-events-none absolute inset-y-0 ${position} z-20 hidden w-px split:block`}
                initial={
                  reduceMotion
                    ? false
                    : { clipPath: "inset(0 0 100% 0)" }
                }
                animate={{ clipPath: "inset(0 0 0% 0)" }}
                exit={
                  reduceMotion
                    ? undefined
                    : { clipPath: "inset(100% 0 0 0)" }
                }
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}

            <motion.div
              ref={panelRef}
              className={`preview-overlay-panel pointer-events-auto relative z-10 flex h-full w-[min(90vw,810px)] split:w-[calc(100vw-var(--main-w))] flex-col overflow-y-auto overflow-x-clip bg-zinc-950 border-l border-[#1f1f23] notched-divider split:border-l-0 p-6 pt-12 split:pl-[var(--gutter)] split:pr-0`}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                damping: 30,
                stiffness: 300,
              }}
            >
              <button
                type="button"
                onClick={handleOverlayClose}
                className="panel-close absolute right-4 top-4 flex h-8 w-8 items-center justify-center text-zinc-400 hover:text-white transition-colors split:hidden"
                aria-label="Close preview"
                tabIndex={0}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M2 2l12 12M14 2L2 14" />
                </svg>
              </button>

              {selectedProject ? (
                <ProjectPreview
                  key={selectedProject.id}
                  project={selectedProject}
                />
              ) : (
                selectedStory && (
                  <StoryPreview key={selectedStory.id} story={selectedStory} />
                )
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PortfolioGrid;
