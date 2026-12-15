import { ArrowUpRight } from "lucide-react";
import { SITE, SOCIAL_LINKS } from "@/data/site";
import { SocialIcon } from "./Icons";

/**
 * Editorial link-in-bio hub inspired by zaradarz.com's quick-icon row +
 * stacked rounded-pill buttons, framed in Brave-style flat neobrutalism.
 */
export function SocialHub() {
  return (
    <aside
      aria-label="Links and socials"
      className="neo-card overflow-hidden bg-surface"
    >
      {/* Top editorial bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b-2 border-ink bg-ink-deep text-paper">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
          Elsewhere · {String(SOCIAL_LINKS.length).padStart(2, "0")}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-mint">
          <span className="w-2 h-2 rounded-full bg-mint inline-block" aria-hidden="true" />
          Building
        </span>
      </div>

      <div className="p-5 sm:p-6">
        {/* Centered identity header + quick-tap logo row */}
        <div className="flex flex-col items-center text-center pb-5 border-b-2 border-dashed border-ink/20">
          <p className="font-editorial font-semibold text-2xl tracking-tight text-ink leading-tight">
            {SITE.author}
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Founder · Engineer · Author
          </p>

          {/* Centered quick icon strip */}
          <div className="mt-4 flex items-center justify-center gap-2.5" aria-label="Quick social icons">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                title={item.label}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border-2 border-ink bg-paper text-ink shadow-brutal-xs transition-all duration-150 hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-none hover:bg-mint-soft"
              >
                <SocialIcon id={item.id} className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Stacked tactile rounded-pill buttons */}
        <ul className="mt-5 flex flex-col gap-3">
          {SOCIAL_LINKS.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`neo-pill-link group ${
                  item.featured
                    ? "bg-ink-deep text-paper hover:bg-ink"
                    : `bg-surface text-ink ${item.hoverBg}`
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={`shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                      item.featured
                        ? "border-paper/25 bg-ink text-paper"
                        : `border-ink ${item.badgeBg}`
                    }`}
                  >
                    <SocialIcon
                      id={item.id}
                      className="w-4 h-4"
                      monoHudward={!item.featured}
                    />
                  </span>
                  <span className="min-w-0 flex flex-col">
                    <span className="flex items-center gap-2">
                      <span className="font-display font-semibold text-sm sm:text-[15px] leading-tight truncate">
                        {item.label}
                      </span>
                      {item.featured ? (
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] px-2 py-0.5 rounded-full bg-mint text-ink-deep leading-none">
                          Company
                        </span>
                      ) : (
                        <span className="font-mono text-[11px] text-ink-muted truncate hidden sm:inline">
                          {item.handle}
                        </span>
                      )}
                    </span>
                    <span
                      className={`text-xs truncate mt-0.5 ${
                        item.featured ? "text-paper/75" : "text-ink-muted"
                      }`}
                    >
                      {item.note}
                    </span>
                  </span>
                </span>

                <span
                  className={`shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors duration-150 ${
                    item.featured
                      ? "border-paper/30 text-paper group-hover:bg-signal group-hover:border-signal"
                      : "border-ink bg-paper text-ink group-hover:bg-ink-deep group-hover:text-paper"
                  }`}
                >
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
