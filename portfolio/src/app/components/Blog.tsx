import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { blogPosts, type BlogCategory } from "./blogPosts";

export function Blog() {
  const [activeCategory, setActiveCategory] = useState<"All" | BlogCategory>("All");
  const categories: Array<"All" | BlogCategory> = ["All", "ERP", ".NET", "Infrastructure"];
  const visiblePosts = activeCategory === "All"
    ? blogPosts
    : blogPosts.filter((post) => post.category === activeCategory);

  useEffect(() => {
    document.title = "Blog | Isaac Kariuki";
    return () => {
      document.title = "Isaac Kariuki";
    };
  }, []);

  return (
    <main className="min-h-screen bg-white px-4 pb-20 pt-32 text-[#222222] dark:bg-[#222222] dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.header
          className="mb-9 max-w-3xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Blog</h1>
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
                  key={post.slug}
                  className="overflow-hidden rounded-xl border border-[#222222]/10 bg-white shadow-sm transition-shadow hover:shadow-lg hover:shadow-[#222222]/5 dark:border-white/10 dark:bg-[#29292d] dark:hover:shadow-black/20"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                >
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8fbc8f]"
                  >
                    <div className={`relative isolate flex aspect-[1.55] flex-col justify-between overflow-hidden bg-gradient-to-br p-5 text-white ${post.artwork}`}>
                      <div
                        aria-hidden="true"
                        className="absolute -right-12 -top-20 -z-10 h-64 w-64 rounded-full border border-white/20 transition-transform duration-700 group-hover:scale-110"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute -right-2 -top-10 -z-10 h-44 w-44 rounded-full border border-white/15"
                      />
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
                        Isaac Kariuki · {post.category}
                      </p>
                      <h2 className="max-w-[18rem] text-2xl font-semibold leading-tight tracking-tight drop-shadow-sm sm:text-[1.7rem]">
                        {post.title}
                      </h2>
                    </div>
                    <div className="p-5">
                      <p className="text-sm leading-relaxed text-gray-600 dark:text-white/65">
                        {post.excerpt}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#466b4a] dark:text-[#c2d8c4]">
                        Read article
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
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
