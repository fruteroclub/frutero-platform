// Enforces ADR 0003: which part of the repository may import which. An app may use everything but the API's code.
import { globSync, readFileSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const allowed = {
  "packages/contracts": [],
  "packages/ui": [],
  "services/api": ["packages/contracts"],
};
const forApps = ["packages/ui", "packages/contracts"];

const skip = (f) => /(^|\/)(node_modules|dist|\.astro|\.wrangler)(\/|$)/.test(f);
const manifests = globSync("{apps,packages,services}/*/package.json", { cwd: root });
const modules = new Map(manifests.map((f) => [dirname(f), JSON.parse(readFileSync(resolve(root, f), "utf8"))]));
const byName = new Map([...modules].map(([dir, pkg]) => [pkg.name, dir]));
const errors = [];

for (const [dir, pkg] of modules) {
  // Other packages (an API client, for example) need a rule here before they can depend on anything.
  const may = allowed[dir] ?? (dir.startsWith("apps/") ? forApps : []);
  const check = (target, where) => {
    if (target && target !== dir && !may.includes(target)) errors.push(`${where}: ${dir} must not depend on ${target}`);
  };
  for (const kind of ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"]) {
    for (const name of Object.keys(pkg[kind] ?? {})) check(byName.get(name), `${dir}/package.json`);
  }
  for (const file of globSync(`${dir}/**/*.{ts,tsx,js,jsx,mjs,cjs,astro,mdx,css}`, { cwd: root, exclude: skip })) {
    const code = readFileSync(resolve(root, file), "utf8");
    for (const [, path] of code.matchAll(/(?:\bfrom|\bimport|@import|\brequire\s*\(|\bimport\s*\()\s*["']([^"']+)["']/g)) {
      const local = path.startsWith(".") ? relative(root, resolve(root, dirname(file), path)) : undefined;
      const target = local
        ? [...modules.keys()].find((m) => local === m || local.startsWith(`${m}/`))
        : byName.get(path.split("/").slice(0, path.startsWith("@") ? 2 : 1).join("/"));
      check(target, file);
    }
  }
}

if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`Boundaries: ok (${modules.size} modules)`);
