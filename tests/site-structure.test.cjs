"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if ([".git", "node_modules"].includes(entry.name)) return [];
      return walk(fullPath);
    }
    return entry.isFile() && entry.name.endsWith(".html") ? [fullPath] : [];
  });
}

function withoutComments(source) {
  return source.replace(/<!--[\\s\\S]*?-->/g, "");
}

function localTarget(fromFile, reference) {
  const [withoutHash] = reference.split("#");
  const [pathname] = withoutHash.split("?");
  if (!pathname) return fromFile;

  const decoded = decodeURIComponent(pathname);
  return path.resolve(pathname.startsWith("/")
    ? root
    : path.dirname(fromFile), pathname.startsWith("/")
      ? "." + decoded
      : decoded);
}

function idsIn(source) {
  return new Set([...source.matchAll(/\\bid=["']([^"']+)["']/gi)].map(match => match[1]));
}

const htmlFiles = walk(root).sort();

for (const file of htmlFiles) {
  const relative = path.relative(root, file);
  const source = withoutComments(fs.readFileSync(file, "utf8"));
  const main = source.match(/<main\\b[\\s\\S]*?<\\/main>/i);

  test(relative + " has exactly one page-level h1", () => {
    assert.ok(main, "Expected a main landmark");
    const count = (main[0].match(/<h1\\b/gi) || []).length;
    assert.equal(count, 1, "Expected one h1 inside main, found " + count);
  });

  test(relative + " has valid local links and assets", () => {
    const references = [...source.matchAll(/\\b(?:href|src|poster)=["']([^"']+)["']/gi)];
    for (const match of references) {
      const reference = match[1].trim();
      if (!reference || /^(?:https?:|mailto:|tel:|data:|javascript:|\\/\\/)/i.test(reference)) continue;

      const target = localTarget(file, reference);
      assert.ok(target === root || target.startsWith(root + path.sep), "Local reference escapes site root: " + reference);
      assert.ok(fs.existsSync(target), "Missing local target: " + reference);

      const fragment = reference.split("#")[1];
      if (fragment) {
        const targetFile = fs.statSync(target).isDirectory() ? path.join(target, "index.html") : target;
        assert.ok(fs.existsSync(targetFile), "Missing fragment target file: " + reference);
        const targetSource = withoutComments(fs.readFileSync(targetFile, "utf8"));
        assert.ok(idsIn(targetSource).has(decodeURIComponent(fragment)), "Missing fragment: " + reference);
      }
    }
  });
}
