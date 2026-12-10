// live-test.mjs — test Pluck's free previews + the x402 402 challenge.
// No dependencies, no wallet, no payment, no API key.
// Run: node examples/live-test.mjs
// Writes what it saw to examples/sample-output.json (next to this file).
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const DIR = dirname(fileURLToPath(import.meta.url));
const OUT = join(DIR, "sample-output.json");
const ranAt = new Date().toISOString();

async function probe(label, url, opts = {}) {
  const started = Date.now();
  try {
    const res = await fetch(url, { ...opts, signal: AbortSignal.timeout(20000) });
    const text = await res.text();
    const headers = {};
    for (const [k, v] of res.headers) {
      if (/payment|402|x402|authenticate|price|accept/i.test(k)) headers[k] = v;
    }
    const entry = {
      label,
      url,
      status: res.status,
      ms: Date.now() - started,
      contentType: res.headers.get("content-type"),
      paymentHeaders: headers,
      bodyPreview: text.slice(0, 1500),
      bodyLength: text.length,
    };
    console.log(`--- ${label}`);
    console.log(`status: ${res.status} (${entry.ms}ms) ${res.headers.get("content-type") || ""}`);
    console.log(text.slice(0, 300).replace(/\n/g, " "));
    return entry;
  } catch (err) {
    const entry = { label, url, status: "fetch-error", error: String(err) };
    console.log(`--- ${label}`);
    console.log(`fetch-error: ${err}`);
    return entry;
  }
}

const results = { ranAt, note: "Free previews + 402 inspection only. No wallet, no payment, no key." };
results.freePreviewDomainIntel = await probe(
  "free preview: domain-intel",
  "https://plucklive.com/api/v1/domain-intel?domain=plucklive.com",
);
results.freePreviewUrlMarkdown = await probe(
  "free preview: url-markdown",
  "https://plucklive.com/api/v1/url-markdown?url=https%3A%2F%2Fplucklive.com%2Ffor%2Fskincare",
);
results.x402Challenge = await probe(
  "x402 challenge (no payment): domain-intel",
  "https://plucklive.com/api/x402/domain-intel?domain=plucklive.com",
);

writeFileSync(OUT, JSON.stringify(results, null, 2) + "\n");
console.log(`\nSaved to ${OUT}`);
