import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("contains the public one-key product flow", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");

  assert.match(page, /Gemini API 키 하나/);
  assert.match(page, /google_search/);
  assert.match(page, /오늘 브리핑 만들기/);
  assert.match(page, /API 키 없이 샘플 보기/);
  assert.doesNotMatch(page, /Tavily|tavily|setTavily/);
  assert.match(layout, /MUMU Morning Brief/);
});

test("isolates model-provided HTML and validates model-provided links", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");

  assert.doesNotMatch(page, /dangerouslySetInnerHTML/);
  assert.match(page, /sandbox="allow-popups allow-popups-to-escape-sandbox"/);
  assert.match(page, /function safeHttpUrl/);
  assert.match(page, /url\.protocol === "http:" \|\| url\.protocol === "https:"/);
  assert.match(page, /rel="noopener noreferrer"/);
  assert.match(page, /function isBrief/);
});

test("declares browser security headers and limits outbound API calls", async () => {
  const config = await readFile(new URL("../next.config.ts", import.meta.url), "utf8");

  assert.match(config, /Content-Security-Policy/);
  assert.match(config, /connect-src 'self' https:\/\/generativelanguage\.googleapis\.com/);
  assert.match(config, /frame-ancestors 'none'/);
  assert.match(config, /X-Content-Type-Options/);
  assert.match(config, /Permissions-Policy/);
});

test("constrains Gemini analysis to a complete structured response", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");

  assert.match(page, /const briefResponseSchema/);
  assert.match(page, /additionalProperties: false/);
  assert.match(page, /responseMimeType: "application\/json"/);
  assert.match(page, /responseJsonSchema: briefResponseSchema/);
  assert.match(page, /thinkingBudget: 1024/);
  assert.match(page, /maxOutputTokens: 8192/);
});
