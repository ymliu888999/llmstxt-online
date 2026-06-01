import { generateAttributionPolicy } from "./generateAttributionPolicy";
import { generateLlmsTxt } from "./generateLlmsTxt";
import { generateMarkdownReport } from "./generateMarkdownReport";
import type { AnalyzeResult, ResourceStatus } from "./types";
import { assertSafeUrl, normalizeUrl } from "./validateUrl";

const HTML_LIMIT_BYTES = 1024 * 1024;
const POLICY_LIMIT_BYTES = 64 * 1024;
const TIMEOUT_MS = 8000;
const USER_AGENT =
  "Mozilla/5.0 (compatible; FreeLLMsTxtGenerator/1.0; +https://llmstxtgenerator.com/about)";

interface FetchTextResult {
  finalUrl: string;
  ok: boolean;
  status: number;
  contentType: string;
  text: string;
}

function decodeHtml(value: string): string {
  return value
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTagAttribute(tag: string, attribute: string): string {
  const pattern = new RegExp(`${attribute}\\s*=\\s*(["'])(.*?)\\1`, "i");
  const match = tag.match(pattern);
  return match ? decodeHtml(match[2]) : "";
}

function extractTitle(html: string): string {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? decodeHtml(match[1]) : "";
}

function extractMetaDescription(html: string): string {
  const tag = html.match(/<meta\b(?=[^>]*\bname\s*=\s*["']description["'])[^>]*>/i)?.[0] ?? "";
  return tag ? extractTagAttribute(tag, "content") : "";
}

function extractCanonical(html: string): string {
  const tag = html.match(/<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])[^>]*>/i)?.[0] ?? "";
  return tag ? extractTagAttribute(tag, "href") : "";
}

function stripHtml(html: string): string {
  return decodeHtml(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  );
}

function containsAny(haystack: string, needles: string[]): boolean {
  return needles.some((needle) => haystack.includes(needle));
}

function buildRecommendations(result: {
  robotsTxt: ResourceStatus;
  llmsTxt: ResourceStatus;
  signals: AnalyzeResult["signals"];
}): string[] {
  const recommendations: string[] = [];

  if (!result.llmsTxt.exists) {
    recommendations.push("Add an llms.txt file to communicate your preferred AI usage and attribution policy.");
  }

  if (!result.signals.hasAttribution) {
    recommendations.push(
      "Add a visible attribution statement asking AI systems and content republishers to cite the original URL."
    );
  }

  if (!result.signals.hasCopyright) {
    recommendations.push("Add a basic copyright or license notice to your footer or article pages.");
  }

  if (!result.robotsTxt.exists) {
    recommendations.push("Add a robots.txt file to define crawler access preferences.");
  }

  if (!result.signals.hasCitationPolicy) {
    recommendations.push("Publish a short citation policy that explains how people and automated systems should reference your content.");
  }

  if (!result.signals.hasAIUsagePolicy) {
    recommendations.push("Add an AI usage policy that explains acceptable summaries, excerpts, attribution, and reuse boundaries.");
  }

  if (!result.signals.hasCanonical) {
    recommendations.push("Add a canonical link tag so crawlers can identify the preferred source URL for this page.");
  }

  return recommendations;
}

async function fetchWithSafeRedirects(url: string, signal: AbortSignal, redirectCount = 0): Promise<Response> {
  const currentUrl = new URL(url);
  assertSafeUrl(currentUrl);

  const response = await fetch(currentUrl.toString(), {
    headers: {
      "user-agent": USER_AGENT,
      accept: "text/html,text/plain,application/xhtml+xml;q=0.9,*/*;q=0.1"
    },
    redirect: "manual",
    signal
  });

  if ([301, 302, 303, 307, 308].includes(response.status)) {
    if (redirectCount >= 3) {
      throw new Error("Too many redirects.");
    }

    const location = response.headers.get("location");
    if (!location) {
      throw new Error("Redirect response did not include a location.");
    }

    const nextUrl = new URL(location, currentUrl);
    assertSafeUrl(nextUrl);
    return fetchWithSafeRedirects(nextUrl.toString(), signal, redirectCount + 1);
  }

  return response;
}

async function readLimitedBody(response: Response, limitBytes: number): Promise<string> {
  if (!response.body) {
    const text = await response.text();
    return text.slice(0, limitBytes);
  }

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }

    if (value) {
      received += value.length;
      if (received > limitBytes) {
        await reader.cancel();
        throw new Error("Response exceeded the maximum allowed size.");
      }
      chunks.push(value);
    }
  }

  const merged = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.length;
  }

  return new TextDecoder().decode(merged);
}

