import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE } from "@/data/site";
import { BrandMark } from "./Icons";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Blog", to: "/blog" },
  { label: "Courses", to: "/#courses" },
  { label: "Resume", to: "/resume" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);

  const isActive = (to: string) => {
    if (to === "/") return pathname === "/" && hash !== "#courses";
    if (to === "/#courses") return pathname === "/" && hash === "#courses";
    if (to === "/blog") return pathname === "/blog" || pathname.startsWith("/blog/");
    return pathname === to;
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-paper border-b-2 border-ink">
      <div className="container">
        <div className="flex items-center justify-between h-[68px] gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 group focus-visible:rounded-lg"
            aria-label="programminglife by Andrei Visan — Home"
          >
            <BrandMark className="w-8 h-8 transition-transform duration-150 group-hover:translate-x-[1px] group-hover:translate-y-[1px]" />
            <span className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2 leading-none">
              <span className="font-editorial font-semibold text-xl sm:text-2xl tracking-tight text-ink">
                {SITE.name}
                <span className="text-signal">.</span>
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-ink-muted mt-0.5 sm:mt-0">
                by {SITE.author}
              </span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1.5" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`font-display text-sm font-semibold px-3.5 py-2 rounded-full border-2 transition-colors duration-150 ${
                    active
                      ? "border-ink bg-mint text-ink-deep"
                      : "border-transparent text-ink hover:border-ink hover:bg-surface"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={SITE.hudwardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 neo-btn-dark !py-2 !px-4 !text-sm"
            >
              <span className="w-2 h-2 rounded-full bg-mint inline-block" aria-hidden="true" />
              Hudward
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border-2 border-ink bg-surface text-ink shadow-brutal-xs active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="md:hidden border-t-2 border-ink bg-surface px-5 py-4"
        >
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`font-display font-semibold text-base px-4 py-2.5 rounded-xl border-2 transition-colors ${
                    active
                      ? "border-ink bg-mint text-ink-deep"
                      : "border-ink/15 bg-paper text-ink hover:border-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={SITE.hudwardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 neo-btn-dark w-full justify-between !py-3 !px-4"
            >
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-mint inline-block" aria-hidden="true" />
                Hudward — hudward.com
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
