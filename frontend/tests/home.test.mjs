import assert from "node:assert/strict";
import { test } from "node:test";

// Use the same local Next.js server as the API tests.
const base = "http://127.0.0.1:" + Number(process.env.PORT || 3000);
async function readPage() {
  const page = await fetch(base);
  assert.equal(page.status, 200);
  return page.text();
}

test("homepage shows the shipment form, service cards and contact options", async () => {
  const html = await readPage();
  for (const section of ["home", "services", "about", "heavy", "process", "contact"]) {
    assert.ok(html.includes(`id="${section}"`), "Missing section " + section);
  }
  assert.ok(html.includes("Get price estimate"));
  assert.ok(html.includes('class="freight-card"'));
  for (const channel of ["phone", "WhatsApp", "email"]) {
    assert.ok(html.includes(`aria-label="Contact by ${channel}"`));
  }
  const image = await fetch(base + "/assets/totalcargo.webp");
  assert.equal(image.status, 200);
  assert.match(image.headers.get("content-type"), /image\/webp/);
  await image.body.cancel();
});

test("the browser receives section styles, form styles and responsive rules", async () => {
  const html = await readPage();
  const paths = new Set(
    Array.from(html.matchAll(/href="(\/[^"]+\.css[^"]*)"/g), (match) => match[1]),
  );
  let css = "";
  for (const path of paths) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    css += await response.text();
  }
  for (const rule of [
    "--blue",
    ".site-head",
    ".hero",
    ".freight-card",
    ".about",
    ".crane",
    ".process-content",
    ".footer-grid",
    ".modal-inner",
    "@media",
  ]) {
    assert.ok(css.includes(rule), "Missing style " + rule);
  }
});