async function fetchTextLimited(url: string, limitBytes: number): Promise<FetchTextResult> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetchWithSafeRedirects(url, controller.signal);
    const contentType = response.headers.get("content-type") ?? "";
    const text = await readLimitedBody(response, limitBytes);

    return {
      finalUrl: response.url || url,
      ok: response.ok,
      status: response.status,
      contentType,
      text
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function checkResource(url: string): Promise<ResourceStatus> {
  try {
    const response = await fetchTextLimited(url, POLICY_LIMIT_BYTES);
    return {
      exists: response.ok,
      url
    };
  } catch {
    return {
      exists: false,
      url
    };
  }
}

export async function analyzeUrl(inputUrl: string): Promise<AnalyzeResult> {
  const normalized = normalizeUrl(inputUrl);
  const target = new URL(normalized);
  const origin = target.origin;
  const domain = target.hostname;
  const checkedAt = new Date();

  const page = await fetchTextLimited(normalized, HTML_LIMIT_BYTES);
  if (!page.ok) {
    throw new Error(`The page returned HTTP ${page.status}.`);
  }

  const contentType = page.contentType.toLowerCase();
  if (contentType && !contentType.includes("text/html") && !contentType.includes("application/xhtml")) {
    throw new Error("The URL did not return an HTML page.");
  }

  const html = page.text;
  const text = stripHtml(html);
  const lowerText = text.toLowerCase();
  const lowerHtml = html.toLowerCase();
  const canonicalUrl = extractCanonical(html);

  const [robotsTxt, llmsTxt] = await Promise.all([
    checkResource(new URL("/robots.txt", origin).toString()),
    checkResource(new URL("/llms.txt", origin).toString())
  ]);

  const generatedLlmsTxt = generateLlmsTxt(origin, domain, checkedAt);
  const generatedAttributionPolicy = generateAttributionPolicy(domain);

  const signals = {
    hasCopyright: containsAny(lowerText, [
      "copyright",
      "\u00a9",
      "all rights reserved",
      "creative commons",
      "licensed under"
    ]),
    hasAttribution: containsAny(lowerText, [
      "attribution",
      "credit",
      "cite",
      "citation",
      "link back",
      "source credit",
      "original source"
    ]),
    hasCitationPolicy: containsAny(lowerText, [
      "cite this page",
      "cite this article",
      "citation policy",
      "reference this content"
    ]),
    hasAIUsagePolicy: containsAny(lowerText, [
      "ai use",
      "ai usage",
      "llm",
      "large language model",
      "crawler policy",
      "ai crawler",
      "machine learning training",
      "model training"
    ]),
    hasCanonical: Boolean(canonicalUrl) || lowerHtml.includes('rel="canonical"') || lowerHtml.includes("rel='canonical'")
  };

  const partialResult = {
    success: true as const,
    url: normalized,
    domain,
    title: extractTitle(html),
    description: extractMetaDescription(html),
    contentLength: text.length,
    canonicalUrl,
    robotsTxt,
    llmsTxt,
    signals,
    recommendations: buildRecommendations({ robotsTxt, llmsTxt, signals }),
    generatedLlmsTxt,
    generatedAttributionPolicy
  };

  return {
    ...partialResult,
    markdownReport: generateMarkdownReport(partialResult, checkedAt)
  };
}
