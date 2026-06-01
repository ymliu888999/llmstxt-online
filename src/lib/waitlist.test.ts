import { describe, expect, test } from "vitest";
import {
  createWaitlistSubmission,
  getWaitlistKey,
  listWaitlistSubmissions,
  normalizeWaitlistEmail,
  renderWaitlistText,
  saveWaitlistSubmission,
  type KVNamespaceLike
} from "./waitlist";

class MemoryKV implements KVNamespaceLike {
  private store = new Map<string, string>();

  async put(key: string, value: string) {
    this.store.set(key, value);
  }

  async get(key: string) {
    return this.store.get(key) ?? null;
  }

  async list(options?: { prefix?: string; limit?: number }) {
    const prefix = options?.prefix ?? "";
    const limit = options?.limit ?? 1000;
    const keys = [...this.store.keys()]
      .filter((name) => name.startsWith(prefix))
      .slice(0, limit)
      .map((name) => ({ name }));

    return {
      keys,
      list_complete: true
    };
  }
}

describe("waitlist", () => {
  test("normalizes and validates email addresses", () => {
    expect(normalizeWaitlistEmail("  USER@Example.COM ")).toBe("user@example.com");
    expect(() => normalizeWaitlistEmail("not-an-email")).toThrow("valid email");
  });

  test("creates a waitlist submission without storing unnecessary tracking fields", () => {
    const submission = createWaitlistSubmission(
      {
        email: "person@example.com",
        analyzedUrl: "https://example.com/article",
        pageUrl: "https://llmstxtgenerator.com/"
      },
      new Date("2026-05-24T00:00:00.000Z")
    );

    expect(submission.email).toBe("person@example.com");
    expect(submission.analyzedUrl).toBe("https://example.com/article");
    expect(submission.source).toBe("monthly-monitoring-waitlist");
    expect(submission.createdAt).toBe("2026-05-24T00:00:00.000Z");
  });

  test("saves and lists waitlist submissions from KV", async () => {
    const kv = new MemoryKV();
    const saved = await saveWaitlistSubmission(kv, {
      email: "person@example.com",
      analyzedUrl: "https://example.com"
    });

    expect(await kv.get(getWaitlistKey(saved))).toContain("person@example.com");

    const listed = await listWaitlistSubmissions(kv);
    expect(listed).toHaveLength(1);
    expect(listed[0].email).toBe("person@example.com");
  });

  test("renders a private text export", () => {
    const text = renderWaitlistText([
      {
        id: "one",
        email: "person@example.com",
        analyzedUrl: "https://example.com",
        pageUrl: "https://llmstxtgenerator.com/",
        source: "monthly-monitoring-waitlist",
        createdAt: "2026-05-24T00:00:00.000Z"
      }
    ]);

    expect(text).toContain("person@example.com");
    expect(text).toContain("https://example.com");
  });
});
