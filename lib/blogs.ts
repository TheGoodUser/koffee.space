export interface BlogPostMeta {
  slug: string;
  title: string;
  date?: string;
  excerpt?: string;
}

export interface BlogPost extends BlogPostMeta {
  html: string;
}

function getHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

function parseFrontmatter(raw: string, fallbackSlug: string) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return {
      title: fallbackSlug.replace(/-/g, " "),
      date: undefined,
      excerpt: undefined,
      body: raw,
    };
  }

  const metaBlock = match[1];
  const body = match[2];
  const getField = (key: string) => {
    const line = metaBlock.match(new RegExp(`^${key}:\\s*(.+)$`, "m"));
    return line ? line[1].replace(/^["']|["']$/g, "").trim() : undefined;
  };

  return {
    title: getField("title") || fallbackSlug.replace(/-/g, " "),
    date: getField("date"),
    excerpt: getField("excerpt"),
    body,
  };
}

function markdownToHtml(md: string): string {
  const escape = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const formatInline = (s: string) =>
    escape(s)
      .replace(
        /!\[([^\]]*)\]\((https?:\/\/[^\s)]+\.(?:mp4|webm))\)/gi,
        '<video src="$2" controls class="my-5 w-full rounded-lg border-2 border-[#111]"></video>'
      )
      .replace(
        /!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g,
        '<img src="$2" alt="$1" class="my-5 w-full rounded-lg border-2 border-[#111] object-cover" />'
      )
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/`([^`]+)`/g, '<code class="rounded bg-[#f3efe6] px-1.5 py-0.5 font-mono text-sm text-[#111]">$1</code>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="underline text-[#E11D48] font-medium">$1</a>');

  const lines = md.split(/\r?\n/);
  const out: string[] = [];
  let inCode = false;
  let inMermaid = false;
  let mermaidLines: string[] = [];
  let inTable = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      if (inTable) {
        out.push("</tbody></table></div>");
        inTable = false;
      }
      if (!inCode && !inMermaid) {
        if (line.trim().toLowerCase() === "```mermaid") {
          inMermaid = true;
          mermaidLines = [];
        } else {
          inCode = true;
          out.push('<pre class="my-5 overflow-x-auto rounded-lg border-2 border-[#111] bg-[#16191D] p-4 font-mono text-sm text-[#F3F0E6]"><code>');
        }
      } else if (inMermaid) {
        inMermaid = false;
        const encoded = Buffer.from(mermaidLines.join("\n"), "utf8").toString("base64url");
        out.push(
          `<div class="my-6 overflow-x-auto rounded-lg border-2 border-[#111] bg-white p-4 text-center"><img src="https://mermaid.ink/svg/${encoded}" alt="Diagram" class="mx-auto max-w-full" /></div>`
        );
      } else {
        inCode = false;
        out.push("</code></pre>");
      }
      continue;
    }

    if (inMermaid) {
      mermaidLines.push(line);
      continue;
    }

    if (inCode) {
      out.push(escape(line) + "\n");
      continue;
    }

    const trimmed = line.trim();

    // Markdown table
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      const cells = trimmed.slice(1, -1).split("|").map((c) => c.trim());
      if (cells.every((c) => /^[-:]+$/.test(c))) {
        continue; // skip separator row
      }
      if (!inTable) {
        inTable = true;
        out.push('<div class="my-6 overflow-x-auto rounded-lg border-2 border-[#111]"><table class="w-full border-collapse text-left text-sm"><thead><tr class="border-b-2 border-[#111] bg-[#f3efe6]">');
        cells.forEach((c) => out.push(`<th class="p-3 font-bold">${formatInline(c)}</th>`));
        out.push("</tr></thead><tbody>");
      } else {
        out.push('<tr class="border-b border-[#e5d9c5] last:border-b-0">');
        cells.forEach((c) => out.push(`<td class="p-3">${formatInline(c)}</td>`));
        out.push("</tr>");
      }
      continue;
    } else if (inTable) {
      out.push("</tbody></table></div>");
      inTable = false;
    }

    if (!trimmed) continue;

    if (trimmed === "---") {
      out.push('<hr class="my-8 border-[#e5d9c5]" />');
    } else if (/^<video\b[^>]*>/i.test(trimmed)) {
      const srcMatch = trimmed.match(/src=["']([^"']+)["']/i);
      if (srcMatch) {
        out.push(
          `<video controls playsinline class="my-5 w-full rounded-lg border-2 border-[#111]" src="${srcMatch[1]}"></video>`
        );
      }
    } else if (/^<\/video>$/i.test(trimmed) || trimmed === "Your viewer can't play this video.") {
      continue;
    } else if (/^https?:\/\/(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]+/i.test(trimmed)) {
      const idMatch = trimmed.match(/(?:v=|youtu\.be\/)([\w-]+)/i);
      if (idMatch) {
        out.push(
          `<div class="my-5 aspect-video overflow-hidden rounded-lg border-2 border-[#111]"><iframe src="https://www.youtube.com/embed/${idMatch[1]}" title="YouTube video" class="h-full w-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`
        );
      }
    } else if (trimmed.startsWith("### ")) {
      out.push(`<h3 class="mt-6 mb-2 font-sans text-xl font-bold text-[#111]">${formatInline(trimmed.slice(4))}</h3>`);
    } else if (trimmed.startsWith("## ")) {
      out.push(`<h2 class="mt-8 mb-3 border-b border-[#e5d9c5] pb-1.5 font-sans text-2xl font-bold text-[#111]">${formatInline(trimmed.slice(3))}</h2>`);
    } else if (trimmed.startsWith("# ")) {
      out.push(`<h1 class="mt-2 mb-4 font-sans text-3xl font-extrabold text-[#111]">${formatInline(trimmed.slice(2))}</h1>`);
    } else if (trimmed.startsWith("- [ ] ") || trimmed.startsWith("- [x] ")) {
      const checked = trimmed.startsWith("- [x] ");
      out.push(
        `<div class="my-2 flex items-start gap-3"><span class="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-[#111] ${
          checked ? "bg-[#1F8F4E] text-white" : "bg-white"
        }">${
          checked
            ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg>'
            : ""
        }</span><span>${formatInline(trimmed.slice(6))}</span></div>`
      );
    } else if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      out.push(`<li class="ml-5 list-disc my-1.5 leading-relaxed">${formatInline(trimmed.slice(2))}</li>`);
    } else {
      out.push(`<p class="my-3.5 leading-relaxed text-[#2a2a2a]">${formatInline(trimmed)}</p>`);
    }
  }

  if (inTable) {
    out.push("</tbody></table></div>");
  }

  return out.join("\n");
}

