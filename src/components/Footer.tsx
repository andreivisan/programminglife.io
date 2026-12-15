import { Link } from "react-router-dom";
import { SITE, SOCIAL_LINKS } from "@/data/site";
import { BrandMark, SocialIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-ink-deep text-paper">
      <div className="container py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-10 border-b border-paper/20">
          <div className="max-w-md">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="w-8 h-8 !bg-paper !text-ink-deep !border-paper !shadow-none" />
              <span className="font-editorial font-semibold text-2xl tracking-tight text-paper">
                {SITE.name}
                <span className="text-signal">.</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-paper/75 leading-relaxed">
              Personal site and engineering blog by{" "}
              <span className="text-paper font-medium">{SITE.author}</span>.
              In the end, we all just want to play.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-5">
            <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 font-display text-sm font-medium" aria-label="Footer">
              <Link to="/" className="text-paper/85 hover:text-mint transition-colors">
                Home
              </Link>
              <Link to="/blog" className="text-paper/85 hover:text-mint transition-colors">
                Blog
              </Link>
              <Link to="/#courses" className="text-paper/85 hover:text-mint transition-colors">
                Courses
              </Link>
              <Link to="/resume" className="text-paper/85 hover:text-mint transition-colors">
                Resume
              </Link>
            </nav>

            <div className="flex items-center gap-2.5" aria-label="Social links">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={`${item.label} — ${item.handle}`}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border-2 border-paper/80 bg-ink-deep text-paper transition-all duration-150 hover:bg-signal hover:border-signal hover:-translate-y-0.5"
                >
                  <SocialIcon id={item.id} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs text-paper/60">
          <span>
            © {new Date().getFullYear()} {SITE.domain} · {SITE.author}
          </span>
          <span>Zero gradients were used in the making of this site.</span>
        </div>
      </div>
    </footer>
  );
}
