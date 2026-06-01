import type { APIRoute } from "astro";

const paths = [
  "/",
  "/llms-txt-generator",
  "/ai-attribution-policy-generator",
  "/ai-crawler-policy-generator",
  "/robots-txt-for-ai-crawlers",
  "/protect-blog-content-from-ai",
  "/ai-scraper-checklist",
  "/content-attribution-checker",
  "/ai-citation-policy-template",
  "/about",
  "/privacy",
  "/terms"
];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL("https://llmstxtgenerator.com");
  const urls = paths
    .map((path) => {
      const loc = new URL(path, base).toString();
      return `<url><loc>${loc}</loc></url>`;
    })
    .join("");

  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: {
      "content-type": "application/xml; charset=utf-8"
    }
  });
};
