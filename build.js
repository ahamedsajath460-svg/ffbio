// Builds a STATIC API (plain .json files) into ./dist  -> GitHub Pages hosts it free. Run: node build.js
const fs = require("fs"), path = require("path");
const BIOS = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "bios.json"), "utf8"));
const OUT = path.join(__dirname, "dist"), PER = 24;
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
const w = (p, o) => { const f = path.join(OUT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(o)); };
const CATS = {}; BIOS.forEach(b => b.categories.forEach(c => CATS[c] = (CATS[c] || 0) + 1));
function paged(name, list) {
  const pages = Math.max(Math.ceil(list.length / PER), 1);
  for (let i = 1; i <= pages; i++) w(`api/${name}/${i}.json`, { page: i, limit: PER, pages, total: list.length, data: list.slice((i - 1) * PER, i * PER) });
}
w("api/health.json", { ok: true, total: BIOS.length });
w("api/categories.json", { total: BIOS.length, categories: CATS });
w("api/all.json", BIOS);
paged("bios", BIOS);
Object.keys(CATS).forEach(c => paged("category/" + c, BIOS.filter(b => b.categories.includes(c))));
BIOS.forEach(b => w(`api/bio/${b.id}.json`, b));
console.log("Built", BIOS.length, "bios ->", OUT);
