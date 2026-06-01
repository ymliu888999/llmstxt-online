import type { APIRoute } from "astro";
import { listWaitlistSubmissions, renderWaitlistText, type KVNamespaceLike } from "@lib/waitlist";

export const prerender = false;

function getRuntimeEnv(locals: App.Locals): Record<string, unknown> {
  const runtimeEnv = (locals as unknown as { runtime?: { env?: Record<string, unknown> } }).runtime?.env;
  return {
    ...import.meta.env,
    ...runtimeEnv
  };
}

function response(body: string, contentType: string, status = 200): Response {
  return new Response(body, {
    status,
    headers: {
      "content-type": contentType,
      "cache-control": "no-store"
    }
  });
}

export const GET: APIRoute = async ({ url, locals }) => {
  const env = getRuntimeEnv(locals);
  const kv = env.WAITLIST as KVNamespaceLike | undefined;
  const adminToken = typeof env.WAITLIST_ADMIN_TOKEN === "string" ? env.WAITLIST_ADMIN_TOKEN : "";
  const token = url.searchParams.get("token") || "";

  if (!kv) {
    return response(JSON.stringify({ success: false, error: "Waitlist storage is not configured yet." }), "application/json; charset=utf-8", 503);
  }

  if (!adminToken || token !== adminToken) {
    return response(JSON.stringify({ success: false, error: "Unauthorized." }), "application/json; charset=utf-8", 401);
  }

  const format = url.searchParams.get("format") || "json";
  const submissions = await listWaitlistSubmissions(kv);

  if (format === "txt") {
    return response(renderWaitlistText(submissions), "text/plain; charset=utf-8");
  }

  return response(JSON.stringify({ success: true, count: submissions.length, submissions }, null, 2), "application/json; charset=utf-8");
};
