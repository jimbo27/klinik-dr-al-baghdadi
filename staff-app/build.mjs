// Builds worker.js (the one file Cloudflare runs) from server/ and web/.
//   server/NN-*.js  server code, joined in file-name order
//   web/            files the app serves; web/app/NN-*.js are joined into app.js
// Usage: node build.mjs            (writes worker.js with a new version stamp)
//        node build.mjs --check    (fails if worker.js isn't what server/ and web/ build to)
import fs from "node:fs";
import path from "node:path";
const here = path.dirname(new URL(import.meta.url).pathname);
const rd = (p) => fs.readFileSync(path.join(here, p));
const check = process.argv.includes("--check");
const current = fs.existsSync(path.join(here, "worker.js")) ? fs.readFileSync(path.join(here, "worker.js"), "utf8") : "";
const version = check ? ((current.match(/var VERSION = "(\d+)";/) || [])[1] || "0") : new Date().toISOString().replace(/\D/g, "").slice(0, 14);

const appJs = fs.readdirSync(path.join(here, "web/app")).filter((f) => f.endsWith(".js")).sort().map((f) => rd("web/app/" + f).toString("utf8")).join("");
const keys = JSON.parse(rd("web/assets.json"));
const entries = [], binary = [];
for (const k of keys) {
  if (k.endsWith(".woff2") || k.endsWith(".png")) { binary.push(`ASSETS[${JSON.stringify(k)}] = Uint8Array.from(atob(${JSON.stringify(rd("web/" + k).toString("base64"))}), (c) => c.charCodeAt(0));`); continue; }
  const text = k === "app.js" ? appJs : rd("web/" + k).toString("utf8");
  entries.push(`${JSON.stringify(k)}: ${JSON.stringify(text.split("__VERSION__").join(version))}`);
}
const server = fs.readdirSync(path.join(here, "server")).filter((f) => f.endsWith(".js")).sort();
const out = rd("server/" + server[0]).toString("utf8")
  + "// dist/assets.js\n"
  + `var VERSION = "${version}";\n`
  + `var ASSETS = { ${entries.join(", ")} };\n`
  + binary.join("\n") + "\n\n"
  + server.slice(1).map((f) => rd("server/" + f).toString("utf8")).join("");

if (check) {
  if (out !== current) {
    const a = out.split("\n"), b = current.split("\n");
    const i = a.findIndex((l, n) => l !== b[n]);
    console.error(`worker.js is out of date or was edited by hand (first difference at line ${i + 1}). Run: node staff-app/build.mjs`);
    process.exit(1);
  }
  console.log("worker.js matches server/ and web/");
} else {
  fs.writeFileSync(path.join(here, "worker.js"), out);
  console.log(`worker.js built, version ${version}, ${Math.round(out.length / 1024)} KB`);
}
