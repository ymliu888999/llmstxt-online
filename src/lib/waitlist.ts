export interface WaitlistInput {
  email: string;
  analyzedUrl?: string;
  pageUrl?: string;
}

export interface WaitlistSubmission {
  id: string;
  email: string;
  analyzedUrl: string;
  pageUrl: string;
  source: "monthly-monitoring-waitlist";
  createdAt: string;
}

export interface KVNamespaceLike {
  put(key: string, value: string, options?: { metadata?: Record<string, unknown> }): Promise<void>;
  get(key: string): Promise<string | null>;
  list(options?: { prefix?: string; limit?: number; cursor?: string }): Promise<{
    keys: { name: string }[];
    list_complete: boolean;
    cursor?: string;
  }>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WAITLIST_PREFIX = "waitlist:";

export function normalizeWaitlistEmail(email: string): string {
  const normalized = email.trim().toLowerCase();
  if (!EMAIL_PATTERN.test(normalized)) {
    throw new Error("Please enter a valid email address.");
  }
  return normalized;
}

function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function createWaitlistSubmission(input: WaitlistInput, now = new Date()): WaitlistSubmission {
  return {
    id: createId(),
    email: normalizeWaitlistEmail(input.email),
    analyzedUrl: input.analyzedUrl?.trim() || "",
    pageUrl: input.pageUrl?.trim() || "",
    source: "monthly-monitoring-waitlist",
    createdAt: now.toISOString()
  };
}

export function getWaitlistKey(submission: Pick<WaitlistSubmission, "createdAt" | "id">): string {
  const timestamp = submission.createdAt.replace(/[:.]/g, "-");
  return `${WAITLIST_PREFIX}${timestamp}:${submission.id}`;
}

export async function saveWaitlistSubmission(
  kv: KVNamespaceLike,
  input: WaitlistInput
): Promise<WaitlistSubmission> {
  const submission = createWaitlistSubmission(input);
  await kv.put(getWaitlistKey(submission), JSON.stringify(submission), {
    metadata: {
      email: submission.email,
      source: submission.source,
      createdAt: submission.createdAt
    }
  });
  return submission;
}

export async function listWaitlistSubmissions(kv: KVNamespaceLike, limit = 1000): Promise<WaitlistSubmission[]> {
  const submissions: WaitlistSubmission[] = [];
  let cursor: string | undefined;

  do {
    const page = await kv.list({
      prefix: WAITLIST_PREFIX,
      limit: Math.min(limit - submissions.length, 1000),
      cursor
    });

    for (const key of page.keys) {
      const value = await kv.get(key.name);
      if (!value) {
        continue;
      }

      try {
        submissions.push(JSON.parse(value) as WaitlistSubmission);
      } catch {
        continue;
      }

      if (submissions.length >= limit) {
        break;
      }
    }

    cursor = page.cursor;
    if (submissions.length >= limit) {
      break;
    }
  } while (cursor);

  return submissions.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function renderWaitlistText(submissions: WaitlistSubmission[]): string {
  return submissions
    .map((item) => [item.createdAt, item.email, item.analyzedUrl, item.pageUrl].filter(Boolean).join("\t"))
    .join("\n");
}
