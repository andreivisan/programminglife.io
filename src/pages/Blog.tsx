import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search, X } from "lucide-react";
import { SITE } from "@/data/site";
import { formatPostDate, getAllPosts, getAllTags } from "@/lib/posts";

export default function Blog() {
  const posts = useMemo(() => getAllPosts(), []);
  const tags = useMemo(() => getAllTags(), []);
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  useEffect(() => {
    document.title = `${SITE.blogTitle} — Blog · ${SITE.name}`;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (activeTag && !post.tags.includes(activeTag)) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q)) ||
        post.content.toLowerCase().includes(q)
      );
    });
  }, [posts, query, activeTag]);

  const hasFilters = Boolean(query.trim() || activeTag);

  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-paper">
      <div className="container max-w-5xl">
        {/* Header */}
        <header className="pb-10 border-b-2 border-ink">
          <div className="flex flex-wrap items-center gap-3">
            <span className="neo-kicker bg-signal-soft">Blog</span>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              {String(posts.length).padStart(2, "0")}{" "}
              {posts.length === 1 ? "essay" : "essays"}
            </span>
          </div>

          <h1 className="mt-5 font-editorial font-medium text-5xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[0.98] text-ink">
            {SITE.blogTitle}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
            Long-form notes on engineering craft, staying focused in a noisy industry, and
            building software that survives past the demo. Written in plain Markdown, parsed
            with care.
          </p>

          {/* Search + tag filters */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search essays or topics..."
                aria-label="Search essays"
                className="w-full pl-11 pr-10 py-2.5 rounded-full border-2 border-ink bg-surface text-sm text-ink placeholder:text-ink-subtle shadow-brutal-xs focus:outline-none focus:bg-mint-soft/60"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-ink-muted hover:text-ink hover:bg-stone-soft"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by tag">
                <button
                  type="button"
                  onClick={() => setActiveTag(null)}
                  className={`font-mono text-xs font-semibold px-3 py-1.5 rounded-full border-2 border-ink transition-colors ${
                    activeTag === null
                      ? "bg-ink-deep text-paper"
                      : "bg-surface text-ink hover:bg-stone-soft"
                  }`}
                >
                  all
                </button>
                {tags.map((tag) => {
                  const selected = activeTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setActiveTag(selected ? null : tag)}
                      className={`font-mono text-xs font-semibold px-3 py-1.5 rounded-full border-2 border-ink transition-colors ${
                        selected
                          ? "bg-signal text-white"
                          : "bg-surface text-ink hover:bg-mint-soft"
                      }`}
                    >
                      #{tag}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </header>

        {/* Posts list */}
        <section className="mt-10" aria-label="Blog posts">
          {filtered.length === 0 ? (
            <div className="neo-card p-10 text-center bg-surface">
              <p className="font-editorial text-2xl text-ink">Nothing matched that.</p>
              <p className="mt-2 text-sm text-ink-muted">
                Try another keyword or clear your active filter.
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveTag(null);
                  }}
                  className="mt-5 neo-btn-secondary !py-2 !px-5 !text-sm"
                >
                  Reset filters
                </button>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {filtered.map((post) => {
                const issueNumber =
                  posts.length - posts.findIndex((p) => p.slug === post.slug);
                return (
                  <article key={post.slug}>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="neo-card-press group block p-7 sm:p-9"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 font-mono text-xs text-ink-muted">
                          <span className="font-semibold uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full border-2 border-ink bg-mint-soft text-ink-deep">
                            #{String(issueNumber).padStart(2, "0")}
                          </span>
                          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                          <span aria-hidden="true">·</span>
                          <span>{post.readTime}</span>
                          <span aria-hidden="true" className="hidden sm:inline">
                            ·
                          </span>
                          <span className="hidden sm:inline">
                            {post.wordCount.toLocaleString()} words
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {post.tags.map((tag) => (
                            <span key={tag} className="neo-tag">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <h2 className="mt-5 font-editorial font-semibold text-2xl sm:text-4xl leading-[1.12] tracking-[-0.02em] text-ink group-hover:text-signal-dark transition-colors">
                        {post.title}
                      </h2>

                      <p className="mt-4 text-base leading-relaxed text-ink-muted max-w-3xl">
                        {post.excerpt}
                      </p>

                      <div className="mt-6 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-ink group-hover:text-signal transition-colors">
                        Read full essay
                        <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
