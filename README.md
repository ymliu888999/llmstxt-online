# Free llms.txt Generator & AI Attribution Policy Checker

Production domain: `https://llmstxt.online`

An English, SEO-friendly Web tool for checking basic AI attribution readiness and generating starter policy templates.

The first version is intentionally lightweight:

- No login
- No database
- No payment system
- No AI API
- No OpenAI, Claude, or Gemini key
- No full-site crawler
- No Playwright rendering
- No stored submitted URLs

## Tech Stack

- Astro
- TypeScript
- Tailwind CSS
- Cloudflare Pages
- Astro API route deployed through Cloudflare Pages Functions

## Routes

- `/` - main URL analyzer and report generator
- `/llms-txt-generator` - SEO page and llms.txt template generator
- `/ai-attribution-policy-generator` - AI attribution policy generator
- `/ai-crawler-policy-generator` - AI crawler usage policy generator
- `/robots-txt-for-ai-crawlers` - robots.txt guide and template
- `/protect-blog-content-from-ai` - guide for bloggers
- `/ai-scraper-checklist` - AI scraper checklist
- `/content-attribution-checker` - SEO analyzer page
- `/ai-citation-policy-template` - citation policy template
- `/about`
- `/privacy`
- `/terms`

## API

`POST /api/analyze-url`

Request:

```json
{
  "url": "https://example.com/article"
}
```

The API checks one public URL. It fetches the raw HTML, then checks root `robots.txt` and `llms.txt` on the same origin.

Implemented safeguards:

- URL validation
- Only `http://` and `https://`
- Blocks localhost and direct private/internal IP ranges
- Rejects URLs with embedded credentials
- Manual redirect validation
- 8 second timeout
- 1 MB HTML response limit
- 64 KB policy file response limit
- No recursive crawling
- No image, CSS, or JavaScript fetching
- No login handling or anti-bot bypass
- No stored submitted URLs or fetched content

Detected signals:

- Page title
- Meta description
- Canonical link
- `robots.txt`
- `llms.txt`
- Copyright keywords
- Attribution keywords
- Citation policy keywords
- AI usage policy keywords

Generated outputs:

- AI Content Credit Report
- `llms.txt` template
- AI Attribution Policy template
- Recommendations
- Markdown report download

## Free Waitlist Storage

The monthly monitoring waitlist is stored in Cloudflare KV through `POST /api/waitlist`.

This avoids paid newsletter tools for the first version while still keeping the product promise: the site only shows the thank-you message after the email is actually saved.

Required Cloudflare binding:

```text
WAITLIST
```

Required environment variable for private export:

```bash
WAITLIST_ADMIN_TOKEN=use-a-long-random-secret
```

Where to see collected emails:

1. Open Cloudflare.
2. Go to **Workers & Pages**.
3. Open **KV**.
4. Open the namespace bound as `WAITLIST`.
5. Look for keys beginning with `waitlist:`.

Private export endpoints:

```text
/api/waitlist-export?token=YOUR_TOKEN
/api/waitlist-export?token=YOUR_TOKEN&format=txt
```

Do not publish these URLs. The token is required because emails should not be exposed in a public JSON or TXT file.

Cloudflare Pages setup:

1. Open the Pages project.
2. Create a KV namespace, for example `llms-txt-waitlist`.
3. Add a KV binding named `WAITLIST` to the Pages project.
4. Go to **Settings** → **Environment variables**.
5. Add `WAITLIST_ADMIN_TOKEN` as a secret.
6. Redeploy the site.

The site only shows the thank-you message after Cloudflare KV saves the subscriber. If the KV binding is missing, the form shows a configuration error instead of pretending the email was saved.

## Traffic Analytics

For the first version, use Cloudflare Web Analytics to see overall visits from Google, direct traffic, social links, referrals, and other sources. Google Search Console is still useful for Google search impressions and clicks, but it is not a full-site traffic analytics tool.

The app supports Cloudflare Web Analytics through this optional public build variable:

```bash
PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN=your-cloudflare-web-analytics-token
```

How to enable it:

1. Open Cloudflare.
2. Go to **Analytics & Logs**.
3. Open **Web Analytics**.
4. Add `llmstxt.online` as a site.
5. Copy the token from the JavaScript beacon snippet.
6. In the Pages project, go to **Settings** -> **Environment variables**.
7. Add `PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN` for Production.
8. Redeploy the Pages project.

After deployment, traffic appears in **Analytics & Logs** -> **Web Analytics**. Cloudflare can show visits, page views, referrers, paths, countries, browsers, operating systems, and Web Vitals.

## Local Development

Install dependencies:

```bash
npm install
```

Start the local dev server:

```bash
npm run dev
```

Default local URL:

```text
http://localhost:4321
```

For local waitlist testing, use a Cloudflare preview/dev environment with the `WAITLIST` KV binding. Without the binding, the form will show a clear configuration error.

Run checks:

```bash
npm run check
npm run test
```

Build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Build Output

Astro builds the Cloudflare Pages output into:

```text
dist/
```

The API route at `src/pages/api/analyze-url.ts` is bundled for Cloudflare Pages Functions by the Astro Cloudflare adapter.

## Cloudflare Pages Deployment

1. Push this project to a Git repository.
2. In Cloudflare, open **Workers & Pages**.
3. Select **Create application**.
4. Choose **Pages** and connect the repository.
5. Set the framework preset to **Astro**.
6. Set the build command:

```bash
npm run build
```

7. Set the build output directory:

```text
dist
```

8. Deploy.

The `WAITLIST` KV binding is required if you want the waitlist to collect real emails. The analyzer and generators work without it.

## Wrangler Configuration

`wrangler.toml` is included for compatibility:

```toml
name = "llms-txt-generator"
compatibility_date = "2026-05-24"
pages_build_output_dir = "./dist"
```

You can also deploy with Wrangler after authenticating:

```bash
npx wrangler pages deploy dist
```

## Custom Domain on Cloudflare

After the Pages project is deployed:

1. Open the Pages project in Cloudflare.
2. Go to **Custom domains**.
3. Select **Set up a custom domain**.
4. Enter the domain or subdomain.
5. Follow Cloudflare's DNS instructions.
6. Wait for SSL provisioning to complete.

If the domain is registered through Cloudflare, DNS setup is usually automatic. If it is registered elsewhere, point the domain to Cloudflare first or add the required DNS records manually.

## Disclaimer

This tool provides technical and content policy suggestions only. It is not legal advice. `llms.txt` is an emerging convention and does not guarantee compliance by AI crawlers or automated systems.
