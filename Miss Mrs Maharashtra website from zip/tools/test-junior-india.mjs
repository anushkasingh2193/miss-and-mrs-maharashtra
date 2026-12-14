import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";
import { readFileSync } from "node:fs";

const vite = await createServer({
  appType: "custom",
  logLevel: "silent",
  server: { middlewareMode: true },
});

try {
  const juniorModule = await vite.ssrLoadModule("/src/pages/JuniorIndia.tsx").catch(() => null);
  assert.ok(juniorModule, "Junior India should have a dedicated page module");

  const [{ pages }, { navItems, juniorIndiaEventGallery, juniorIndiaWinnersGallery }] = await Promise.all([
    vite.ssrLoadModule("/src/App.tsx"),
    vite.ssrLoadModule("/src/data/site.ts"),
  ]);

  const { JuniorIndia } = juniorModule;
  assert.equal(pages["junior-india"], JuniorIndia, "the Junior India navigation target should resolve to its page");
  assert.deepEqual(
    navItems.find((item) => item.key === "junior-india"),
    { key: "junior-india", label: "Junior India" },
    "main navigation should expose the Junior India title",
  );
  const emptyHtml = renderToStaticMarkup(createElement(JuniorIndia, { navigate: () => {} }));
  assert.match(emptyHtml, /<h1[^>]*>Meet Junior India Contestants<\/h1>/, "the page should show the centered contestant heading");
  assert.doesNotMatch(emptyHtml, /A new title begins/, "the previous hero eyebrow should be removed");
  assert.doesNotMatch(emptyHtml, /Contestant profiles are coming soon/, "the placeholder announcement should be removed");
  assert.equal(juniorIndiaEventGallery.length, 10, "the Junior India event gallery should expose ten photographs");
  assert.equal(new Set(juniorIndiaEventGallery.map((item) => item.image)).size, 10, "the Junior India event gallery photographs should be unique");
  assert.equal((emptyHtml.match(/data-junior-event-photo="true"/g) ?? []).length, 10, "the Junior India page should render ten event photographs");
  assert.match(emptyHtml, /Junior India 2026/, "the new gallery should identify the current Junior India event");
  assert.match(emptyHtml, /Event Gallery/, "the Junior India page should expose the event gallery tab");
  assert.match(emptyHtml, /Winners Gallery/, "the Junior India page should expose a separate winners gallery tab");
  const pageSource = readFileSync(new URL("../src/pages/JuniorIndia.tsx", import.meta.url), "utf8");
  assert.match(pageSource, /relative aspect-\[4\/3\].*overflow-hidden/, "gallery cards should use a compact landscape frame");
  assert.match(pageSource, /absolute inset-0 h-full w-full object-contain/, "all Junior India photographs should stay inside the fixed frame without cropping");
  assert.doesNotMatch(pageSource, /object-cover/, "Junior India gallery photographs should never be cropped");
  for (const item of juniorIndiaEventGallery) {
    assert.match(item.image, /^\/missmrs-assets\/junior-india\/event-2026\//, "Junior India event photographs should use the dedicated new-event asset directory");
  }
  assert.equal(juniorIndiaWinnersGallery.length, 3, "the Junior India winners gallery should expose three compact group photographs");
  assert.equal(new Set(juniorIndiaWinnersGallery.map((item) => item.image)).size, 3, "the Junior India winners gallery photographs should be unique");
  assert.equal(
    juniorIndiaWinnersGallery.some((winner) => juniorIndiaEventGallery.some((event) => event.image === winner.image)),
    false,
    "the winners gallery should not reuse an event gallery photograph",
  );
  for (const item of juniorIndiaWinnersGallery) {
    assert.match(item.image, /^\/missmrs-assets\/junior-india\/winners-2026\//, "Junior India winner photographs should use the dedicated winners asset directory");
  }
  assert.equal(
    (emptyHtml.match(/data-junior-contestant-card="true"/g) ?? []).length,
    0,
    "the page should not render contestant cards before profiles are supplied",
  );

  console.log("Junior India test passed: separate event and winners galleries with unique photographs.");
} finally {
  await vite.close();
}
