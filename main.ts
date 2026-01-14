// Script to crawl WeChat Mini Program docs into /docs as markdown (Deno).
// Dependencies: npm:jsdom npm:turndown npm:turndown-plugin-gfm

import * as path from "jsr:@std/path@1";
import { JSDOM } from "npm:jsdom";
import TurndownService from "npm:turndown";
import turndownPluginGfm from "npm:turndown-plugin-gfm";

type Section = {
  name: string;
  url: string;
  basePath: string;
};

type CrawlOptions = {
  outputDir: string;
  concurrency: number;
  delayMs: number;
  retry: number;
  retryDelayMs: number;
  sections: Set<string> | null;
};

const ORIGIN = "https://developers.weixin.qq.com";
const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

const SECTION_URLS: Array<{ name: string; url: string }> = [
  { name: "framework", url: `${ORIGIN}/miniprogram/dev/framework/` },
  { name: "reference", url: `${ORIGIN}/miniprogram/dev/reference/` },
  { name: "component", url: `${ORIGIN}/miniprogram/dev/component/` },
  { name: "api", url: `${ORIGIN}/miniprogram/dev/api/` },
  { name: "server-api", url: `${ORIGIN}/miniprogram/dev/server/API/` },
];

const DEFAULT_OPTIONS: CrawlOptions = {
  outputDir: "docs",
  concurrency: 4,
  delayMs: 200,
  retry: 3,
  retryDelayMs: 500,
  sections: null,
};

const turndownService = createTurndownService();

async function main() {
  const options = parseArgs(Deno.args);
  const outputRoot = path.resolve(Deno.cwd(), options.outputDir);
  await Deno.mkdir(outputRoot, { recursive: true });

  const sections = SECTION_URLS.map((section) => {
    const basePath = new URL(section.url).pathname;
    return { ...section, basePath };
  }).filter((section) => {
    if (!options.sections) return true;
    return options.sections.has(section.name);
  });

  if (!sections.length) {
    throw new Error("No matching sections found to crawl.");
  }

  for (const section of sections) {
    console.log(`\n==> Crawling section: ${section.name} (${section.url})`);
    await crawlSection(section, options, outputRoot);
  }
}

async function crawlSection(
  section: Section,
  options: CrawlOptions,
  outputRoot: string
) {
  const queue: string[] = [];
  const seen = new Set<string>();
  const startUrl = normalizeUrl(section.url).toString();
  queue.push(startUrl);
  seen.add(startUrl);

  let processed = 0;
  let saved = 0;

  while (queue.length) {
    const batch = queue.splice(0, options.concurrency);
    const results = await Promise.all(
      batch.map(async (url) => {
        const { links, wrote } = await processPage(
          section,
          url,
          options,
          outputRoot
        );
        if (wrote) saved += 1;
        processed += 1;
        return links;
      })
    );

    for (const links of results) {
      for (const link of links) {
        const normalized = normalizeUrl(link).toString();
        if (!withinBasePath(normalized, section.basePath)) continue;
        if (seen.has(normalized)) continue;
        seen.add(normalized);
        queue.push(normalized);
      }
    }

    if (options.delayMs > 0) {
      await sleep(options.delayMs);
    }
    console.log(
      `Processed ${processed} pages, queued ${queue.length}, saved ${saved}`
    );
  }
}

