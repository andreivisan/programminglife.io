import { isValidElement, useState, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { ArrowUpRight, Check, Copy, Hash } from "lucide-react";
import { slugifyHeading } from "@/lib/posts";

function extractNodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractNodeText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractNodeText(node.props.children);
  }
  return "";
}

function CodeBlock({ children }: { children?: ReactNode }) {
  const [copied, setCopied] = useState(false);

  let language = "code";
  if (isValidElement<{ className?: string }>(children)) {
    const className = children.props.className ?? "";
    const match = className.match(/language-([a-zA-Z0-9_-]+)/);
    if (match) language = match[1];
  }

  const rawCode = extractNodeText(children).replace(/\n$/, "");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable.
    }
  };

  return (
    <div className="my-8 rounded-2xl border-2 border-ink bg-ink-deep text-paper shadow-brutal-md overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-paper/15 bg-ink">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-signal" />
            <span className="w-2.5 h-2.5 rounded-full bg-paper" />
            <span className="w-2.5 h-2.5 rounded-full bg-mint" />
          </span>
          <span className="ml-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-paper/75">
            {language}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code to clipboard"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] px-2.5 py-1 rounded-md border border-paper/25 text-paper/85 hover:bg-paper hover:text-ink-deep transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-mint" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy
            </>
          )}
        </button>
      </div>

      <pre className="p-5 overflow-x-auto font-mono text-[13.5px] leading-[1.65] text-paper [&_code]:bg-transparent [&_code]:border-0 [&_code]:p-0 [&_code]:rounded-none [&_code]:text-inherit [&_code]:text-[13.5px] [&_code]:font-normal">
        {children}
      </pre>
    </div>
  );
}

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const seenCounts = new Map<string, number>();

  const nextHeadingId = (children: ReactNode): string => {
    const text = extractNodeText(children).trim();
    const base = slugifyHeading(text) || "section";
    const count = seenCounts.get(base) ?? 0;
    seenCounts.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  const renderSectionHeading = (children: ReactNode) => {
    const id = nextHeadingId(children);
    return (
      <h2
        id={id}
        className="group scroll-mt-24 mt-12 mb-4 pt-8 border-t-2 border-ink/15 font-editorial font-semibold text-2xl sm:text-[2rem] leading-[1.18] tracking-[-0.02em] text-ink flex items-start justify-between gap-3"
      >
        <span>{children}</span>
        <a
          href={`#${id}`}
          aria-label={`Link to section ${extractNodeText(children)}`}
          className="shrink-0 mt-1.5 opacity-0 group-hover:opacity-100 focus:opacity-100 text-ink-subtle hover:text-signal transition-opacity"
        >
          <Hash className="w-5 h-5" />
        </a>
      </h2>
    );
  };

  const components: Components = {
    // Normalize any in-body `#` heading to h2 so the page keeps a single semantic h1.
    h1: ({ children }) => renderSectionHeading(children),
    h2: ({ children }) => renderSectionHeading(children),
    h3: ({ children }) => {
      const id = nextHeadingId(children);
      return (
        <h3
          id={id}
          className="group scroll-mt-24 mt-9 mb-3 font-editorial font-semibold text-xl sm:text-2xl leading-[1.25] tracking-[-0.015em] text-ink flex items-start justify-between gap-2"
        >
          <span>{children}</span>
          <a
            href={`#${id}`}
            aria-label={`Link to section ${extractNodeText(children)}`}
            className="shrink-0 mt-1 opacity-0 group-hover:opacity-100 focus:opacity-100 text-ink-subtle hover:text-signal transition-opacity"
          >
            <Hash className="w-4 h-4" />
          </a>
        </h3>
      );
    },
    h4: ({ children }) => (
      <h4 className="mt-7 mb-2 font-display font-semibold text-base sm:text-lg text-ink">
        {children}
      </h4>
    ),
    p: ({ children }) => (
      <p className="my-5 text-[17px] sm:text-[18px] leading-[1.82] text-ink-body">
        {children}
      </p>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-ink">{children}</strong>
    ),
    em: ({ children }) => <em className="italic text-ink">{children}</em>,
    a: ({ href = "", children }) => {
      const isExternal = /^https?:\/\//i.test(href);
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="editorial-link inline break-words"
        >
          {children}
          {isExternal && (
            <ArrowUpRight className="w-3.5 h-3.5 inline-block align-[-0.12em] ml-0.5 text-signal" />
          )}
        </a>
      );
    },
    blockquote: ({ children }) => (
      <blockquote className="my-8 rounded-r-2xl rounded-l-sm border-2 border-ink border-l-[6px] border-l-signal bg-surface shadow-brutal-sm px-6 py-4">
        {children}
      </blockquote>
    ),
    ul: ({ children }) => (
      <ul className="my-6 space-y-2.5 pl-6 list-disc marker:text-signal text-[17px] sm:text-[18px] leading-[1.75] text-ink-body">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="my-6 space-y-3 pl-6 list-decimal marker:font-mono marker:font-semibold marker:text-signal text-[17px] sm:text-[18px] leading-[1.75] text-ink-body">
        {children}
      </ol>
    ),
    li: ({ children }) => <li className="pl-1 [&_p]:my-2">{children}</li>,
    pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
    code: ({ className, children, ...props }) => (
      <code
        className={`font-mono text-[0.87em] font-medium px-1.5 py-0.5 rounded-md border border-ink/20 bg-stone-soft text-signal-dark ${className ?? ""}`}
        {...props}
      >
        {children}
      </code>
    ),
    hr: () => <hr className="my-12 border-0 border-t-2 border-ink" />,
    img: ({ src, alt }) => (
      <figure className="my-8">
        <div className="overflow-hidden rounded-2xl border-2 border-ink shadow-brutal-md bg-surface">
          <img
            src={src}
            alt={alt ?? ""}
            loading="lazy"
            className="w-full h-auto block"
          />
        </div>
        {alt && (
          <figcaption className="mt-2.5 text-center font-mono text-xs text-ink-muted">
            {alt}
          </figcaption>
        )}
      </figure>
    ),
    table: ({ children }) => (
      <div className="my-8 overflow-x-auto rounded-2xl border-2 border-ink shadow-brutal-sm bg-surface">
        <table className="w-full border-collapse text-left text-sm sm:text-base">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="bg-ink-deep text-paper font-display font-semibold">
        {children}
      </thead>
    ),
    tbody: ({ children }) => (
      <tbody className="divide-y divide-ink/15">{children}</tbody>
    ),
    tr: ({ children }) => <tr className="even:bg-stone-soft/60">{children}</tr>,
    th: ({ children }) => (
      <th className="px-4 py-3 text-xs sm:text-sm uppercase tracking-[0.08em] font-mono">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="px-4 py-3 text-ink-body align-top">{children}</td>
    ),
    input: ({ type, checked }) => {
      if (type === "checkbox") {
        return (
          <input
            type="checkbox"
            checked={Boolean(checked)}
            readOnly
            className="mr-2 h-4 w-4 accent-signal align-middle rounded border-2 border-ink"
          />
        );
      }
      return null;
    },
  };

  return (
    <div className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
