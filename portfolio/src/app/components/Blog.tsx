import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";

type Category = "ERP" | ".NET" | "Infrastructure";

interface BlogPost {
  category: Category;
  title: string;
  excerpt: string;
  artwork: string;
  paragraphs: string[];
}

const posts: BlogPost[] = [
  {
    category: "ERP",
    title: "Good customization starts with a better question",
    excerpt: "Before changing an ERP workflow, understand the work around it.",
    artwork: "from-[#1b2924] via-[#48644d] to-[#a9c2a5]",
    paragraphs: [
      "A request for a new field or screen is often a clue that a process feels harder than it should. Start by tracing the task from beginning to end: who needs the information, when they need it, and what decision it supports.",
      "That context helps keep a customization focused. Prefer the smallest change that removes friction, preserves the standard workflow, and can be tested against real edge cases.",
    ],
  },
  {
    category: "ERP",
    title: "Treat every integration as a boundary",
    excerpt: "Reliable data exchange depends on clear ownership and predictable behavior.",
    artwork: "from-[#202d36] via-[#496663] to-[#b6c9b0]",
    paragraphs: [
      "An integration connects systems that may disagree about names, timing, and what counts as a complete record. Make those assumptions explicit before building the connection.",
      "Define how each side identifies a record, handles retries, and reports a failure. Clear boundaries make it easier to diagnose a mismatch without quietly creating duplicate or incomplete data.",
    ],
  },
  {
    category: ".NET",
    title: "Small services are easier to trust",
    excerpt: "Keep responsibilities clear so changes stay understandable and testable.",
    artwork: "from-[#292638] via-[#52616a] to-[#b7c6b1]",
    paragraphs: [
      "A service is easier to maintain when its purpose is easy to explain. Keep business rules close to the part of the application that owns them, and make dependencies visible instead of hiding them in broad utility layers.",
      "Focused responsibilities also make tests more useful: they can describe expected behavior without setting up unrelated parts of the system.",
    ],
  },
  {
    category: ".NET",
    title: "Make failure part of the design",
    excerpt: "Good error handling helps people recover instead of guessing.",
    artwork: "from-[#203238] via-[#456d69] to-[#c2d8c4]",
    paragraphs: [
      "Networks fail, inputs are incomplete, and external services sometimes respond too slowly. Treat these as normal conditions to design for, not exceptional surprises.",
      "Return clear errors at the right boundary, log enough context to investigate, and avoid reporting success when an operation did not complete. The result is software that is more honest and easier to support.",
    ],
  },
  {
    category: "Infrastructure",
    title: "Document the path, not just the equipment",
    excerpt: "Useful infrastructure notes explain how services depend on one another.",
    artwork: "from-[#26362f] via-[#55705c] to-[#b8c7a9]",
    paragraphs: [
      "A list of device names is a start, but it rarely explains what happens when something breaks. Record how users reach a service, which systems it depends on, and where to begin checking when it becomes unavailable.",
      "Keep those notes concise and current. A simple, accurate map is more valuable during an incident than a detailed document no one can trust.",
    ],
  },
  {
    category: "Infrastructure",
    title: "A backup matters when recovery is practiced",
    excerpt: "The real measure is whether important data can be restored in time.",
    artwork: "from-[#26313d] via-[#4d6870] to-[#b4c8b6]",
    paragraphs: [
      "A completed backup is only one part of recovery. The other part is knowing what to restore, who can do it, and how to confirm the service is usable again.",
      "Practice restores on a schedule and note the time and any missing steps. That turns an assumption into a plan the team can actually follow.",
    ],
  },
];

const categories: Array<"All" | Category> = [
  "All",
  "ERP",
  ".NET",
  "Infrastructure",
];

export function Blog() {
  const [activeCategory, setActiveCategory] = useState<"All" | Category>("All");
  const visiblePosts = activeCategory === "All"
    ? posts
    : posts.filter((post) => post.category === activeCategory);

  return (
    <main className="min-h-screen bg-white px-4 pb-20 pt-32 text-[#222222] dark:bg-[#222222] dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.header
          className="mb-9 max-w-3xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#658268] dark:text-[#c2d8c4]">
            Field notes · Technology and practice
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Thoughtful notes for work that lasts.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-white/65">
            Ideas on building useful software, making systems work together, and
            keeping the infrastructure behind them dependable.
          </p>
        </motion.header>

        <section aria-label="Blog posts">
          <div className="-mx-4 mb-7 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
            {categories.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8fbc8f] ${
                    isActive
                      ? "border-[#c2d8c4] bg-[#c2d8c4] text-[#222222]"
                      : "border-[#222222]/10 text-gray-600 hover:border-[#c2d8c4] hover:text-[#222222] dark:border-white/15 dark:text-white/65 dark:hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {visiblePosts.length > 0 ? (
            <div aria-live="polite" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePosts.map((post, index) => (
                <motion.article
                  key={post.title}
                  className="overflow-hidden rounded-xl border border-[#222222]/10 bg-white shadow-sm transition-shadow hover:shadow-lg hover:shadow-[#222222]/5 dark:border-white/10 dark:bg-[#29292d] dark:hover:shadow-black/20"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                >
                  <div className={`group relative isolate flex aspect-[1.55] flex-col justify-between overflow-hidden bg-gradient-to-br p-5 text-white ${post.artwork}`}>
                    <div
                      aria-hidden="true"
                      className="absolute -right-12 -top-20 -z-10 h-64 w-64 rounded-full border border-white/20 transition-transform duration-700 group-hover:scale-110"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -right-2 -top-10 -z-10 h-44 w-44 rounded-full border border-white/15"
                    />
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
                      Isaac Kariuki · Field notes
                    </p>
                    <div>
                      <p className="mb-2 text-xs font-medium uppercase tracking-[0.16em] text-white/75">
                        {post.category}
                      </p>
                      <h2 className="max-w-[18rem] text-2xl font-semibold leading-tight tracking-tight drop-shadow-sm sm:text-[1.7rem]">
                        {post.title}
                      </h2>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-sm leading-relaxed text-gray-600 dark:text-white/65">
                      {post.excerpt}
                    </p>
                    <details className="group mt-4 border-t border-[#222222]/10 pt-3 dark:border-white/10">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-[#466b4a] outline-none focus-visible:ring-2 focus-visible:ring-[#8fbc8f] dark:text-[#c2d8c4]">
                        Read the note
                        <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="space-y-3 pt-3 text-sm leading-relaxed text-gray-600 dark:text-white/65">
                        {post.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </details>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-[#222222]/10 p-8 text-center text-gray-600 dark:border-white/10 dark:text-white/65">
              No posts in this category yet.
            </p>
          )}
        </section>

        <div className="mt-12 text-center">
          <Link
            to="/"
            state={{ scrollTo: "home" }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#466b4a] transition-colors hover:text-[#222222] dark:text-[#c2d8c4] dark:hover:text-white"
          >
            Back to portfolio
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
