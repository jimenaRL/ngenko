import assert from "node:assert/strict";
import { createServer } from "node:net";
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { after, before, test } from "node:test";
import { setTimeout as delay } from "node:timers/promises";

let server;
let origin;
let output = "";

before(async () => {
  const listener = createServer();
  await new Promise((resolve, reject) => {
    listener.once("error", reject);
    listener.listen(0, "127.0.0.1", resolve);
  });
  const { port } = listener.address();
  await new Promise((resolve, reject) => listener.close((error) => error ? reject(error) : resolve()));

  origin = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], {
    stdio: ["ignore", "pipe", "pipe"],
  });
  server.stdout.on("data", (chunk) => { output += chunk; });
  server.stderr.on("data", (chunk) => { output += chunk; });

  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) throw new Error(`Next.js exited before starting:\n${output}`);
    try {
      await fetch(origin);
      return;
    } catch (error) {
      if (error.cause?.code !== "ECONNREFUSED") throw error;
      await delay(100);
    }
  }
  throw new Error(`Next.js did not start:\n${output}`);
});

after(() => {
  server?.kill();
});

test("each localized route renders on direct requests", async () => {
  const paths = [
    ["", (copy) => copy.home],
    ["/videos", (copy) => copy.videos],
    ["/escuela", (copy) => copy.school],
    ["/surterritoria", (copy) => copy.collective],
    ["/ayuda", (copy) => copy.help],
    ["/ediciones/edicion-1", (copy) => copy.editions["edicion-1"]],
    ["/ediciones/edicion-2", (copy) => copy.editions["edicion-2"]],
  ];
  const escapeHtml = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;");
  for (const locale of ["es", "en", "fr"]) {
    const messages = JSON.parse(await readFile(new URL(`../src/messages/${locale}.json`, import.meta.url), "utf8"));
    for (const [path, getCopy] of paths) {
      const response = await fetch(`${origin}/${locale}${path}`, { redirect: "manual" });
      assert.equal(response.status, 200, `/${locale}${path}`);
      const html = await response.text();
      assert.match(html, new RegExp(`<html lang="${locale}"`));
      const copy = getCopy(messages);
      assert.ok(html.includes(`>${escapeHtml(copy.title)}</h1>`), `heading for /${locale}${path}`);
      if (copy.description) assert.ok(html.includes(escapeHtml(copy.description)), `description for /${locale}${path}`);
      assert.ok(html.includes(`<title>${escapeHtml(copy.title)} | ${escapeHtml(messages.metadata.title)}</title>`), `metadata for /${locale}${path}`);
    }
  }
});

test("unprefixed routes select the saved or browser language", async () => {
  for (const [headers, expected] of [
    [{ "accept-language": "fr-CA,fr;q=0.9,en;q=0.8" }, "/fr/ediciones/edicion-1?test=1"],
    [{ "accept-language": "de" }, "/es/ediciones/edicion-1?test=1"],
    [{ "accept-language": "fr", cookie: "ngenko-locale=en" }, "/en/ediciones/edicion-1?test=1"],
  ]) {
    const response = await fetch(`${origin}/ediciones/edicion-1?test=1`, { headers, redirect: "manual" });
    assert.equal(response.status, 307);
    const location = new URL(response.headers.get("location"), origin);
    assert.equal(location.pathname + location.search, expected);
    assert.match(response.headers.get("cache-control"), /no-store/);
  }
});

test("localized video index links to all four destinations", async () => {
  const response = await fetch(`${origin}/fr/videos`);
  const html = await response.text();
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main);
  assert.match(main, /Vidéos/);
  const links = [...main.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(links, ["/fr/ediciones/edicion-1", "/fr/ediciones/edicion-2", "/fr/escuela", "/fr/surterritoria"]);
});

test("the header keeps the site title as the home link, not a navigation item", async () => {
  for (const locale of ["es", "en", "fr"]) {
    const response = await fetch(`${origin}/${locale}/videos`);
    const html = await response.text();
    const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
    const nav = header?.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(header);
    assert.ok(nav);
    assert.ok(header.includes(`href="/${locale}"`));
    const links = [...nav.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(links, ["/videos", "/escuela", "/surterritoria", "/ayuda"].map((path) => `/${locale}${path}`));
  }
});

test("unknown editions and paths return a localized real 404", async () => {
  for (const path of ["/fr/ediciones/edicion-3", "/fr/ediciones/toString", "/fr/no-existe"]) {
    const response = await fetch(`${origin}${path}`, { redirect: "manual" });
    assert.equal(response.status, 404, path);
    assert.match(await response.text(), /Page introuvable/, path);
  }
});

test("editions render translated content and metadata", async () => {
  for (const [locale, title] of [["es", "Edición 2"], ["en", "Edition 2"], ["fr", "Édition 2"]]) {
    const response = await fetch(`${origin}/${locale}/ediciones/edicion-2`);
    const html = await response.text();
    assert.match(html, new RegExp(`<h1[^>]*>${title}</h1>`));
    assert.match(html, new RegExp(`<title>${title} \\|`));
  }
});
