import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface NotFoundProps {
  title?: string;
  message?: string;
}

export default function NotFound({
  title = "Nothing here.",
  message = "This page doesn’t exist. Maybe you were looking for the blog or the resume.",
}: NotFoundProps) {
  return (
    <section className="py-24 sm:py-32 bg-paper">
      <div className="container max-w-2xl text-center">
        <div className="neo-card p-10 sm:p-14 bg-surface">
          <span className="neo-kicker bg-signal text-white">404</span>
          <h1 className="mt-6 font-editorial font-medium text-5xl sm:text-6xl tracking-[-0.03em] text-ink">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
            {message}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/" className="neo-btn-primary">
              <ArrowLeft className="w-4 h-4" />
              Back home
            </Link>
            <Link to="/blog" className="neo-btn-secondary">
              Read the blog
            </Link>
            <Link to="/resume" className="neo-btn-secondary">
              Resume
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
