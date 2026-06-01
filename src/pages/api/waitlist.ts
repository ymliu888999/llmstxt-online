import type { APIRoute } from "astro";
import { saveWaitlistSubmission, type KVNamespaceLike } from "@lib/waitlist";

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

function getRuntimeEnv(locals: App.Locals): Record<string, unknown> {
  const runtimeEnv = (locals as unknown as { runtime?: { env?: Record<string, unknown> } }).runtime?.env;
  return {
    ...import.meta.env,
    ...runtimeEnv
  };
}

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const env = getRuntimeEnv(locals);
    const kv = env.WAITLIST as KVNamespaceLike | undefined;

    if (!kv) {
      return json(
        {
          success: false,
          error: "Waitlist storage is not configured yet."
        },
        503
      );
    }

    const body = await request.json();
    if (!body || typeof body.email !== "string") {
      return json({ success: false, error: "An email address is required." }, 400);
    }

    await saveWaitlistSubmission(kv, {
      email: body.email,
      analyzedUrl: typeof body.analyzedUrl === "string" ? body.analyzedUrl : "",
      pageUrl: typeof body.pageUrl === "string" ? body.pageUrl : ""
    });

    return json({
      success: true,
      message: "Thank you. We will keep you posted when monitoring is ready."
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The waitlist request could not be saved.";
    return json({ success: false, error: message }, 400);
  }
};
