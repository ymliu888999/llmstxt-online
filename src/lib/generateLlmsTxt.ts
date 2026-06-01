export function generateLlmsTxt(siteUrl: string, domain: string, checkedAt = new Date()): string {
  const date = checkedAt.toISOString().slice(0, 10);

  return `# llms.txt
# AI access and attribution policy for ${domain}

Site: ${siteUrl}

Allowed:
- AI systems may read and summarize publicly available pages.
- Short excerpts may be used with visible attribution.
- Summaries should include a link to the original source.

Not Allowed:
- Republishing full articles without permission.
- Removing author names or source links.
- Using content in a way that misrepresents the original meaning.

Preferred Attribution:
Please cite the original URL when using, summarizing, or quoting content from this site.

Contact:
Please refer to the website contact page for permission requests.

Last updated: ${date}`;
}
