import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

/*
 * The navigation tree is a contract between two files that TypeScript cannot
 * check: NAV_TREE in site-data.ts says a link goes to /services#cybersecurity,
 * and app/services/page.tsx has to actually contain id="cybersecurity". Nothing
 * fails to compile when they disagree — the link just silently scrolls nowhere.
 *
 * These run on `node --test`, so they need no test framework and no build step.
 * They read the source rather than a running server: the point is to fail in CI
 * or a pre-commit hook before anything is deployed.
 *
 * Run with: npm test
 */

const SITE_DATA = "app/lib/site-data.ts";

/** Slice out the NAV_TREE literal and pull every href from it. */
function navHrefs() {
  const source = readFileSync(SITE_DATA, "utf8");
  const start = source.indexOf("export const NAV_TREE");
  assert.notEqual(start, -1, "NAV_TREE not found in site-data.ts");
  const end = source.indexOf("\n];", start);
  assert.notEqual(end, -1, "could not find the end of NAV_TREE");

  const block = source.slice(start, end);
  return [...block.matchAll(/href:\s*"([^"]+)"/g)].map((m) => m[1]);
}

/** Maps a route path to the page file that renders it. */
function pageFileFor(route) {
  const clean = route.replace(/^\//, "");
  return clean === "" ? "app/page.tsx" : `app/${clean}/page.tsx`;
}

test("NAV_TREE is not empty", () => {
  assert.ok(navHrefs().length > 0, "expected at least one nav link");
});

test("every nav route has a page file", () => {
  const missing = [];
  for (const href of navHrefs()) {
    const [route] = href.split("#");
    const file = pageFileFor(route);
    if (!existsSync(file)) missing.push(`${href} -> ${file}`);
  }
  assert.deepEqual(missing, [], `nav links with no page file:\n${missing.join("\n")}`);
});

test("every nav fragment has a matching id on its target page", () => {
  const broken = [];
  for (const href of navHrefs()) {
    const [route, fragment] = href.split("#");
    if (!fragment) continue;

    const file = pageFileFor(route);
    if (!existsSync(file)) continue; // covered by the test above

    const source = readFileSync(file, "utf8");
    // Either a literal id="foo" or a templated one, e.g. id={service.slug}
    // resolved from data — so also accept the slug appearing as a value.
    const literal = source.includes(`id="${fragment}"`);
    const fromData = new RegExp(`slug:\\s*"${fragment}"`).test(
      readFileSync(SITE_DATA, "utf8"),
    );
    if (!literal && !fromData) broken.push(`${href} -> no id="${fragment}" in ${file}`);
  }
  assert.deepEqual(broken, [], `nav fragments with no anchor:\n${broken.join("\n")}`);
});

test("anchored sections set scroll-mt so the fixed header does not cover them", () => {
  /* A section can have the right id and still land underneath the nav pill.
   * Checks the id and a scroll-mt utility appear within the same element. */
  const offenders = [];
  for (const href of navHrefs()) {
    const [route, fragment] = href.split("#");
    if (!fragment) continue;
    const file = pageFileFor(route);
    if (!existsSync(file)) continue;

    const source = readFileSync(file, "utf8");
    const at = source.indexOf(`id="${fragment}"`);
    if (at === -1) continue; // data-driven ids are checked in the test above

    // Look back to the start of the opening tag this id belongs to.
    const tagStart = source.lastIndexOf("<", at);
    const tag = source.slice(tagStart, at);
    if (!/scroll-mt-/.test(tag)) {
      offenders.push(`${href} -> element has no scroll-mt-* class`);
    }
  }
  assert.deepEqual(offenders, [], `anchors hidden behind the header:\n${offenders.join("\n")}`);
});
