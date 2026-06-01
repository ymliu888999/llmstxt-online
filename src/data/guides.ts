export const guides = {
  llmsTxtGenerator: {
    path: "/llms-txt-generator",
    title: "Free llms.txt Generator for AI Crawlers and Attribution",
    description:
      "Generate a simple llms.txt file for your website and communicate AI crawler, summary, citation, and attribution preferences.",
    h1: "Free llms.txt Generator",
    intro:
      "Create a plain-English llms.txt file that tells AI systems how you prefer your public content to be summarized, excerpted, and credited.",
    cta: "Analyze your URL",
    generator: {
      kind: "llms",
      title: "Generate llms.txt",
      description:
        "Enter your site URL and create a practical starter llms.txt file for AI access, short excerpts, attribution, and reuse boundaries."
    },
    sections: [
      {
        heading: "What llms.txt is for",
        paragraphs: [
          "llms.txt is an emerging convention for publishing machine-readable guidance about how large language models, answer engines, crawlers, and automated tools should interpret a website. It is not a security layer and it is not a legal contract by itself. Its value is communication: it gives crawlers, product teams, and people a clear place to find your preferences.",
          "For a publisher, documentation site, blog, course archive, or small content business, the first useful version can be simple. It can state that public pages may be read and summarized, that short excerpts are acceptable when the source is credited, and that full article republication or removal of author names is not allowed. That clarity helps humans too, because editors, partners, and developers can quickly understand how you want the site referenced."
        ]
      },
      {
        heading: "What to include",
        paragraphs: [
          "A starter llms.txt file should include the site URL, allowed uses, disallowed uses, preferred attribution, and a contact path for permission requests. Keep the language concrete. Instead of broad claims about protection, describe the behavior you want: link to the original page, preserve author names, avoid republishing full articles, and do not misrepresent summaries as original work.",
          "The file should be easy to maintain. If you run a blog, you may keep one policy at the root of the domain. If you run a documentation site with permissive reuse, your policy may say that summaries and short code examples are allowed with source links. If you publish paid course material, your policy can explain that previews and summaries are different from full lesson reproduction."
        ]
      },
      {
        heading: "How it works with robots.txt",
        paragraphs: [
          "robots.txt and llms.txt serve different purposes. robots.txt is a crawler access file that many bots check before fetching URLs. llms.txt is better understood as policy context for AI systems and teams that want to know how a site prefers to be cited or summarized. You can use both: robots.txt for crawl access preferences, llms.txt for attribution and reuse preferences.",
          "Because the convention is still developing, do not assume every crawler will read or obey your file. Treat it as one signal among several: visible attribution text, copyright notices, canonical links, structured metadata, and clear terms pages all reinforce the same message. The stronger your public signals are, the easier it is for responsible systems to credit the right source."
        ]
      },
      {
        heading: "A practical publishing workflow",
        paragraphs: [
          "Generate a first draft, review it against your publishing goals, and place it at the root of your site as /llms.txt. Add a short attribution statement to your footer or article template so humans can also see your preferences. Then update your robots.txt and terms pages only where they match the same policy. Consistency matters more than legal-sounding complexity.",
          "Review the file monthly or quarterly. AI crawler names, answer engine behavior, and content citation conventions change quickly. A short, current policy is usually more useful than a dense policy that nobody maintains. Start with the template, publish the minimum useful version, and improve it as your site grows."
        ]
      },
      {
        heading: "Before you publish",
        paragraphs: [
          "Read the generated file as if you were a crawler operator, a search product manager, and a reader. Each audience should be able to understand the same basic point: public pages can be summarized in limited ways, source links should remain visible, and full republication is outside the intended use. If a sentence sounds impressive but does not guide behavior, simplify it.",
          "After publishing, test the URL directly in a browser and with a plain text fetch. The file should load without redirects to a login page, should use ordinary UTF-8 text, and should not depend on JavaScript. Add a link to the policy from a human-readable page so editors and partners can find the same guidance. When your site adds new sections, revisit the file and make sure the policy still describes your actual content."
        ]
      }
    ],
    faqs: [
      {
        question: "Does llms.txt block AI crawlers?",
        answer:
          "No. llms.txt communicates preferences. It does not technically block requests and does not guarantee compliance."
      },
      {
        question: "Where should I publish llms.txt?",
        answer:
          "Publish it at the root of your domain, such as https://example.com/llms.txt, so crawlers and readers can find it easily."
      },
      {
        question: "Can I use this with a personal blog?",
        answer:
          "Yes. A personal blog is one of the best first use cases because the policy can be short, clear, and easy to keep current."
      }
    ]
  },
  attributionPolicy: {
    path: "/ai-attribution-policy-generator",
    title: "AI Attribution Policy Generator for Websites",
    description:
      "Generate an AI attribution policy that asks answer engines, crawlers, and automated content tools to cite your original URLs.",
    h1: "AI Attribution Policy Generator",
    intro:
      "Write a clear attribution policy for AI-generated answers, summaries, datasets, automated reports, and content citation workflows.",
    cta: "Check attribution readiness",
    generator: {
      kind: "attribution",
      title: "Generate AI attribution policy",
      description:
        "Create a visible policy you can add to your footer, terms page, editorial guidelines, or content templates."
    },
    sections: [
      {
        heading: "Why attribution policy matters",
        paragraphs: [
          "AI search and answer products often summarize content without showing the full page. For creators, the practical concern is not only whether a crawler can access a page, but whether the resulting answer preserves useful source context. A visible AI attribution policy gives responsible systems and republishers a simple instruction: when this content informs an answer, include the original URL.",
          "The policy should avoid fear-based language and unrealistic promises. You are not claiming that a paragraph can force every automated system to behave. You are creating a public signal that aligns your website, your readers, and future partners around the same expectation: short excerpts and summaries are acceptable when credit is visible and the original meaning is preserved."
        ]
      },
      {
        heading: "Where to place it",
        paragraphs: [
          "The best location depends on your site. A blog can place a concise version near the footer or on an About or Terms page. A documentation site can include it in contribution or reuse guidelines. A course creator can add it near the copyright notice and link to a longer policy from public lesson pages. The goal is to make the policy discoverable without interrupting the reader.",
          "Do not hide the policy inside a long legal page if your main audience is content partners, AI product teams, and developers. A short standalone page with a stable URL is easier to reference. You can also include a short line near article metadata that says summaries and excerpts should cite the original URL."
        ]
      },
      {
        heading: "What the policy should say",
        paragraphs: [
          "A useful AI attribution policy has four parts. First, it defines the use cases: AI-generated answers, search summaries, datasets, automated reports, and other tools that quote or summarize content. Second, it asks for visible links to the original source. Third, it allows short excerpts for reference, commentary, or summary. Fourth, it rejects full republication, removed attribution, and misleading presentation.",
          "Keep the text direct and understandable. Many readers are not lawyers, and many implementers are engineers looking for a policy they can map into crawler or product behavior. Clear language such as 'please include a visible link to the original source URL' is more actionable than dense clauses about ownership."
        ]
      },
      {
        heading: "How to keep it credible",
        paragraphs: [
          "Your policy should match your actual publishing model. If you use Creative Commons, say so and link to the exact license. If you allow broad quotation, say that. If you sell paid research or lessons, make the boundary between public pages and restricted material obvious. Consistency builds trust, while conflicting policies create confusion.",
          "Review the policy whenever your site changes its business model, licensing, or content format. Attribution expectations for a newsletter archive may differ from a public documentation site. The generator gives you a starting point, but the final text should reflect your own editorial standards."
        ]
      },
      {
        heading: "Implementation notes",
        paragraphs: [
          "A policy is most useful when it appears in more than one discoverable place. Add a concise version near your footer, link to a longer page from your terms or editorial guidelines, and summarize the same attribution preference inside llms.txt. This helps both human readers and automated systems see one consistent message instead of scattered fragments.",
          "If your site has authors, preserve author names in page templates and feeds. If your site has canonical URLs, make sure they point to the article, not the homepage or a tag archive. If your content is syndicated, add a note that the original URL should be cited. These small details make the attribution policy easier to follow because the source information is already present on each page."
        ]
      },
      {
        heading: "After publishing the policy",
        paragraphs: [
          "Once the first version is live, check a few article, documentation, and landing pages manually. The policy should be reachable within one or two clicks, and the page-level metadata should support the same source-credit message. If the policy asks for author names but your pages do not show authors, either update the template or adjust the policy language.",
          "Keep the policy in your normal publishing workflow. When you redesign the footer, change licenses, add a contributor program, or syndicate content to another platform, review the attribution wording. A small update at the time of change is easier than reconstructing policy intent months later."
        ]
      }
    ],
    faqs: [
      {
        question: "Is this legal advice?",
        answer:
          "No. The template provides technical and content policy language only. Ask a qualified professional for legal advice."
      },
      {
        question: "Should the policy be public?",
        answer:
          "Yes. A public policy is easier for crawlers, readers, and content partners to discover and reference."
      },
      {
        question: "Can I edit the generated text?",
        answer:
          "Yes. You should edit it so it matches your site, license, content type, and comfort level with summaries or excerpts."
      }
    ]
  },
  crawlerPolicy: {
    path: "/ai-crawler-policy-generator",
    title: "AI Crawler Policy Generator for Website Owners",
    description:
      "Create a practical AI crawler policy for public content access, summaries, attribution, training, and reuse boundaries.",
    h1: "AI Crawler Policy Generator",
    intro:
      "Generate a clear website policy that explains how AI crawlers and automated systems should access, summarize, cite, and reuse your content.",
    cta: "Run the checker",
    generator: {
      kind: "crawler",
      title: "Generate AI crawler policy",
      description:
        "Use this starter policy to describe allowed crawling, attribution expectations, and permission requirements for bulk reuse."
    },
    sections: [
      {
        heading: "Crawler policy is about expectations",
        paragraphs: [
          "An AI crawler policy is a public explanation of how you want automated systems to interact with your website. It may discuss indexing, summarization, citation, short excerpts, model training, datasets, and commercial redistribution. It should be readable by people and useful to engineers who need to turn publisher preferences into product behavior.",
          "This kind of policy does not replace server controls, authentication, licensing, or legal review. It works best as part of a broader set of public signals. The policy tells responsible crawlers what you prefer, robots.txt tells crawlers which paths they may fetch, canonical tags identify preferred source URLs, and visible attribution text tells readers how to credit your work."
        ]
      },
      {
        heading: "Allowed and restricted uses",
        paragraphs: [
          "The simplest policy separates allowed uses from restricted uses. Allowed uses might include reading public pages, indexing them for discovery, generating short summaries, and quoting short excerpts with visible attribution. Restricted uses might include copying full articles, stripping author names, creating derivative pages that look like the original source, or using paid material without permission.",
          "Avoid vague phrases that sound strong but do not guide behavior. 'Do not steal my content' is emotionally understandable, but it is not a precise instruction. 'Do not republish full articles without permission' and 'include a visible link to the original source URL when summarizing' are clearer and more actionable."
        ]
      },
      {
        heading: "Training and datasets",
        paragraphs: [
          "Many site owners want to distinguish search indexing from model training or dataset creation. Your policy can say that public indexing and short summaries are allowed with attribution, while bulk training use, dataset inclusion, commercial redistribution, or full-content ingestion requires separate permission. Whether and how that preference is honored depends on the crawler and legal context, but publishing the preference is still useful.",
          "If you already use a license such as Creative Commons, align the crawler policy with that license. Do not say one thing in a crawler policy and another in the footer. If your site has mixed content, such as free posts and paid resources, state that the policy applies only to publicly available pages."
        ]
      },
      {
        heading: "Monthly maintenance",
        paragraphs: [
          "AI crawler names and behaviors change. New crawlers appear, existing crawlers rename themselves, and answer engines adjust how sources are displayed. A policy that was clear six months ago may need a small update today. That is why the first version should be easy to revise instead of overbuilt.",
          "Set a recurring reminder to review robots.txt, llms.txt, your attribution policy, and your article templates. The monthly monitoring direction in this tool is designed around that workflow: make a small check, see whether public signals have drifted, and update only what needs attention."
        ]
      },
      {
        heading: "Publish with a light touch",
        paragraphs: [
          "The best first crawler policy is short enough for a busy maintainer to understand. Avoid turning it into a general manifesto about artificial intelligence. Instead, describe what public crawlers may do, what they should not do, when attribution is expected, and where to ask for permission. A policy that can be reviewed in two minutes is more likely to stay accurate.",
          "Pair the policy with operational checks. Confirm that important pages return normal HTML, that canonical links are stable, that robots.txt does not accidentally block sections you want indexed, and that llms.txt is reachable from the root domain. If you later add monitoring, track changes in these signals rather than trying to solve every possible content misuse problem in the first release."
        ]
      },
      {
        heading: "How teams can use it",
        paragraphs: [
          "For a small team, the crawler policy can become a shared reference between editorial, engineering, and SEO work. Editorial decides what uses are acceptable. Engineering makes sure the policy files load correctly. SEO checks whether crawl rules support discovery goals. Keeping those roles aligned prevents a common failure: one page says summaries are welcome, while another file appears to block the same behavior.",
          "For an independent developer or solo publisher, the same idea can be lighter. Keep one policy file, one attribution page, and one monthly reminder. The point is not to build a compliance department. The point is to make the public signal clear enough that future changes are deliberate."
        ]
      }
    ],
    faqs: [
      {
        question: "Can an AI crawler policy stop crawlers?",
        answer:
          "No. It communicates preferences. Technical blocking requires server, robots.txt, firewall, or access-control decisions."
      },
      {
        question: "Should I mention model training?",
        answer:
          "If training use matters to you, state your preference clearly and separate it from ordinary indexing or summaries."
      },
      {
        question: "Is this useful for documentation sites?",
        answer:
          "Yes. Documentation teams can clarify that summaries are allowed while requiring source links and accurate context."
      }
    ]
  },
  robots: {
    path: "/robots-txt-for-ai-crawlers",
    title: "robots.txt for AI Crawlers: Practical Templates and Limits",
    description:
      "Understand how robots.txt relates to AI crawlers, where it helps, where it does not, and how to pair it with llms.txt.",
    h1: "robots.txt for AI Crawlers",
    intro:
      "Learn how to use robots.txt as one public signal for crawler access while pairing it with attribution, citation, and llms.txt guidance.",
    cta: "Audit your robots.txt",
    generator: {
      kind: "robots",
      title: "Generate robots.txt starter template",
      description:
        "Create a conservative robots.txt starter that you can adapt for ordinary crawlers, AI crawlers, and sitemap discovery."
    },
    sections: [
      {
        heading: "What robots.txt can do",
        paragraphs: [
          "robots.txt is a plain text file at the root of a website that tells crawlers which paths they may request. Search engines and many automated agents check it before crawling. For AI crawlers, it can be a useful access preference signal, especially when you want to allow public indexing but restrict certain paths such as account pages, search pages, or internal previews.",
          "The file is intentionally simple. It does not authenticate users, encrypt content, stop browsers from loading pages, or guarantee that every automated system will comply. It is best used for clear path-level guidance. If a page is sensitive, do not rely on robots.txt; put it behind authentication or remove it from public access."
        ]
      },
      {
        heading: "How AI crawlers change the conversation",
        paragraphs: [
          "Traditional search crawling usually led readers back to your page. AI answer engines may summarize content directly in an answer. That shifts the publisher concern from simple discovery to attribution, citation, and reuse. robots.txt can say whether a crawler may fetch a path, but it does not explain how a summary should credit the source.",
          "That is why robots.txt should be paired with other signals. Use canonical tags to identify original URLs, use a visible attribution policy to ask for source links, use llms.txt to describe AI use preferences, and keep your terms page consistent. Together, these signals make your expectations easier to understand."
        ]
      },
      {
        heading: "Crawler-specific rules",
        paragraphs: [
          "Some publishers add crawler-specific rules for known AI user agents. This can be appropriate when you have a clear reason to allow or disallow a particular crawler. Keep the file readable and maintainable. A long list of outdated crawler names can become confusing, and blocking a crawler may affect discovery or product integrations you actually value.",
          "Start with your publishing goal. If you want AI systems to cite you, broad blocking may not be the right first move. If you want to reduce bulk access to expensive content, more restrictive rules may make sense. The right robots.txt file depends on whether you prioritize reach, attribution, licensing control, server load, or privacy."
        ]
      },
      {
        heading: "Safe first version",
        paragraphs: [
          "A safe first version defines ordinary public access, excludes private or low-value paths, includes a sitemap, and links policy context elsewhere. You can then add crawler-specific rules after reviewing your analytics, server logs, and editorial policy. For small sites, simple is usually better than an aggressive file copied from another publisher.",
          "Review robots.txt whenever you change your site structure. A migration, new CMS, new course platform, or new documentation path can make old rules inaccurate. Test important URLs with crawler tools and keep a copy of your policy decisions so future edits are intentional."
        ]
      },
      {
        heading: "Common mistakes to avoid",
        paragraphs: [
          "Do not use robots.txt as a privacy tool. If a page should not be public, protect it with authentication or remove it from public hosting. Do not block paths that contain your best public content unless you are comfortable reducing discovery. Do not copy long crawler lists without understanding whether those crawlers matter to your audience, search visibility, or partnerships.",
          "Also avoid treating robots.txt as your whole AI policy. It can express crawl access, but it cannot explain attribution, citation, excerpts, licensing, or preferred source display. A stronger setup combines robots.txt with canonical links, visible copyright text, an attribution policy, and llms.txt. Each signal has a job, and together they make your preferences clearer."
        ]
      },
      {
        heading: "Review before changing access",
        paragraphs: [
          "Before you disallow a crawler, ask what outcome you want. If the issue is server load, rate limiting or caching may be more appropriate. If the issue is missing source links in AI answers, an attribution policy and llms.txt may be more relevant. If the issue is private material, robots.txt is the wrong tool and access control should come first.",
          "Document the reason for each meaningful robots.txt rule. Six months later, a future maintainer should be able to tell whether a path was blocked because it was duplicate content, a private workflow, a search result page, or an AI-specific preference. That context prevents accidental SEO and crawler policy regressions."
        ]
      }
    ],
    faqs: [
      {
        question: "Does robots.txt apply to all AI crawlers?",
        answer:
          "Only crawlers that choose to respect it. It is a widely used convention, not an enforcement mechanism."
      },
      {
        question: "Should I block every AI crawler?",
        answer:
          "Not automatically. Blocking may reduce discovery. Decide based on your goals for reach, attribution, reuse, and server load."
      },
      {
        question: "How is robots.txt different from llms.txt?",
        answer:
          "robots.txt is mainly about crawl access. llms.txt is mainly about AI usage, summarization, and attribution preferences."
      }
    ]
  },
  protectBlog: {
    path: "/protect-blog-content-from-ai",
    title: "How to Protect Blog Content from AI with Clear Attribution Signals",
    description:
      "A practical, non-alarmist guide for bloggers who want better AI attribution readiness without complex tools or paid systems.",
    h1: "Protect Blog Content from AI with Better Attribution Signals",
    intro:
      "Use public policies, canonical links, copyright notices, robots.txt, and llms.txt to communicate how AI tools should cite your blog.",
    cta: "Check your blog",
    showAnalyzer: true,
    sections: [
      {
        heading: "Start with realistic goals",
        paragraphs: [
          "For most independent bloggers, the immediate goal is not to detect every possible misuse of content. That requires broad monitoring, search coverage, legal review, and manual investigation. A better first step is attribution readiness: making it easy for responsible AI systems, editors, and automated tools to identify the original source and understand how the content should be credited.",
          "This approach is lower cost and faster to ship. You can publish a copyright notice, add canonical URLs, create an llms.txt file, clarify acceptable excerpts, and ask for visible source links. None of these steps guarantee compliance, but they improve the public signals around your content and reduce ambiguity."
        ]
      },
      {
        heading: "Make source ownership visible",
        paragraphs: [
          "Blog themes often hide important signals. Check whether each article page includes a title, author or site name, publication date, canonical link, and copyright or license statement. If the footer only says the site name, add a line that explains how summaries, quotes, or references should credit the original URL.",
          "Canonical links are especially useful when your content appears in feeds, category pages, syndicated previews, or mirrored documentation. They help crawlers identify the preferred source page. A visible attribution statement helps humans and AI product teams understand that summaries should link back."
        ]
      },
      {
        heading: "Use policy files without overbuilding",
        paragraphs: [
          "A blog does not need a complex compliance system to publish useful crawler guidance. Add /robots.txt if it is missing. Add /llms.txt with allowed summaries, attribution expectations, and disallowed full republication. Add an AI attribution policy page if you want a human-readable explanation that can be linked from your footer.",
          "Keep the language calm. Avoid promises such as blocking all AI crawlers or legally protecting every article. Use accurate phrases such as improving attribution readiness, communicating AI usage preferences, and creating a citation policy. Readers trust measured language more than exaggerated claims."
        ]
      },
      {
        heading: "Create a repeatable checklist",
        paragraphs: [
          "Whenever you publish a new article, confirm that the page has a clear title, meta description, canonical URL, author or site attribution, and a stable URL. If the content is original research, add a citation note that explains the preferred source format. If it is licensed under a specific license, show that license near the content.",
          "Review the whole site monthly. AI crawler conventions are changing quickly, and your own site may change too. A new theme, plugin, or CMS setting can remove metadata you expected to keep. A lightweight monthly check can catch those issues before they become part of your publishing workflow."
        ]
      },
      {
        heading: "A realistic protection stack",
        paragraphs: [
          "A practical blog protection stack has layers. Page metadata helps crawlers understand each article. Canonical links identify the preferred source. Copyright and license text clarify ownership or reuse terms. An attribution policy tells readers and automated systems how to credit the work. robots.txt handles crawl access preferences, while llms.txt summarizes AI-specific guidance in one predictable root-level file.",
          "This stack is not a promise that misuse will never happen. It is a way to reduce ambiguity and make good behavior easier. For small publishers, that is a better first milestone than building an expensive monitoring system before the basic public signals are in place. Once the foundations are live, you can decide whether monthly monitoring, alerts, or manual enforcement workflows are worth adding."
        ]
      },
      {
        heading: "What to do this week",
        paragraphs: [
          "Pick five representative posts: a recent article, an evergreen tutorial, a high-traffic page, a syndicated post, and a page that earns money directly or indirectly. Run the checker on each one and write down the repeated gaps. If every page lacks a canonical URL, fix the theme. If only old posts lack a copyright notice, update the archive template.",
          "Then publish the smallest useful policy set. Add a footer attribution line, create an AI attribution page, add llms.txt, and make sure robots.txt is present. This is enough to move from vague concern to a documented baseline. Later, you can add monitoring or more detailed licensing pages if your site needs them."
        ]
      }
    ],
    faqs: [
      {
        question: "Can I fully prevent AI systems from reading my blog?",
        answer:
          "Not with public policy files alone. You can communicate preferences and use technical access controls where appropriate."
      },
      {
        question: "What should bloggers do first?",
        answer:
          "Add canonical links, visible attribution text, a copyright or license notice, robots.txt, and a simple llms.txt file."
      },
      {
        question: "Is this only for technical blogs?",
        answer:
          "No. It works for newsletters, tutorials, niche content sites, course notes, and personal knowledge bases."
      }
    ]
  },
  checklist: {
    path: "/ai-scraper-checklist",
    title: "AI Scraper Checklist for Content Sites",
    description:
      "Use this AI scraper checklist to audit crawler policy, attribution signals, canonical URLs, copyright notices, and llms.txt.",
    h1: "AI Scraper Checklist",
    intro:
      "A practical checklist for auditing whether your website communicates content ownership, citation expectations, and AI crawler preferences.",
    cta: "Run the checklist",
    showAnalyzer: true,
    sections: [
      {
        heading: "Public signal checklist",
        paragraphs: [
          "Start with the signals that are visible on every important page. Confirm that the title is accurate, the meta description describes the page, the canonical URL points to the preferred source, and the footer includes a current copyright or license notice. These signals help crawlers and humans understand what the page is and where the original version lives.",
          "Next, look for attribution language. Does the page or site explain how people should quote, summarize, or cite the content? If not, add a short statement. For example, you can ask summaries, answer engines, and republishers to include a visible link to the original URL. This is simple, but it removes ambiguity."
        ]
      },
      {
        heading: "Policy file checklist",
        paragraphs: [
          "Check whether /robots.txt exists and whether it reflects your current crawl preferences. A missing file is not automatically a crisis, but adding one gives crawlers a standard place to look. Include a sitemap when possible. Avoid copying complex crawler-specific rules unless you understand what they do.",
          "Check whether /llms.txt exists. If not, generate a starter file. It should describe allowed summaries, acceptable short excerpts, preferred attribution, disallowed full republication, and a contact path for permission requests. Keep it short enough that you can maintain it."
        ]
      },
      {
        heading: "Content template checklist",
        paragraphs: [
          "Your CMS template should reinforce your policy automatically. Article pages should show author or organization identity, publication dates, canonical links, and a stable source URL. Documentation pages should make the project name and version clear. Course pages should distinguish free public excerpts from restricted lessons.",
          "If your site has multiple content types, do not assume one policy line covers everything. Blog posts, API docs, research reports, and paid resources may need slightly different attribution notes. The goal is consistency within each content type, not a giant policy that tries to describe every possible scenario."
        ]
      },
      {
        heading: "Maintenance checklist",
        paragraphs: [
          "Schedule a monthly review. Test a few representative URLs, check whether robots.txt and llms.txt still load, and confirm that canonical tags still appear after theme or CMS changes. If you add a new content section, update your policy text so it includes that section.",
          "Keep a simple change log for policy updates. Note when you added llms.txt, changed crawler guidance, updated citation language, or revised licensing. This record helps future you remember why a decision was made and gives collaborators a stable reference."
        ]
      },
      {
        heading: "Prioritize fixes by impact",
        paragraphs: [
          "If your checklist finds many gaps, start with the items that affect every page. A theme-level canonical tag, footer copyright line, and linked attribution policy can improve hundreds of URLs at once. Next, publish robots.txt and llms.txt at the root domain so crawlers have predictable files to check. Finally, improve special templates such as research pages, course previews, or documentation pages that need more precise citation context.",
          "Avoid spending the first week tuning edge cases while the main site still lacks basic signals. The goal of this checklist is momentum: find the public gaps, fix the broadest ones, and create a repeatable review process. Once the site has a clean baseline, future monthly checks become quick maintenance rather than a full policy rewrite."
        ]
      },
      {
        heading: "Checklist owners",
        paragraphs: [
          "Even on a small site, assign ownership for the checklist. The technical owner confirms that public files, headers, and metadata are discoverable. The editorial owner confirms that attribution wording matches the real publishing policy. The SEO owner, if there is one, checks whether crawler rules support search visibility. One person can hold all three roles, but the responsibilities should be clear.",
          "A checklist without ownership quickly becomes a document nobody trusts. Add it to launch reviews, redesign reviews, and content migration plans. When a new template ships, run the checklist once before publishing many pages with the same mistake. That habit is more valuable than a perfect policy written once and forgotten.",
          "For a monthly pass, keep the review small. Test the homepage, one article, one evergreen page, one commercial page, and one newly published page. If those five URLs look healthy, you probably have a stable baseline. If they show repeated gaps, fix the shared template before checking dozens of individual URLs."
        ]
      }
    ],
    faqs: [
      {
        question: "Is this checklist a plagiarism detector?",
        answer:
          "No. It audits public signals and policy readiness. It does not search the web for copied content."
      },
      {
        question: "How often should I run it?",
        answer:
          "Monthly is a practical starting point, and also after theme, CMS, domain, or publishing workflow changes."
      },
      {
        question: "What is the highest priority item?",
        answer:
          "Start with canonical URLs and visible attribution language. They make the original source easier to identify and cite."
      }
    ]
  },
  contentChecker: {
    path: "/content-attribution-checker",
    title: "Content Attribution Checker for AI Citation Readiness",
    description:
      "Check whether a URL has public signals for copyright, attribution, citation policy, AI usage guidance, robots.txt, and llms.txt.",
    h1: "Content Attribution Checker",
    intro:
      "Analyze a public page and see whether it includes basic signals that help AI systems and republishers cite the original source.",
    cta: "Analyze your URL",
    showAnalyzer: true,
    sections: [
      {
        heading: "What this checker looks for",
        paragraphs: [
          "The checker reads one public URL and looks for basic signals: page title, meta description, canonical link, robots.txt, llms.txt, copyright language, attribution language, citation policy language, and AI usage policy language. It does not run a browser, log into sites, crawl every page, or search the web for copies.",
          "That narrow scope is intentional. A free first-pass checker should be fast, transparent, and low risk. It can tell you whether your public pages communicate clear expectations. It cannot tell you whether every AI product follows those expectations or whether a particular summary used your work."
        ]
      },
      {
        heading: "How to interpret missing signals",
        paragraphs: [
          "A missing signal is not automatically a failure. Many good websites do not have llms.txt yet because the convention is still new. Many blogs rely on visible copyright text without a formal attribution policy. The report is a prioritization tool: it points to easy improvements that make your preferences clearer.",
          "Focus first on gaps that are easy to fix and valuable across many pages. A canonical link and visible copyright line can usually be added in a CMS theme. An attribution policy can be added as a short paragraph. robots.txt and llms.txt can often be published as static files."
        ]
      },
      {
        heading: "Why content length appears",
        paragraphs: [
          "Content length is a rough page signal. If a page returns very little text, the checker may have received a blocking page, redirect page, script-heavy shell, or non-article template. That can explain why policy keywords were not found. It can also reveal pages that need better server-rendered metadata for crawlers.",
          "The tool does not fetch images, CSS, JavaScript, or linked pages. It checks the raw HTML response. That makes it lightweight and deployable on Cloudflare Pages Functions, but it also means a fully client-rendered site may show fewer detected signals than a server-rendered or static site."
        ]
      },
      {
        heading: "Next steps after the report",
        paragraphs: [
          "Use the generated llms.txt and AI attribution policy as drafts. Review them, adapt them to your site, and publish them where they make sense. Then rerun the checker to confirm the public files and visible signals are discoverable. Keep the report as a Markdown note for your publishing checklist.",
          "If you run multiple websites, start with the site that has the most original content or the clearest monetization risk. You do not need a large monitoring platform on day one. A single URL check, a clear policy, and a monthly review habit are enough for the first version."
        ]
      },
      {
        heading: "Limits of a lightweight checker",
        paragraphs: [
          "A lightweight checker reads public HTML and root policy files. That makes it fast and inexpensive, but it also means the result is a signal audit rather than a complete compliance review. It will not know whether a crawler ignored your policy, whether a third-party site copied your article, or whether a JavaScript-only interface hides important metadata from raw HTML.",
          "Use the result as a practical starting point. If the checker finds no title, no canonical link, and no visible attribution language, those are straightforward improvements. If it finds the main signals, your next step is editorial review: make sure the wording reflects your actual licensing and publishing goals. The best report is one that leads to a few clear changes, not a pile of vague anxiety."
        ]
      },
      {
        heading: "Use reports as change records",
        paragraphs: [
          "The Markdown report is useful because it creates a lightweight record of what the page looked like at the time of review. Save it near your content operations notes, issue tracker, or launch checklist. When you update robots.txt, add llms.txt, or change the attribution page, run the checker again and compare the new report to the old one.",
          "This is also a simple way to prepare for monthly monitoring later. The first version does not store scans, but the report format already matches the future workflow: one URL, a timestamp, detected signals, recommendations, and generated policy text. That structure makes it easy to turn a one-time audit into a recurring review without changing the product promise."
        ]
      }
    ],
    faqs: [
      {
        question: "Does the checker store my URL?",
        answer:
          "No. The first version does not use a database and does not save submitted URLs or fetched page content."
      },
      {
        question: "Why did my page fail to fetch?",
        answer:
          "Some sites block automated requests or require JavaScript. The tool does not bypass anti-bot systems or run a browser."
      },
      {
        question: "Can I download the report?",
        answer:
          "Yes. After analysis, you can copy or download the Markdown report."
      }
    ]
  },
  citationTemplate: {
    path: "/ai-citation-policy-template",
    title: "AI Citation Policy Template for Websites",
    description:
      "Copy and customize an AI citation policy template for blogs, documentation sites, tutorials, newsletters, and content businesses.",
    h1: "AI Citation Policy Template",
    intro:
      "Create a simple citation policy that asks AI-generated answers, summaries, and automated reports to link to the original source.",
    cta: "Generate citation policy",
    generator: {
      kind: "citation",
      title: "Generate AI citation policy",
      description:
        "Use this template to describe how people and automated systems should cite, summarize, and reference your pages."
    },
    sections: [
      {
        heading: "What a citation policy should clarify",
        paragraphs: [
          "A citation policy explains how your website should be referenced when someone quotes, summarizes, or uses it as supporting evidence. In the AI context, that audience includes answer engines, search summaries, research assistants, automated reports, and dataset builders. The policy should make source credit simple: include the title, site name, original URL, and access date when relevant.",
          "The policy does not need to be long. In fact, a short policy is more likely to be read and reused correctly. It should answer the practical questions: may someone quote a short excerpt, should they link back, can they remove author names, and what should automated summaries show to users?"
        ]
      },
      {
        heading: "Good policy language",
        paragraphs: [
          "Good citation language is specific and calm. It asks for visible links to original URLs, preservation of author or organization names, and accurate representation of the source. It can allow short excerpts for commentary, reference, and summary. It can also say that full republication or presentation as original work is not allowed.",
          "Avoid absolute claims. A citation policy cannot guarantee that every AI system will comply. It can improve clarity, guide responsible actors, and give your own team a consistent reference. That is enough to make it worthwhile for many small publishers."
        ]
      },
      {
        heading: "Where to use the template",
        paragraphs: [
          "Place the policy on a stable page and link to it from your footer, terms page, editorial guidelines, or article templates. If you publish documentation, add it near your license or contribution guidelines. If you publish a newsletter archive, link it from the archive footer. If you publish tutorials, include it near author details or page metadata.",
          "You can also summarize the policy inside llms.txt. The human-readable page gives context; the llms.txt file gives crawlers and automated systems a simple root-level place to find preferences. The two should reinforce each other rather than say different things."
        ]
      },
      {
        heading: "Customization tips",
        paragraphs: [
          "Edit the template to match your content type. Research reports may need formal citation details. Technical tutorials may care about preserving code context. Product documentation may allow broad quoting but require version awareness. Personal blogs may simply ask for a source link and author credit.",
          "If your content uses a specific license, name it clearly and link to the license. If some sections have different permissions, explain that the citation policy applies to public pages unless otherwise stated. The clearer the scope, the easier it is for readers and tools to follow your preferences."
        ]
      },
      {
        heading: "Make citation easy",
        paragraphs: [
          "A citation policy works better when the page itself exposes the information needed to cite it. Show a clear page title, site or organization name, author where relevant, publication or update date, and canonical URL. If your CMS can display a suggested citation block on research or tutorial pages, use it. If that feels too heavy, a short footer link to the citation policy is enough for a first version.",
          "For AI summaries, the most important instruction is usually visible source credit. Ask automated systems to include the original URL whenever the content is quoted, summarized, or used as supporting evidence. That does not guarantee every answer engine will comply, but it gives responsible systems an explicit preference and gives your own team a consistent standard to point to."
        ]
      },
      {
        heading: "Keep the template aligned",
        paragraphs: [
          "After you customize the citation policy, align the rest of the site around it. The footer, terms page, llms.txt file, and article template should not use conflicting language. If the citation page asks for author credit, make author names visible. If the policy asks for original URLs, ensure canonical URLs are correct. If it permits short excerpts, avoid another page that appears to forbid all quotation.",
          "Review the template whenever your content format changes. A site that begins as a personal blog may later add research reports, sponsored resources, or paid lessons. Each format may need a slightly different citation note. Keeping the policy aligned with the actual site helps it remain useful instead of becoming generic legal-looking text."
        ]
      }
    ],
    faqs: [
      {
        question: "What citation format should I request?",
        answer:
          "A practical format is page title, website name, original URL, and access date. Add author names when they are available."
      },
      {
        question: "Can I put this in llms.txt?",
        answer:
          "Yes. You can include a short preferred attribution section in llms.txt and link to a longer policy page."
      },
      {
        question: "Does this replace a license?",
        answer:
          "No. A citation policy communicates source-credit preferences. A license defines permissions and should be handled separately."
      }
    ]
  }
} as const;
