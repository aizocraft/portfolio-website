import { ArrowRight, BookOpen, Code2, Network } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";

const upcomingTopics = [
  {
    icon: BookOpen,
    title: "Acumatica ERP",
    description: "Notes on ERP integration, customization, and practical workflows.",
  },
  {
    icon: Code2,
    title: "C# and .NET",
    description: "Learning notes and ideas for building useful software with .NET.",
  },
  {
    icon: Network,
    title: "Networks and servers",
    description: "Practical topics in network infrastructure and server management.",
  },
];

export function Blog() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#222222] px-4 pb-20 pt-32 text-[#222222] dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.header
          className="mx-auto mb-16 max-w-3xl text-center"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c2d8c4]/30 bg-[#c2d8c4]/10 px-4 py-2 text-sm font-medium text-[#466b4a] dark:text-[#c2d8c4]">
            <BookOpen className="h-4 w-4" />
            Blog
          </span>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Ideas, notes, and things I learn
          </h1>
          <p className="mt-5 text-base leading-relaxed text-gray-600 dark:text-white/65 sm:text-lg">
            I’m putting together articles about software development, ERP
            systems, and IT infrastructure. Check back soon for new posts.
          </p>
        </motion.header>

        <section aria-labelledby="upcoming-topics">
          <div className="mb-8 text-center">
            <h2 id="upcoming-topics" className="text-2xl font-semibold">
              Topics coming soon
            </h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-white/60">
              Areas I plan to write about
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {upcomingTopics.map(({ icon: Icon, title, description }, index) => (
              <motion.article
                key={title}
                className="rounded-2xl border border-[#c2d8c4]/30 bg-white/80 p-6 shadow-sm dark:bg-[#1a1a1e]/80"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#c2d8c4]/20 text-[#466b4a] dark:text-[#c2d8c4]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-white/60">
                  {description}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        <div className="mt-14 text-center">
          <Link
            to="/"
            state={{ scrollTo: "home" }}
            className="inline-flex items-center gap-2 rounded-lg bg-[#222222] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#3b4f3d] dark:bg-[#c2d8c4] dark:text-[#222222] dark:hover:bg-[#d3e4d4]"
          >
            Back to portfolio
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
