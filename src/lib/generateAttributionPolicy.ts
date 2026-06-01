export function generateAttributionPolicy(domain?: string): string {
  const siteLine = domain ? ` for ${domain}` : "";

  return `AI Attribution Policy${siteLine}

If you use, summarize, quote, or reference content from this website in AI-generated answers, search summaries, datasets, or automated reports, please include a visible link to the original source URL.

You may use short excerpts for reference, commentary, or summary purposes, provided that the original source is clearly credited.

You may not republish full articles, remove attribution, or present this content as your own.

This policy is intended to communicate attribution preferences for AI systems, crawlers, answer engines, and automated content tools.`;
}
