import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../src/lib/locales.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
});
const { isLocale, preferredLocale } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);

test("chooses supported browser languages by preference and region", () => {
  assert.equal(preferredLocale("de-DE, fr-CA;q=0.9, en;q=0.7"), "fr");
  assert.equal(preferredLocale("es;q=0.4, en-GB;q=0.9"), "en");
  assert.equal(preferredLocale("fr;q=0, en;q=0.8"), "en");
});

test("falls back to Spanish for unsupported or invalid preferences", () => {
  assert.equal(preferredLocale("de, it;q=0.9"), "es");
  assert.equal(preferredLocale(null), "es");
  assert.equal(preferredLocale("fr;q=1.5, en;q=0.5"), "en");
  assert.equal(isLocale("toString"), false);
});
