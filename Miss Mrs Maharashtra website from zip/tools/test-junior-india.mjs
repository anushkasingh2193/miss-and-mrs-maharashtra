import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const vite = await createServer({
  appType: "custom",
  logLevel: "silent",
  server: { middlewareMode: true },
});

try {
  const juniorModule = await vite.ssrLoadModule("/src/pages/JuniorIndia.tsx").catch(() => null);
  assert.ok(juniorModule, "Junior India should have a dedicated page module");

  const [{ pages }, { navItems, juniorIndiaEventGallery }] = await Promise.all([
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
  assert.equal(juniorIndiaEventGallery.length, 3, "the Junior India event gallery should expose exactly three photographs");
  assert.equal(new Set(juniorIndiaEventGallery.map((item) => item.image)).size, 3, "the Junior India event gallery photographs should be unique");
  assert.equal((emptyHtml.match(/data-junior-event-photo="true"/g) ?? []).length, 3, "the Junior India page should render exactly three event photographs");
  assert.match(emptyHtml, /Junior India 2026/, "the new gallery should identify the current Junior India event");
  for (const item of juniorIndiaEventGallery) {
    assert.match(item.image, /^\/missmrs-assets\/junior-india\/event-2026\//, "Junior India event photographs should use the dedicated new-event asset directory");
  }
  assert.equal(
    (emptyHtml.match(/data-junior-contestant-card="true"/g) ?? []).length,
    0,
    "the page should not render contestant cards before profiles are supplied",
  );

  console.log("Junior India test passed: dedicated three-photo event gallery and contestant heading.");
} finally {
  await vite.close();
}
