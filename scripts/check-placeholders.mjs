// scripts/check-placeholders.mjs
// Run before `next build`. Fails the build if template leftovers are still in the source,
// so a placeholder URL or email can't reach production again.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const ROOTS = ["app", "components", "lib", "src", "pages", "public", "content"];
const EXTS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".mdx", ".md", ".json", ".txt", ".html"]);
const SKIP = new Set(["node_modules", ".next", ".git"]);

const FAIL = [
  [/your-vercel-url/i, "placeholder URL"],
  [/youremail@/i, "placeholder email"],
  [/lorem ipsum/i, "lorem ipsum text"],
  [/REPLACE_ME|TODO_FILL/, "unfilled marker"],
];
const WARN = [[/href=["']#["']/, 'link with href="#" (goes nowhere)']];

const failures = [];
const warnings = [];

function scan(path) {
  const lines = readFileSync(path, "utf8").split("\n");
  lines.forEach((line, i) => {
    for (const [re, why] of FAIL) if (re.test(line)) failures.push(`${path}:${i + 1}  ${why}`);
    for (const [re, why] of WARN) if (re.test(line)) warnings.push(`${path}:${i + 1}  ${why}`);
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (EXTS.has(extname(name))) scan(path);
  }
}

for (const root of ROOTS) if (existsSync(root)) walk(root);

if (warnings.length) console.warn(`\nWarnings:\n${warnings.join("\n")}\n`);
if (failures.length) {
  console.error(`\nTemplate leftovers found. Fix before deploying:\n${failures.join("\n")}\n`);
  process.exit(1);
}
console.log("check-placeholders: OK");
