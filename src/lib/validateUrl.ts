const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "localhost.localdomain",
  "0.0.0.0",
  "127.0.0.1",
  "::1"
]);

function isIPv4(hostname: string): boolean {
  return /^\d{1,3}(?:\.\d{1,3}){3}$/.test(hostname);
}

function ipv4ToNumber(hostname: string): number | null {
  const parts = hostname.split(".").map((part) => Number(part));
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) {
    return null;
  }

  return parts.reduce((total, part) => (total << 8) + part, 0) >>> 0;
}

function isPrivateIPv4(hostname: string): boolean {
  const value = ipv4ToNumber(hostname);
  if (value === null) {
    return false;
  }

  const inRange = (start: string, end: string) => {
    const startValue = ipv4ToNumber(start);
    const endValue = ipv4ToNumber(end);
    return startValue !== null && endValue !== null && value >= startValue && value <= endValue;
  };

  return (
    inRange("10.0.0.0", "10.255.255.255") ||
    inRange("127.0.0.0", "127.255.255.255") ||
    inRange("169.254.0.0", "169.254.255.255") ||
    inRange("172.16.0.0", "172.31.255.255") ||
    inRange("192.168.0.0", "192.168.255.255") ||
    inRange("224.0.0.0", "239.255.255.255") ||
    inRange("240.0.0.0", "255.255.255.255")
  );
}

function isBlockedIPv6(hostname: string): boolean {
  const normalized = hostname.replace(/^\[/, "").replace(/\]$/, "").toLowerCase();
  return (
    normalized === "::1" ||
    normalized.startsWith("fc") ||
    normalized.startsWith("fd") ||
    normalized.startsWith("fe80:") ||
    normalized.startsWith("::ffff:127.") ||
    normalized === "::"
  );
}

export function assertSafeUrl(url: URL): void {
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Only http and https URLs are supported.");
  }

  if (url.username || url.password) {
    throw new Error("URLs with embedded credentials are not supported.");
  }

  const hostname = url.hostname.toLowerCase();
  if (!hostname) {
    throw new Error("The URL must include a hostname.");
  }

  if (
    BLOCKED_HOSTNAMES.has(hostname) ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    (isIPv4(hostname) && isPrivateIPv4(hostname)) ||
    hostname.includes(":") && isBlockedIPv6(hostname)
  ) {
    throw new Error("Private, local, and internal network URLs are not supported.");
  }
}

export function normalizeUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) {
    throw new Error("Please enter a URL.");
  }

  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed) && !/^https?:\/\//i.test(trimmed)) {
    throw new Error("Only http and https URLs are supported.");
  }

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const url = new URL(withProtocol);
  assertSafeUrl(url);
  url.hash = "";
  return url.toString();
}
