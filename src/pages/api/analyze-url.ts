import type { APIRoute } from "astro";
import { analyzeUrl } from "@lib/analyzeUrl";

export const prerender = false;

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    if (!body || typeof body.url !== "string") {
      return json({ success: false, error: "A URL is required." }, 400);
    }

    const result = await analyzeUrl(body.url);
    return json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "The page could not be analyzed.";
    return json({ success: false, error: message }, 400);
  }
};
