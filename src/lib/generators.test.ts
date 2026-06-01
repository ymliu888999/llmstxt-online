import { describe, expect, test } from "vitest";
import { generateAttributionPolicy } from "./generateAttributionPolicy";
import { generateLlmsTxt } from "./generateLlmsTxt";

describe("policy generators", () => {
  test("generates llms.txt with site, domain, attribution, and date", () => {
    const output = generateLlmsTxt("https://example.com", "example.com", new Date("2026-05-24T00:00:00.000Z"));

    expect(output).toContain("# llms.txt");
    expect(output).toContain("AI access and attribution policy for example.com");
    expect(output).toContain("Site: https://example.com");
    expect(output).toContain("Please cite the original URL");
    expect(output).toContain("Last updated: 2026-05-24");
  });

  test("generates attribution policy without external services", () => {
    const output = generateAttributionPolicy("example.com");

    expect(output).toContain("AI Attribution Policy for example.com");
    expect(output).toContain("please include a visible link to the original source URL");
    expect(output).toContain("You may not republish full articles");
  });
});