function getRepoPath(): string | null {
  const raw = process.env.BLOGS_REPO_URL?.trim();
  if (!raw) return null;
  return raw
    .replace(/^https?:\/\/(www\.)?github\.com\//i, "")
    .replace(/\.git$/i, "")
    .replace(/^\/+|\/+$/g, "");
}

function formatDateShort(rawDate?: string): string {
  if (!rawDate) return "31 Dec 26";
  const parsed = new Date(rawDate);
  if (isNaN(parsed.getTime())) return rawDate;
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "2-digit",
  });
}

export async function getAllBlogs(): Promise<BlogPostMeta[]> {
  const repo = getRepoPath();
  if (!repo) return [];

  const res = await fetch(`https://api.github.com/repos/${repo}/contents`, {
    headers: getHeaders(),
    next: { revalidate: 60 },
  });

  if (!res.ok) return [];
  const files: Array<{ name: string; type: string }> = await res.json();

  const mdFiles = files.filter(
    (f) => f.type === "file" && f.name.endsWith(".md") && f.name.toLowerCase() !== "readme.md"
  );

  const posts = await Promise.all(
    mdFiles.map(async (f) => {
      const slug = f.name.replace(/\.md$/, "");
      const postRes = await fetch(
        `https://api.github.com/repos/${repo}/contents/${f.name}`,
        {
          headers: {
            ...getHeaders(),
            Accept: "application/vnd.github.raw+json",
          },
          next: { revalidate: 60 },
        }
      );
      if (!postRes.ok) {
        return { slug, title: slug.replace(/-/g, " "), date: "31 Dec 26", _ts: 0 };
      }
      const raw = await postRes.text();
      const parsed = parseFrontmatter(raw, slug);
      const ts = parsed.date ? new Date(parsed.date).getTime() || 0 : 0;
      return {
        slug,
        title: parsed.title,
        date: formatDateShort(parsed.date),
        excerpt: parsed.excerpt,
        _ts: ts,
      };
    })
  );

  return posts
    .sort((a, b) => b._ts - a._ts)
    .map(({ _ts, ...rest }) => rest);
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  const repo = getRepoPath();
  if (!repo) return null;

  const res = await fetch(
    `https://api.github.com/repos/${repo}/contents/${slug}.md`,
    {
      headers: {
        ...getHeaders(),
        Accept: "application/vnd.github.raw+json",
      },
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) return null;
  const raw = await res.text();
  const parsed = parseFrontmatter(raw, slug);

  return {
    slug,
    title: parsed.title,
    date: parsed.date,
    excerpt: parsed.excerpt,
    html: markdownToHtml(parsed.body),
  };
}
