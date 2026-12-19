// Makes worker.test.js: the real worker.js with email swapped for a stub, so tests never send real email.
import fs from "node:fs";
const src = fs.readFileSync(new URL("../worker.js", import.meta.url), "utf8");
let s = src.replace(/import \{ EmailMessage \} from "cloudflare:email";?\n/, "class EmailMessage{constructor(f,t,r){this.from=f;this.to=t;this.raw=r}}\n");
const stub = '    const stub = { send: async (m) => { console.log("TESTMAIL " + m.to + " " + (String(m.raw).match(/Subject: (.*)/) || [])[1]); } };\n    env = { ...env, MAIL: stub, STAFF_MAIL: stub, RESET_TO: "test@example.com" };\n';
for (const h of ["  async fetch(request, env) {\n", "  async scheduled(event, env, ctx) {\n"]) {
  if (s.split(h).length !== 2) { console.error("Can't find: " + h.trim()); process.exit(1); }
  s = s.replace(h, h + stub);
}
if (s === src || !s.includes("class EmailMessage")) { console.error("Email stub not applied"); process.exit(1); }
fs.writeFileSync(new URL("./worker.test.js", import.meta.url), s);
console.log("worker.test.js written");
