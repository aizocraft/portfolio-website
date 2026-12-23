import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router";
import { blogPosts } from "./blogPosts";

export function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((entry) => entry.slug === slug);

  useEffect(() => {
    document.title = post ? `${post.title} | Blog` : "Blog | Isaac Kariuki";
    return () => {
      document.title = "Isaac Kariuki";
    };
  }, [post]);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <main className="min-h-screen bg-white px-4 pb-20 pt-32 text-[#222222] dark:bg-[#222222] dark:text-white sm:px-6 lg:px-8">
      <article className="mx-auto max-w-3xl">
        <Link
          to="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#466b4a] transition-colors hover:text-[#222222] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8fbc8f] dark:text-[#c2d8c4] dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          All articles
        </Link>

        <header className="mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#658268] dark:text-[#c2d8c4]">
            {post.category} · Isaac Kariuki
          </p>
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-gray-600 dark:text-white/65">
            {post.excerpt}
          </p>
        </header>

        <div
          aria-hidden="true"
          className={`relative isolate mb-12 flex aspect-[2.1] items-end overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-white sm:p-9 ${post.artwork}`}
        >
          <div className="absolute -right-16 -top-28 -z-10 h-96 w-96 rounded-full border border-white/20" />
          <div className="absolute -right-3 -top-16 -z-10 h-72 w-72 rounded-full border border-white/15" />
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-white/80">
            {post.category} · Field notes
          </span>
        </div>

        <div className="space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-4 text-xl font-semibold tracking-tight sm:text-2xl">
                {section.heading}
              </h2>
              <div className="space-y-4 text-base leading-8 text-gray-700 dark:text-white/70">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-14 border-t border-[#222222]/10 pt-7 dark:border-white/10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#466b4a] transition-colors hover:text-[#222222] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8fbc8f] dark:text-[#c2d8c4] dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all articles
          </Link>
        </footer>
      </article>
    </main>
  );
}