async function processPage(
  section: Section,
  pageUrl: string,
  options: CrawlOptions,
  outputRoot: string
): Promise<{ links: string[]; wrote: boolean }> {
  const html = await fetchWithRetry(pageUrl, options.retry, options.retryDelayMs);
  if (!html) {
    console.warn(`Skipping (failed fetch): ${pageUrl}`);
    return { links: [], wrote: false };
  }

  const dom = new JSDOM(html);
  const document = dom.window.document;

  const links = extractSidebarLinks(document, pageUrl);

  const docContent = document.querySelector("#docContent");
  if (!docContent) {
    console.warn(`No #docContent found: ${pageUrl}`);
    dom.window.close();
    return { links, wrote: false };
  }

  // Remove translation widget or other non-content elements.
  docContent.querySelectorAll(".fixed-translate").forEach((el) => el.remove());

  const breadcrumb = extractBreadcrumb(docContent);
  const title = extractTitle(docContent);

  const breadcrumbEl = docContent.querySelector(".Breadcrumb");
  if (breadcrumbEl) breadcrumbEl.remove();

  absolutizeContentLinks(docContent, pageUrl);

  const markdownBody = normalizeMarkdown(
    turndownService.turndown(docContent.innerHTML)
  );
  const frontmatter = buildFrontmatter(pageUrl, title, breadcrumb);
  const finalMarkdown = `${frontmatter}\n${markdownBody}`;

  const outputPath = urlToOutputPath(section, pageUrl, outputRoot);
  await Deno.mkdir(path.dirname(outputPath), { recursive: true });
  await Deno.writeTextFile(outputPath, finalMarkdown);

  dom.window.close();
  return { links, wrote: true };
}

function extractSidebarLinks(document: Document, pageUrl: string): string[] {
  const sidebar =
    document.querySelector("aside.sidebar") ??
    document.querySelector(".TreeNavigation");
  if (!sidebar) return [];

  const links = new Set<string>();
  sidebar.querySelectorAll("a[href]").forEach((anchor) => {
    const href = anchor.getAttribute("href");
    if (!href) return;
    if (href.startsWith("#")) return;
    if (href.startsWith("javascript:")) return;
    const resolved = new URL(href, pageUrl).toString();
    if (new URL(resolved).origin !== ORIGIN) return;
    links.add(resolved);
  });

  return Array.from(links);
}

function extractBreadcrumb(root: Element): string {
  const parts = Array.from(
    root.querySelectorAll(".Breadcrumb .breadcrumb-inner")
  )
    .map((el) => (el.textContent || "").trim())
    .filter(Boolean);
  return parts.join(" / ");
}

function extractTitle(root: Element): string {
  const h1 = root.querySelector("h1");
  return h1 ? (h1.textContent || "").trim() : "";
}

function absolutizeContentLinks(root: Element, pageUrl: string) {
  root.querySelectorAll("a[href]").forEach((anchor) => {
    const href = anchor.getAttribute("href");
    if (!href) return;
    if (
      href.startsWith("#") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("javascript:")
    ) {
      return;
    }
    try {
      const resolved = new URL(href, pageUrl).toString();
      anchor.setAttribute("href", resolved);
    } catch {
      // Ignore malformed URLs.
    }
  });

  root.querySelectorAll("img[src], video[src], source[src]").forEach((node) => {
    const src = node.getAttribute("src");
    if (!src) return;
    if (src.startsWith("data:")) return;
    try {
      const resolved = new URL(src, pageUrl).toString();
      node.setAttribute("src", resolved);
    } catch {
      // Ignore malformed URLs.
    }
  });
}

function urlToOutputPath(
  section: Section,
  pageUrl: string,
  outputRoot: string
): string {
  const url = normalizeUrl(pageUrl);
  let rel = url.pathname.startsWith(section.basePath)
    ? url.pathname.slice(section.basePath.length)
    : url.pathname.replace(/^\/+/, "");

  if (!rel) rel = "index";
  if (rel.endsWith("/")) rel = `${rel}index`;

  if (rel.endsWith(".html")) {
    rel = rel.slice(0, -".html".length);
  }

  const safeRel = rel.replace(/\/+$/, "");
  return path.join(outputRoot, section.name, `${safeRel}.md`);
}

function normalizeUrl(raw: string): URL {
  const url = new URL(raw, ORIGIN);
  url.hash = "";
  url.search = "";
  if (url.pathname.endsWith("/index.html")) {
    url.pathname = url.pathname.replace(/\/index\.html$/, "/");
  }
  return url;
}

function withinBasePath(urlString: string, basePath: string): boolean {
  const url = new URL(urlString);
  return url.pathname.startsWith(basePath);
}

