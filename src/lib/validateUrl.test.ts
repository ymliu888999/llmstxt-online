import { describe, expect, test } from "vitest";
import { normalizeUrl } from "./validateUrl";

describe("normalizeUrl", () => {
  test("adds https when protocol is missing", () => {
    expect(normalizeUrl("example.com/path")).toBe("https://example.com/path");
  });

  test("accepts http and https URLs", () => {
    expect(normalizeUrl("http://example.com/")).toBe("http://example.com/");
    expect(normalizeUrl("https://example.com/")).toBe("https://example.com/");
  });

  test("rejects private and local URLs", () => {
    expect(() => normalizeUrl("http://localhost")).toThrow();
    expect(() => normalizeUrl("http://127.0.0.1")).toThrow();
    expect(() => normalizeUrl("http://192.168.1.10")).toThrow();
    expect(() => normalizeUrl("http://10.0.0.2")).toThrow();
  });

  test("rejects unsupported protocols", () => {
    expect(() => normalizeUrl("file:///etc/passwd")).toThrow();
    expect(() => normalizeUrl("ftp://example.com")).toThrow();
  });
});
