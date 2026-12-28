// Starts the production build and checks what a visitor gets.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { after, before, test } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";

let server;
let baseUrl;
let html;

async function freePort() {
  const probe = createServer().listen(0, "127.0.0.1");
  await once(probe, "listening");
  const { port } = probe.address();
  probe.close();
  await once(probe, "close");
  return port;
}

before(async () => {
  const port = await freePort();
  baseUrl = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, ["scripts/start.mjs"], {
    env: { ...process.env, PORT: String(port), HOSTNAME: "127.0.0.1" },
    stdio: ["ignore", "ignore", "inherit"],
  });

  const deadline = Date.now() + 20_000;
  while (Date.now() < deadline) {
    assert.equal(server.exitCode, null, "server exited before it was ready");
    const response = await fetch(baseUrl).catch(() => null);
    if (response) {
      assert.equal(response.status, 200);
      html = await response.text();
      return;
    }
    await sleep(100);
  }
  assert.fail("server did not answer within 20s");
});

after(() => server?.kill());

test("home page shows the profile name", () => {
  assert.match(html, /<h1[^>]*>Salah Haciakil<\/h1>/);
});

test("every social link is https and opens safely in a new tab", () => {
  const links = html.match(/<a\s[^>]*>/g) ?? [];
  assert.ok(links.length > 0, "no links on the page");
  for (const link of links) {
    assert.match(link, /href="https:\/\/[^"]+"/);
    assert.match(link, /target="_blank"/);
    assert.match(link, /rel="noopener noreferrer"/);
  }
});

test("stylesheet and profile image load", async () => {
  const stylesheet = html.match(/href="(\/_next\/static\/[^"]+\.css[^"]*)"/)?.[1];
  const image = html.match(/<img[^>]*\ssrc="([^"]+)"/)?.[1];
  for (const [path, type] of [[stylesheet, "text/css"], [image, "image/"]]) {
    assert.ok(path, `no ${type} asset in the page`);
    const response = await fetch(new URL(path.replaceAll("&amp;", "&"), baseUrl));
    assert.equal(response.status, 200, path);
    assert.ok(response.headers.get("content-type")?.startsWith(type), path);
  }
});
