export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  readTime: string;
  wordCount: number;
  content: string;
  headings: TocHeading[];
}

interface ParsedFrontmatter {
  meta: Record<string, string | string[] | boolean>;
  body: string;
}

function unquote(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

/** Browser-safe YAML frontmatter parser supporting strings, lists, inline arrays, and booleans. */
function parseFrontmatter(raw: string): ParsedFrontmatter {
  const normalized = raw.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const lines = normalized.split("\n");
  if ((lines[0] || "").trim() !== "---") {
    return { meta: {}, body: normalized };
  }

  let endIndex = -1;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === "---") {
      endIndex = i;
      break;
    }
  }

  if (endIndex === -1) {
    return { meta: {}, body: normalized };
  }

  const metaLines = lines.slice(1, endIndex);
  const body = lines.slice(endIndex + 1).join("\n").replace(/^\n+/, "");
  const meta: Record<string, string | string[] | boolean> = {};

  for (let i = 0; i < metaLines.length; i++) {
    const line = metaLines[i];
    if (!line.trim() || line.trim().startsWith("#")) continue;

    const match = line.match(/^([^:]+):\s*(.*)$/);
    if (!match) continue;

    const key = match[1].trim();
    const rawValue = (match[2] || "").trim();

    if (rawValue === "") {
      const items: string[] = [];
      while (i + 1 < metaLines.length) {
        const nextMatch = metaLines[i + 1].match(/^\s*-\s+(.*)$/);
        if (!nextMatch) break;
        i++;
        items.push(unquote(nextMatch[1]));
      }
      meta[key] = items;
      continue;
    }

    const inlineArray = rawValue.match(/^\[(.*)\]$/);
    if (inlineArray) {
      const inner = inlineArray[1].trim();
      meta[key] = inner
        ? inner
            .split(",")
            .map((entry) => unquote(entry))
            .filter(Boolean)
        : [];
      continue;
    }

    if (rawValue === "true") {
      meta[key] = true;
      continue;
    }
    if (rawValue === "false") {
      meta[key] = false;
      continue;
    }

    meta[key] = unquote(rawValue);
  }

  return { meta, body };
}

function stripMarkdownToPlainText(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_~]{1,3}/g, "")
    .replace(/^>\s?/gm, "")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

function firstH1(body: string): string | null {
  for (const line of body.split("\n")) {
    const match = line.match(/^\s*#\s+(.+?)\s*$/);
    if (match) return match[1].trim();
  }
  return null;
}

function stripLeadingDuplicateH1(body: string, title: string): string {
  const target = title.trim().toLowerCase();
  if (!target) return body;
  const lines = body.split("\n");
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const match = lines[i].match(/^\s*#\s+(.+?)\s*$/);
    if (match && match[1].trim().toLowerCase() === target) {
      return lines.slice(i + 1).join("\n").replace(/^\n+/, "");
    }
    break;
  }
  return body;
}

function deriveExcerpt(body: string, maxLen = 185): string {
  const buf: string[] = [];
  for (const line of body.split("\n")) {
    if (!line.trim()) {
      if (buf.length) break;
      continue;
    }
    if (line.trim().startsWith("#")) continue;
    buf.push(line);
  }
  const plain = stripMarkdownToPlainText(buf.join(" "));
  if (plain.length <= maxLen) return plain;
  const sliced = plain.slice(0, maxLen + 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced.slice(0, maxLen)).trim()}…`;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function extractHeadings(body: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const counts = new Map<string, number>();
  let inFence = false;

  for (const line of body.split("\n")) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = line.match(/^(#{1,3})\s+(.+?)\s*#*\s*$/);
    if (!match) continue;

    const rawLevel = match[1].length;
    const text = stripMarkdownToPlainText(match[2]);
    if (!text) continue;

    const base = slugifyHeading(text) || "section";
    const seen = counts.get(base) ?? 0;
    counts.set(base, seen + 1);
    const id = seen === 0 ? base : `${base}-${seen + 1}`;

    // In-body `#` headings are normalized to h2 so the page keeps a single semantic h1.
    headings.push({
      id,
      text,
      level: rawLevel <= 2 ? 2 : 3,
    });
  }

  return headings;
}

function computeReadingStats(body: string): { wordCount: number; readTime: string } {
  const plain = stripMarkdownToPlainText(body);
  const wordCount = plain ? plain.split(/\s+/).length : 0;
  const minutes = Math.max(1, Math.round(wordCount / 220));
  return { wordCount, readTime: `${minutes} min read` };
}

export function formatPostDate(isoDate: string): string {
  if (!isoDate) return "";
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return isoDate;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

const rawModules = import.meta.glob("../content/posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const ALL_POSTS: BlogPost[] = Object.entries(rawModules)
  .map(([filePath, raw]) => {
    const slug = filePath.split("/").pop()?.replace(/\.md$/, "") ?? "";
    const { meta, body } = parseFrontmatter(raw);
    if (meta.draft === true) return null;

    const title =
      (typeof meta.title === "string" && meta.title) || firstH1(body) || slug;
    const content = stripLeadingDuplicateH1(body, title);
    const date = typeof meta.date === "string" ? meta.date : "";
    const excerpt =
      (typeof meta.excerpt === "string" && meta.excerpt) || deriveExcerpt(content);
    const tags = Array.isArray(meta.tags)
      ? meta.tags.map((t) => String(t).trim()).filter(Boolean)
      : [];
    const stats = computeReadingStats(content);
    const readTime =
      typeof meta.readTime === "string" && meta.readTime
        ? meta.readTime
        : stats.readTime;

    return {
      slug,
      title,
      date,
      excerpt,
      tags,
      readTime,
      wordCount: stats.wordCount,
      content,
      headings: extractHeadings(content),
    } satisfies BlogPost;
  })
  .filter((post): post is BlogPost => post !== null)
  .sort((a, b) => b.date.localeCompare(a.date));

export function getAllPosts(): BlogPost[] {
  return ALL_POSTS;
}

export function getAllTags(): string[] {
  const tagSet = new Set<string>();
  for (const post of ALL_POSTS) {
    for (const tag of post.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return ALL_POSTS.find((post) => post.slug === slug);
}

export function getAdjacentPosts(slug: string): {
  newer: BlogPost | null;
  older: BlogPost | null;
} {
  const index = ALL_POSTS.findIndex((post) => post.slug === slug);
  if (index === -1) return { newer: null, older: null };
  return {
    newer: index > 0 ? ALL_POSTS[index - 1] : null,
    older: index < ALL_POSTS.length - 1 ? ALL_POSTS[index + 1] : null,
  };
}
