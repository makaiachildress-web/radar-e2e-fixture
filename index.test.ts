import { expect, test } from "bun:test";
import { fetchWithRetry } from "./index";

test("retries the requested number of times before giving up", async () => {
  let calls = 0;
  const original = globalThis.fetch;
  globalThis.fetch = (() => {
    calls++;
    return Promise.reject(new Error("boom"));
  }) as typeof fetch;
  try {
    await fetchWithRetry("https://example.com", 3).catch(() => {});
    expect(calls).toBe(3); // FAILS today: only 2 attempts are made
  } finally {
    globalThis.fetch = original;
  }
});
