import type { AnalyzeResult } from "./types";

function yesNo(value: boolean): string {
  return value ? "Detected" : "Not detected";
}

export function generateMarkdownReport(result: Omit<AnalyzeResult, "markdownReport">, checkedAt: Date): string {
  const recommendations = result.recommendations.length
    ? result.recommendations.map((item, index) => `${index + 1}. ${item}`).join("\n")
    : "1. No urgent gaps were detected. Review your policy text periodically as AI crawler conventions change.";

  return `# AI Attribution Readiness Report

URL: ${result.url}
Domain: ${result.domain}
Checked at: ${checkedAt.toISOString()}

## Summary

This report checks public website signals that can help communicate crawler access preferences, content citation expectations, and attribution guidance. It does not verify whether any AI system has used your content.

## Detected Page Information
- Title: ${result.title || "Not detected"}
- Meta description: ${result.description || "Not detected"}
- Content length: ${result.contentLength}
- Canonical URL: ${result.canonicalUrl || "Not detected"}

## Crawl Policy Status
- robots.txt: ${result.robotsTxt.exists ? `Detected at ${result.robotsTxt.url}` : "Not detected"}
- llms.txt: ${result.llmsTxt.exists ? `Detected at ${result.llmsTxt.url}` : "Not detected"}

## Attribution Signals
- Copyright notice: ${yesNo(result.signals.hasCopyright)}
- Attribution statement: ${yesNo(result.signals.hasAttribution)}
- Citation policy: ${yesNo(result.signals.hasCitationPolicy)}
- AI usage policy: ${yesNo(result.signals.hasAIUsagePolicy)}

## Recommendations
${recommendations}

## Generated llms.txt

\`\`\`txt
${result.generatedLlmsTxt}
\`\`\`

## Generated AI Attribution Policy

\`\`\`txt
${result.generatedAttributionPolicy}
\`\`\`

## Disclaimer

This report provides technical and content policy suggestions only. It is not legal advice.`;
}
