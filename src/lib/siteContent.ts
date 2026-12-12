const PAGES = [
  "/",
  "/about",
  "/skills",
  "/experience",
  "/products",
  "/templates",
  "/library",
  "/projects",
  "/services",
  "/blog",
  "/contact",
];

const MAX_CHARS = 6000; // keep small, Ollama context is limited
const TTL = 1000 * 60 * 60; // refresh every 1 hour

let cache: { text: string; at: number } | null = null;

function htmlToText(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function getSiteContent(origin: string): Promise<string> {
  if (cache && Date.now() - cache.at < TTL) return cache.text;

  const parts = await Promise.all(
    PAGES.map(async (path) => {
      try {
        const res = await fetch(origin + path, { cache: "no-store" });
        if (!res.ok) return "";
        const text = htmlToText(await res.text());
        return `[${path}] ${text}`;
      } catch {
        return "";
      }
    }),
  );

  const text = parts.filter(Boolean).join("\n").slice(0, MAX_CHARS);
  cache = { text, at: Date.now() };
  return text;
}
