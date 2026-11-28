// Registry integrity check: every [[link]] target and relation target must
// resolve to a real entity id; kinds must match the category map.
import { entities, parseLead } from "../src/data";
import { categories } from "../src/data/categories";

const ids = new Set(entities.map((e) => e.id));
let problems = 0;

function checkRef(from: string, to: string, where: string) {
  if (!ids.has(to)) {
    console.log(`BROKEN [${where}] ${from} -> ${to}`);
    problems++;
  }
}

let links = 0;
let relations = 0;
for (const e of entities) {
  // lead + notes may contain [[links]]
  const texts: string[] = [e.lead];
  for (const f of e.facts ?? []) texts.push(f.label, f.value, f.note ?? "");
  for (const r of e.relations ?? []) texts.push(r.note ?? "");
  for (const h of e.history ?? []) {
    texts.push(h.headline, h.lead ?? "");
    for (const f of h.facts ?? []) texts.push(f.label, f.value, f.note ?? "");
  }
  for (const t of texts) {
    for (const tok of parseLead(t)) {
      if (tok.type === "link") {
        links++;
        checkRef(e.id, tok.target!, "link");
      }
    }
  }
  for (const r of e.relations ?? []) {
    relations++;
    checkRef(e.id, r.to, "relation");
    if (r.to === e.id) {
      console.log(`SELF-RELATION ${e.id}`);
      problems++;
    }
  }
  // extras keys check for countries
  const cat = categories.find((c) => c.kind === e.kind);
  if (!cat) {
    console.log(`NO CATEGORY for kind ${e.kind} (${e.id})`);
    problems++;
  }
}

// duplicate names (not fatal, but worth knowing)
const byName = new Map<string, number>();
for (const e of entities) byName.set(e.name, (byName.get(e.name) ?? 0) + 1);
for (const [n, c] of byName) if (c > 1) console.log(`DUPLICATE NAME: ${n} x${c}`);

console.log(`\nentities=${entities.length} links=${links} relations=${relations} problems=${problems}`);
console.log(
  `kinds: ${Object.entries(
    entities.reduce<Record<string, number>>((acc, e) => ({ ...acc, [e.kind]: (acc[e.kind] ?? 0) + 1 }), {}),
  )
    .map(([k, v]) => `${k}:${v}`)
    .join(" ")}`,
);
process.exit(problems > 0 ? 1 : 0);
