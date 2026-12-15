import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Link2, List } from "lucide-react";
import { SITE } from "@/data/site";
import { formatPostDate, getAdjacentPosts, getPostBySlug } from "@/lib/posts";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import NotFound from "./NotFound";

export default function BlogPost() {
  const { slug = "" } = useParams();
  const post = getPostBySlug(slug);
  const { newer, older } = getAdjacentPosts(slug);

  const [progress, setProgress] = useState(0);
  const [activeHeading, setActiveHeading] = useState<string>("");
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} — ${SITE.name}`;
    } else {
      document.title = `Post not found — ${SITE.name}`;
    }
  }, [post]);

  useEffect(() => {
    if (!post) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setProgress(100);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [post]);

  useEffect(() => {
    if (!post || post.headings.length === 0) return;
    setActiveHeading(post.headings[0].id);

    const elements = post.headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveHeading(visible[0].target.id);
        }
      },
      { rootMargin: "-96px 0px -68% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [post]);

  if (!post) {
    return (
      <NotFound
        title="Essay not found."
        message="Either the link changed, or I haven’t written that one yet."
      />
    );
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard unavailable in restricted contexts.
    }
  };

  return (
    <>
      {/* Flat reading progress bar anchored below sticky navbar */}
      <div
        aria-hidden="true"
        className="fixed top-[68px] left-0 right-0 z-30 h-1 bg-stone-line pointer-events-none"
      >
        <div
          className="h-full bg-signal transition-[width] duration-75 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <article className="py-10 sm:py-16 bg-paper">
        <div className="container max-w-6xl">
          {/* Top back bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 sm:mb-10">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold px-4 py-2 rounded-full border-2 border-ink bg-surface text-ink shadow-brutal-xs transition-all duration-150 hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-none hover:bg-stone-soft"
            >
              <ArrowLeft className="w-4 h-4" />
              All posts
            </Link>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] px-3.5 py-2 rounded-full border-2 border-ink bg-surface text-ink hover:bg-mint-soft transition-colors"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-mint-dark" />
                  Link copied
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" />
                  Copy link
                </>
              )}
            </button>
          </div>

          {/* Editorial header */}
          <header className="max-w-3xl pb-8 sm:pb-10 border-b-2 border-ink">
            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-5">
                {post.tags.map((tag) => (
                  <span key={tag} className="neo-tag bg-mint-soft">
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <h1 className="font-editorial font-medium text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.06] tracking-[-0.025em] text-ink">
              {post.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs sm:text-[13px] text-ink-muted">
              <span className="font-semibold text-ink">By {SITE.author}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{post.wordCount.toLocaleString()} words</span>
            </div>
          </header>

          {/* Body + sticky TOC rail */}
          <div className="mt-10 grid grid-cols-1 xl:grid-cols-12 gap-12 items-start">
            <div className="xl:col-span-8 max-w-3xl">
              {/* Collapsible mobile / tablet table of contents */}
              {post.headings.length > 2 && (
                <details className="xl:hidden mb-8 neo-card !shadow-brutal-sm bg-surface group">
                  <summary className="flex items-center justify-between px-5 py-3.5 cursor-pointer list-none font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink select-none">
                    <span className="inline-flex items-center gap-2">
                      <List className="w-4 h-4 text-signal" />
                      On this page ({post.headings.length})
                    </span>
                    <ChevronDown className="w-4 h-4 transition-transform duration-150 group-open:rotate-180" />
                  </summary>
                  <nav
                    aria-label="Table of contents"
                    className="px-5 pb-4 pt-2 border-t-2 border-ink/10"
                  >
                    <ul className="space-y-2 text-sm">
                      {post.headings.map((heading) => (
                        <li key={heading.id} className={heading.level === 3 ? "pl-4" : ""}>
                          <a
                            href={`#${heading.id}`}
                            className="text-ink-muted hover:text-signal transition-colors"
                          >
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </details>
              )}

              <MarkdownRenderer content={post.content} />

              {/* End-of-article card */}
              <div className="mt-14 pt-8 border-t-2 border-ink flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Written by
                  </p>
                  <p className="font-editorial font-semibold text-xl text-ink mt-0.5">
                    {SITE.author}
                  </p>
                  <p className="text-sm text-ink-muted mt-0.5">
                    Founder at{" "}
                    <a
                      href={SITE.hudwardUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link"
                    >
                      Hudward
                    </a>{" "}
                    · building privacy-first smart glasses.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="neo-btn-secondary !py-2.5 !px-5 !text-sm self-start sm:self-auto"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-mint-dark" />
                      Copied URL
                    </>
                  ) : (
                    <>
                      <Link2 className="w-4 h-4" />
                      Share essay
                    </>
                  )}
                </button>
              </div>

              {/* Adjacent post navigation */}
              {(newer || older) && (
                <nav
                  aria-label="More essays"
                  className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {newer ? (
                    <Link
                      to={`/blog/${newer.slug}`}
                      className="neo-card-press !shadow-brutal-sm p-5 group"
                    >
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Newer essay
                      </span>
                      <p className="mt-2 font-editorial font-semibold text-lg leading-snug text-ink group-hover:text-signal-dark">
                        {newer.title}
                      </p>
                    </Link>
                  ) : (
                    <div className="hidden sm:block" />
                  )}

                  {older && (
                    <Link
                      to={`/blog/${older.slug}`}
                      className="neo-card-press !shadow-brutal-sm p-5 group sm:text-right"
                    >
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Older essay
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                      <p className="mt-2 font-editorial font-semibold text-lg leading-snug text-ink group-hover:text-signal-dark">
                        {older.title}
                      </p>
                    </Link>
                  )}
                </nav>
              )}
            </div>

            {/* Sticky desktop TOC */}
            {post.headings.length > 2 && (
              <aside className="hidden xl:block xl:col-span-4 sticky top-24">
                <div className="neo-card !shadow-brutal-sm p-5 bg-surface">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink pb-3 border-b-2 border-ink/10 flex items-center gap-2">
                    <List className="w-3.5 h-3.5 text-signal" />
                    On this page
                  </p>
                  <nav aria-label="Table of contents" className="mt-3">
                    <ul className="space-y-1.5 text-[13px] leading-snug">
                      {post.headings.map((heading) => {
                        const isCurrent = activeHeading === heading.id;
                        return (
                          <li key={heading.id}>
                            <a
                              href={`#${heading.id}`}
                              className={`block py-1 rounded-md transition-colors ${
                                heading.level === 3 ? "pl-5 pr-2" : "px-2"
                              } ${
                                isCurrent
                                  ? "bg-mint-soft font-semibold text-ink border-l-2 border-signal"
                                  : "text-ink-muted hover:text-ink hover:bg-stone-soft"
                              }`}
                            >
                              {heading.text}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                </div>
              </aside>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
