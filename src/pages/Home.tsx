import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BookOpen, Download } from "lucide-react";
import { COURSES, SITE } from "@/data/site";
import { formatPostDate, getAllPosts } from "@/lib/posts";
import { SocialHub } from "@/components/SocialHub";
import { HudwardIcon } from "@/components/Icons";

export default function Home() {
  const allPosts = getAllPosts();
  const latestPosts = allPosts.slice(0, 4);

  useEffect(() => {
    document.title = `${SITE.name} — by ${SITE.author}`;
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-x-clip border-b-2 border-ink bg-paper">
        {/* Giant flat editorial watermark (zero gradients) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-10 sm:top-4 flex justify-center overflow-hidden"
        >
          <span className="font-editorial font-bold text-[22vw] xl:text-[17rem] leading-none tracking-[-0.04em] text-ink opacity-[0.03] whitespace-nowrap">
            {SITE.name}
          </span>
        </div>

        <div className="container relative z-10 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left editorial copy */}
            <div className="lg:col-span-7 xl:col-span-7 lg:pt-2">
              <div className="neo-kicker bg-mint-soft">
                <span className="w-2 h-2 rounded-full bg-signal inline-block" aria-hidden="true" />
                <span>
                  by {SITE.author} · {SITE.tagline}
                </span>
              </div>

              <h1 className="mt-6 font-editorial font-medium text-[2.75rem] sm:text-6xl xl:text-[4.5rem] leading-[1.03] tracking-[-0.03em] text-ink">
                I build systems that don’t break. Now I’m building{" "}
                <span className="font-editorial-italic font-medium underline decoration-signal decoration-[5px] sm:decoration-[7px] underline-offset-[5px] sm:underline-offset-[8px]">
                  smart glasses.
                </span>
              </h1>

              <div className="mt-8 space-y-4 text-base sm:text-lg leading-[1.7] text-ink-body max-w-2xl">
                <p>
                  Welcome to <strong className="font-semibold text-ink">{SITE.name}</strong> —{" "}
                  {SITE.author}’s corner of the internet.
                  For nearly two decades I built telco, banking, and payment systems at{" "}
                  <strong className="font-semibold text-ink">Swisscom</strong>,{" "}
                  <strong className="font-semibold text-ink">KPN</strong>,{" "}
                  <strong className="font-semibold text-ink">Adyen</strong>, and{" "}
                  <strong className="font-semibold text-ink">ING</strong> — including a POS app
                  moving <strong className="font-semibold text-ink">&gt;€40B a year</strong>.
                </p>
                <p>
                  Right now I’m building{" "}
                  <a
                    href={SITE.hudwardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link"
                  >
                    Hudward
                  </a>
                  , privacy-first smart glasses in stealth. I also keep a{" "}
                  <Link to="/blog" className="editorial-link">
                    blog
                  </Link>
                  , a{" "}
                  <Link to="/resume" className="editorial-link">
                    resume
                  </Link>{" "}
                  with decent numbers, and{" "}
                  <Link to="/#courses" className="editorial-link">
                    three published Apress courses
                  </Link>{" "}
                  I recorded on an iPad Pro and a Raspberry Pi.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link to="/blog" className="neo-btn-primary">
                  Read the blog
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/resume" className="neo-btn-secondary">
                  View resume
                </Link>
                <a
                  href={SITE.resumePdfPath}
                  download={SITE.resumePdfFilename}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted hover:text-ink underline underline-offset-4 px-2 py-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  Resume PDF
                </a>
              </div>

              <div className="mt-10 pt-6 border-t-2 border-ink/15 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Previously at
                </span>
                {["Swisscom", "KPN", "Adyen", "ING Bank"].map((company) => (
                  <span
                    key={company}
                    className="font-display font-semibold text-sm text-ink px-2.5 py-0.5 rounded-md bg-stone-soft border border-ink/15"
                  >
                    {company}
                  </span>
                ))}
              </div>
            </div>

            {/* Right column: zaradarz-inspired tactile socials & links hub */}
            <div className="lg:col-span-5 xl:col-span-5 max-w-md w-full mx-auto lg:max-w-none">
              <SocialHub />
            </div>
          </div>
        </div>
      </section>

      {/* Hudward Spotlight — Dark ink contrast band */}
      <section className="py-16 sm:py-24 bg-ink-deep text-paper border-b-2 border-ink">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] px-3 py-1 rounded-full border-2 border-mint bg-ink text-mint">
                <span className="w-2 h-2 rounded-full bg-mint inline-block" aria-hidden="true" />
                Stealth Mode · Patent Pending
              </span>

              <h2 className="mt-6 font-editorial font-medium text-4xl sm:text-5xl xl:text-6xl tracking-[-0.03em] leading-[1.0] text-paper">
                Hudward — perception that stays{" "}
                <span className="font-editorial-italic text-mint">yours.</span>
              </h2>

              <p className="mt-6 text-base sm:text-lg leading-[1.7] text-paper/80 max-w-xl">
                I’m building privacy-first smart glasses: a new kind of perception device that
                understands the world for you and keeps what it sees to itself. Hardware,
                firmware, and software — shipped end-to-end. On-device intelligence, no cloud
                by default. The details stay under wraps while the patent is reviewed.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={SITE.hudwardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn-inverted"
                >
                  Visit hudward.com
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <span className="font-mono text-xs text-paper/60 uppercase tracking-[0.12em]">
                  Founder · 2025 — Present
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border-2 border-paper rounded-2xl bg-ink shadow-brutal-mint overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3.5 border-b-2 border-paper/20">
                  <div className="flex items-center gap-2.5">
                    <HudwardIcon className="w-6 h-5 text-paper" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-paper">
                      hudward / status
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 rounded bg-paper/10 text-paper/80">
                    Read-only
                  </span>
                </div>

                <dl className="divide-y divide-paper/15 font-mono text-xs sm:text-sm">
                  {[
                    ["device", "privacy-first smart glasses", "text-paper"],
                    ["inference", "on-device", "text-mint"],
                    ["cloud", "off by default", "text-paper/80"],
                    ["patent", "pending review", "text-paper"],
                    ["engineering", "hardware + firmware + software", "text-paper/80"],
                    ["stage", "stealth", "text-signal"],
                  ].map(([key, value, color]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between gap-4 px-5 py-3.5"
                    >
                      <dt className="text-paper/55">{key}</dt>
                      <dd className={`font-medium text-right ${color}`}>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Writing */}
      <section className="py-16 sm:py-24 bg-paper border-b-2 border-ink">
        <div className="container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <span className="neo-kicker bg-signal-soft">The Blog</span>
              <h2 className="mt-4 font-editorial font-medium text-4xl sm:text-5xl tracking-[-0.025em] leading-[1.02] text-ink">
                {SITE.blogTitle}
              </h2>
              <p className="mt-3 text-base text-ink-muted max-w-xl">
                Markdown essays on software craftsmanship, focus, and building things that
                last. Quality over weekly LinkedIn slop.
              </p>
            </div>
            <Link to="/blog" className="neo-btn-secondary self-start sm:self-auto">
              All {allPosts.length} posts
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {latestPosts.map((post, idx) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="neo-card-press group p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full border-2 border-ink bg-mint-soft text-ink-deep">
                      Essay {String(allPosts.length - idx).padStart(2, "0")}
                    </span>
                    <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="mt-5 font-editorial font-semibold text-2xl sm:text-[1.85rem] leading-[1.15] tracking-[-0.02em] text-ink group-hover:text-signal-dark transition-colors">
                    {post.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-muted">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t-2 border-ink/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="neo-tag">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-ink group-hover:text-signal transition-colors">
                    Read essay
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Authored Courses */}
      <section id="courses" className="scroll-mt-20 py-16 sm:py-24 bg-mint-soft border-b-2 border-ink">
        <div className="container">
          <div className="max-w-2xl mb-12">
            <span className="neo-kicker bg-surface">
              <BookOpen className="w-3.5 h-3.5" />
              Published Author · Apress / Springer Link
            </span>
            <h2 className="mt-4 font-editorial font-medium text-4xl sm:text-5xl tracking-[-0.025em] leading-[1.02] text-ink">
              Three courses I authored.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-ink-body leading-relaxed">
              A complete three-part full-stack video series built using only an{" "}
              <strong className="font-semibold text-ink">iPad Pro</strong> and a{" "}
              <strong className="font-semibold text-ink">Raspberry Pi 4</strong> — because
              the cleanest way to prove you know a stack is to ditch the laptop.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {COURSES.map((course) => (
              <a
                key={course.doi}
                href={course.href}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-card-press group overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`px-6 py-4 border-b-2 border-ink flex items-center justify-between ${course.accentBg} ${course.accentText}`}
                  >
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em]">
                      {course.part} · {course.category}
                    </span>
                    <span className="font-mono text-[11px] opacity-90">
                      Apress
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="font-editorial font-semibold text-xl sm:text-2xl leading-[1.2] tracking-[-0.015em] text-ink group-hover:text-signal-dark transition-colors">
                      {course.title}
                    </h3>
                    <p className="mt-3.5 text-sm leading-relaxed text-ink-muted">
                      {course.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t-2 border-ink/10 flex flex-col gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {course.tags.map((tag) => (
                      <span key={tag} className="neo-tag text-[11px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between font-display text-sm font-semibold text-ink group-hover:text-signal transition-colors">
                    <span>View on Springer Link</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Snapshot CTA */}
      <section className="py-16 sm:py-20 bg-paper">
        <div className="container">
          <div className="neo-card bg-signal-soft p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="neo-kicker bg-surface">Resume</span>
              <h2 className="mt-4 font-editorial font-medium text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.05] text-ink">
                Want the full track record?
              </h2>
              <p className="mt-3 text-base text-ink-body leading-relaxed">
                Currently building smart devices at Hudward (2025–Present). Previously
                Swisscom, KPN, Adyen, and ING. Polyglot across Java, Python, Go, Rust, and
                TypeScript — plus Quantum CLI and a B.A. in Computer Science.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link to="/resume" className="neo-btn-dark">
                Open resume
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={SITE.resumePdfPath}
                download={SITE.resumePdfFilename}
                className="neo-btn-secondary"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
