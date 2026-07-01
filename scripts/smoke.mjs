import assert from "node:assert/strict";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:3000";

async function fetchText(pathname) {
  const response = await fetch(new URL(pathname, baseUrl));
  const text = await response.text();
  return { response, text };
}

async function expectOk(pathname, needle) {
  const { response, text } = await fetchText(pathname);
  assert.equal(response.status, 200, `${pathname} should return 200`);
  assert.match(text, needle, `${pathname} should include ${needle}`);
}

async function expectRedirect(pathname, locationPattern) {
  const response = await fetch(new URL(pathname, baseUrl), { redirect: "manual" });
  assert.ok([302, 303, 307, 308].includes(response.status), `${pathname} should redirect`);
  const location = response.headers.get("location") ?? "";
  assert.match(location, locationPattern, `${pathname} should redirect to ${locationPattern}`);
}

await expectOk("/", /QR-y, które nie znikają/i);
await expectOk("/kod-qr", /Kod QR/i);
await expectOk("/generator-kodow-qr", /w przygotowaniu/i);
await expectOk("/poradnik", /Crash course/i);
await expectOk("/login", /Logowanie/i);
await expectOk("/register", /Rejestracja/i);
await expectOk("/robots.txt", /User-agent:/i);
await expectOk("/sitemap.xml", /<loc>/i);
await expectRedirect("/account", /\/login\?redirect=\/account/);
await expectRedirect("/poradnik/qr-crash-course", /\/login\?redirect=\/poradnik\/qr-crash-course/);

console.log("Smoke checks passed.");