async function fetchWithRetry(
  url: string,
  attempts: number,
  delayMs: number
): Promise<string | null> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          "User-Agent": USER_AGENT,
          Accept: "text/html,application/xhtml+xml",
          "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
        },
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return await response.text();
    } catch (error) {
      lastError = error;
      await sleep(delayMs * Math.pow(2, i));
    }
  }
  console.warn(`Fetch failed for ${url}:`, lastError);
  return null;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function buildFrontmatter(
  sourceUrl: string,
  title: string,
  breadcrumb: string
): string {
  const lines = ["---", `source: ${sourceUrl}`];
  if (title) lines.push(`title: ${yamlString(title)}`);
  if (breadcrumb) lines.push(`breadcrumb: ${yamlString(breadcrumb)}`);
  lines.push("---");
  return lines.join("\n");
}

function yamlString(value: string): string {
  const escaped = value.replace(/"/g, '\\"');
  return `"${escaped}"`;
}

function normalizeMarkdown(markdown: string): string {
  return (
    markdown
      .replace(/\r\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim() + "\n"
  );
}

function createTurndownService() {
  const service = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
  });

  const gfm = turndownPluginGfm.gfm || turndownPluginGfm;
  service.use(gfm);

  const fencedCodeRule = {
    filter: (node: any) =>
      node.nodeName === "PRE" &&
      node.firstChild &&
      node.firstChild.nodeName === "CODE",
    replacement: (_content: string, node: any) => {
      const codeNode = node.firstChild;
      const className = [
        codeNode.getAttribute?.("class") || "",
        node.getAttribute?.("class") || "",
        node.parentNode?.getAttribute?.("class") || "",
      ]
        .filter(Boolean)
        .join(" ");
      const lang = extractLanguage(className);
      const code = codeNode.textContent || "";
      return `\n\n\`\`\`${lang}\n${code}\n\`\`\`\n\n`;
    },
  };
  (service as any).rules.array.unshift(fencedCodeRule);

  service.addRule("video", {
    filter: (node: any) => node.nodeName === "VIDEO",
    replacement: (_content: string, node: any) => {
      const src =
        node.getAttribute?.("src") ||
        node.querySelector?.("source")?.getAttribute?.("src") ||
        "";
      if (!src) return "";
      return `\n\n[Video](${src})\n\n`;
    },
  });

  service.addRule("lineBreak", {
    filter: "br",
    replacement: () => "  \n",
  });

  return service;
}

function extractLanguage(className: string): string {
  const match =
    className.match(/language-([a-z0-9+-]+)/i) ||
    className.match(/lang-([a-z0-9+-]+)/i);
  return match ? match[1].toLowerCase() : "";
}

function parseArgs(argv: string[]): CrawlOptions {
  const options = { ...DEFAULT_OPTIONS };
  const argMap = new Map<string, string>();

  for (const arg of argv) {
    if (!arg.startsWith("--")) continue;
    const [key, value] = arg.slice(2).split("=");
    argMap.set(key, value ?? "true");
  }

  if (argMap.has("output")) options.outputDir = String(argMap.get("output"));
  if (argMap.has("concurrency"))
    options.concurrency = Math.max(
      1,
      Number.parseInt(String(argMap.get("concurrency")), 10) || 1
    );
  if (argMap.has("delay"))
    options.delayMs = Math.max(
      0,
      Number.parseInt(String(argMap.get("delay")), 10) || 0
    );
  if (argMap.has("retry"))
    options.retry = Math.max(
      1,
      Number.parseInt(String(argMap.get("retry")), 10) || 1
    );
  if (argMap.has("retryDelay"))
    options.retryDelayMs = Math.max(
      0,
      Number.parseInt(String(argMap.get("retryDelay")), 10) || 0
    );
  if (argMap.has("sections")) {
    const raw = String(argMap.get("sections"));
    const selected = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    options.sections = selected.length ? new Set(selected) : null;
  }

  return options;
}

if (import.meta.main) {
  main().catch((error) => {
    console.error(error);
    Deno.exit(1);
  });
}
