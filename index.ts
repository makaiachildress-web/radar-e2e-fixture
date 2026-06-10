#!/usr/bin/env bun
// retry-cli — fetch a URL with N retries and exponential backoff.

export async function fetchWithRetry(
  url: string,
  retries: number,
): Promise<Response> {
  let lastError: unknown;
  for (let i = 0; i < retries; i++) {
    try {
      return await fetch(url);
    } catch (e) {
      lastError = e;
      // Back off between attempts, but not after the final one.
      if (i < retries - 1) {
        await new Promise((r) => setTimeout(r, 2 ** i * 100));
      }
    }
  }
  throw lastError;
}

if (import.meta.main) {
  const url = process.argv[2];
  const rIdx = process.argv.indexOf("--retries");
  const retries = rIdx > -1 ? parseInt(process.argv[rIdx + 1]) : 3;
  const res = await fetchWithRetry(url, retries);
  console.log(res.status);
}
