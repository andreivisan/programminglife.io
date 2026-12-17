import { useEffect } from "react";
import { ArrowUpRight, Check, Download, GraduationCap, MapPin } from "lucide-react";
import {
  COURSES,
  EDUCATION,
  EXPERIENCE,
  PROJECTS,
  RESUME_HIGHLIGHTS,
  RESUME_SKILLS,
  SITE,
  SOCIAL_LINKS,
} from "@/data/site";
import { SocialIcon } from "@/components/Icons";

export default function Resume() {
  useEffect(() => {
    document.title = `Resume — ${SITE.author} · ${SITE.name}`;
  }, []);

  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-paper">
      <div className="container max-w-6xl">
        {/* Header */}
        <header className="pb-10 border-b-2 border-ink flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="neo-kicker bg-mint-soft">Resume</span>
            <h1 className="mt-5 font-editorial font-medium text-5xl sm:text-6xl tracking-[-0.03em] leading-[0.98] text-ink">
              {SITE.author}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
              Founder of{" "}
              <a
                href={SITE.hudwardUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                Hudward
              </a>
              , building privacy-first smart glasses. Previously built systems at Swisscom, KPN, Adyen, and ING.
            </p>
          </div>

          <a
            href={SITE.resumePdfPath}
            download={SITE.resumePdfFilename}
            className="neo-btn-primary self-start md:self-auto shrink-0"
          >
            <Download className="w-4 h-4" />
            Download Resume PDF
          </a>
        </header>

        {/* Main asymmetric grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Profile card */}
            <div className="neo-card p-6 bg-surface">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Profile
              </p>
              <h2 className="mt-2 font-editorial font-semibold text-3xl text-ink leading-tight">
                Smart Devices
              </h2>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-ink-muted">
                <MapPin className="w-4 h-4 text-signal" aria-hidden="true" />
                {SITE.location}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 font-display text-xs font-semibold px-3 py-1.5 rounded-full border-2 border-ink transition-colors ${
                      item.featured
                        ? "bg-ink-deep text-paper hover:bg-signal"
                        : "bg-paper text-ink hover:bg-mint-soft"
                    }`}
                  >
                    <SocialIcon id={item.id} className="w-3.5 h-3.5" />
                    {item.label}
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ))}
              </div>

              <a
                href={SITE.resumePdfPath}
                download={SITE.resumePdfFilename}
                className="mt-6 neo-btn-dark w-full !py-2.5 !text-xs uppercase tracking-[0.08em] font-mono"
              >
                <Download className="w-3.5 h-3.5" />
                Download Resume PDF
              </a>
            </div>

            {/* Highlights */}
            <div className="neo-card p-6 bg-signal-soft">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
                Highlights
              </p>
              <ul className="mt-4 space-y-3 text-sm text-ink-body leading-snug">
                {RESUME_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full border-[1.5px] border-ink bg-surface text-signal">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills */}
            <div className="neo-card p-6 bg-surface">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Skills
              </p>
              <div className="mt-4 space-y-4">
                {RESUME_SKILLS.map((category) => (
                  <div key={category.group}>
                    <p className="font-mono text-[11px] font-semibold text-ink mb-2">
                      {category.group}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {category.items.map((skill) => (
                        <span key={skill} className="neo-tag text-[11px]">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="neo-card p-6 bg-mint-soft">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-mint-dark" />
                Education
              </p>
              <h3 className="mt-3 font-editorial font-semibold text-xl text-ink leading-snug">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1.5 text-sm text-ink-body leading-relaxed">
                {EDUCATION.school}
              </p>
              <p className="mt-2 font-mono text-xs text-ink-muted">
                {EDUCATION.location} · {EDUCATION.year}
              </p>
            </div>
          </aside>

          {/* Right main column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Experience */}
            <section aria-labelledby="experience-heading" className="neo-card p-6 sm:p-8 bg-surface">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b-2 border-ink/15">
                <h2
                  id="experience-heading"
                  className="font-editorial font-semibold text-3xl text-ink tracking-tight"
                >
                  Experience
                </h2>
                <span className="font-mono text-xs text-ink-muted uppercase tracking-[0.12em]">
                  2011 — Present
                </span>
              </div>

              <div className="mt-6 space-y-6">
                {EXPERIENCE.map((item) => (
                  <article
                    key={`${item.company}-${item.period}`}
                    className={`rounded-xl border-2 border-ink p-5 sm:p-6 ${
                      item.current ? "bg-mint-soft" : "bg-paper"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <h3 className="font-editorial font-semibold text-2xl text-ink leading-tight flex flex-wrap items-center gap-2">
                          {item.href ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 hover:text-signal transition-colors"
                            >
                              {item.company}
                              <ArrowUpRight className="w-4 h-4" />
                            </a>
                          ) : (
                            item.company
                          )}
                          {item.current && (
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full border-[1.5px] border-ink bg-mint text-ink-deep">
                              Current
                            </span>
                          )}
                        </h3>
                        <p className="font-display font-medium text-sm text-ink-body mt-0.5">
                          {item.role}
                        </p>
                      </div>

                      <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full border-[1.5px] border-ink bg-surface text-ink self-start shrink-0">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-3 font-mono text-xs font-semibold text-ink bg-surface border border-ink/20 rounded-lg px-3 py-2 inline-block">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm text-ink-body leading-relaxed list-disc pl-5 marker:text-signal">
                      {item.details.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] px-2 py-0.5 rounded border border-ink/25 bg-surface text-ink-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <p className="mt-6 text-sm text-ink-muted">
                Earlier roles (2008–2011: OmniSource Technologies, Alten Group) and full
                details are available in the{" "}
                <a
                  href={SITE.resumePdfPath}
                  download={SITE.resumePdfFilename}
                  className="editorial-link"
                >
                  downloadable PDF
                </a>
                .
              </p>
            </section>

            {/* Projects */}
            <section aria-labelledby="projects-heading" className="neo-card p-6 sm:p-8 bg-surface">
              <h2
                id="projects-heading"
                className="font-editorial font-semibold text-3xl text-ink tracking-tight pb-5 border-b-2 border-ink/15"
              >
                Projects &amp; Published Courses
              </h2>

              <div className="mt-6 space-y-6">
                {PROJECTS.map((project) => (
                  <div
                    key={project.title}
                    className="rounded-xl border-2 border-ink bg-paper p-5 sm:p-6"
                  >
                    <h3 className="font-editorial font-semibold text-xl sm:text-2xl text-ink">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-ink-muted">{project.meta}</p>
                    <ul className="mt-3 space-y-1.5 text-sm text-ink-body leading-relaxed list-disc pl-5 marker:text-signal">
                      {project.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-semibold editorial-link"
                    >
                      {project.linkLabel}
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                ))}

                {/* Apress / Springer Link courses */}
                <div className="rounded-xl border-2 border-ink bg-mint-soft p-5 sm:p-6">
                  <h3 className="font-editorial font-semibold text-xl sm:text-2xl text-ink">
                    Apress / Springer Link Courses
                  </h3>
                  <p className="mt-1 font-mono text-xs text-ink-muted">
                    3-part iPad Pro + Raspberry Pi 4 series
                  </p>
                  <ul className="mt-4 space-y-3">
                    {COURSES.map((course) => (
                      <li key={course.doi}>
                        <a
                          href={course.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-start justify-between gap-3 rounded-lg border-2 border-ink bg-surface px-4 py-3 hover:bg-signal-soft transition-colors"
                        >
                          <span>
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-signal-dark">
                              {course.part} · {course.category}
                            </span>
                            <span className="block font-display text-sm font-semibold text-ink mt-0.5">
                              {course.title}
                            </span>
                          </span>
                          <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-ink group-hover:text-signal" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
