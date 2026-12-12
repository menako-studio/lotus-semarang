/**
 * Fails when a component calls t("some.key") with a key that does not exist
 * in lib/translations.ts. A missing key renders as nothing at runtime, so this
 * check is the only thing that catches it. Run via `pnpm lint`.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadTranslations() {
  const file = path.join(root, "lib/translations.ts");
  const src = fs.readFileSync(file, "utf8").replace(/^import .*$/gm, "");
  // Stub the only import (opening hours) so the dictionary can be evaluated in isolation.
  const prelude = 'const OPENING_HOURS = { opens: "00:00", closes: "00:00", days: [] };\n';
  const js = ts.transpileModule(prelude + src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const mod = { exports: {} };
  new Function("module", "exports", js)(mod, mod.exports);
  return mod.exports.translations;
}

function sourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return sourceFiles(p);
    return /\.(tsx?|jsx?)$/.test(e.name) ? [p] : [];
  });
}

const get = (obj, key) =>
  key.split(".").reduce((acc, k) => (acc && typeof acc === "object" && k in acc ? acc[k] : undefined), obj);

const translations = loadTranslations();
const dirs = (process.argv[2] ? [process.argv[2]] : ["app", "components"]).map((d) => path.resolve(root, d));
const problems = [];

for (const file of dirs.flatMap(sourceFiles)) {
  const code = fs.readFileSync(file, "utf8");
  for (const m of code.matchAll(/\bt\(\s*["'`]([\w.]+)["'`]\s*\)/g)) {
    const key = m[1];
    const line = code.slice(0, m.index).split("\n").length;
    const where = `${path.relative(root, file)}:${line}`;
    if (get(translations.id, key) === undefined) problems.push(`${where}  missing key "${key}" (id)`);
    else if (get(translations.en, key) === undefined) problems.push(`${where}  missing key "${key}" (en)`);
  }
}

if (problems.length) {
  console.error(`check-i18n: ${problems.length} missing translation key(s)\n` + problems.join("\n"));
  process.exit(1);
}
console.log("check-i18n: all translation keys resolve");
