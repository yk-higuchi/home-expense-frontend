import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ORDER = "@layer reset, ui;";

const listFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? listFiles(join(dir, entry.name))
      : [join(dir, entry.name)],
  );

const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "");

const closingOf = (css, open) => {
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    if (css[i] === "}" && --depth === 0) return i;
  }
  return -1;
};

const errors = [];
const files = listFiles(join(root, "src")).filter((file) =>
  file.endsWith(".module.css"),
);
for (const file of files) {
  const name = relative(root, file);
  const css = stripComments(readFileSync(file, "utf8")).trim();
  if (!css.startsWith(ORDER)) {
    errors.push(`${name}: 先頭に「${ORDER}」がない`);
    continue;
  }
  const rest = css.slice(ORDER.length).trim();
  if (!rest.startsWith("@layer ui {")) {
    errors.push(`${name}: 層の順番の次が「@layer ui {」で始まっていない`);
    continue;
  }
  const open = rest.indexOf("{");
  if (closingOf(rest, open) !== rest.length - 1) {
    errors.push(`${name}: 「@layer ui { … }」の外にスタイルがある`);
  }
}

if (errors.length > 0) {
  for (const e of errors) console.error(`error: ${e}`);
  console.error(
    `\n部品の CSS が ${errors.length} 件、@layer ui に入っていません（README の「CSS の層」）。`,
  );
  process.exit(1);
}
console.log(
  `部品の CSS は ${files.length} 件すべて @layer ui に入っています。`,
);
