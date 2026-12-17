import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { criarServidor, PORTA } from "../src/servidor.ts";
import { PAGINA_HTML } from "../src/pagina.ts";
import { DEMO_SCENARIO } from "../src/core.ts";

const server = criarServidor();
let base = "";
before(async () => {
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address();
  base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("health, demo and simulate endpoints", async () => {
  assert.equal(PORTA, 10090);
  const health = await (await fetch(base + "/api/health")).json() as any;
  assert.deepEqual(health, { ok: true, agente: "ara1009", porta: 10090 });
  const demo = await (await fetch(base + "/api/demo")).json() as any;
  assert.equal(demo.series.length, DEMO_SCENARIO.years + 1);
  const sim = await (await fetch(base + "/api/simulate", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(DEMO_SCENARIO),
  })).json() as any;
  assert.equal(sim.verdict, demo.verdict);
  const bad = await fetch(base + "/api/simulate", { method: "POST", body: "{}" });
  assert.equal(bad.status, 400);
});

test("trilingual page: identical dictionary keys, selector, saved preference", () => {
  const sets: Record<string, Set<string>> = {};
  for (const lang of ["en", "pt", "es"]) {
    const start = PAGINA_HTML.indexOf(`"${lang}":{`);
    assert.ok(start >= 0, `missing ${lang} dictionary`);
    const block = PAGINA_HTML.slice(start, PAGINA_HTML.indexOf("}", start));
    sets[lang] = new Set([...block.matchAll(/"([a-zA-Z]+)":/g)].map((m) => m[1]));
    sets[lang].delete(lang);
  }
  assert.deepEqual([...sets.pt].sort(), [...sets.en].sort());
  assert.deepEqual([...sets.es].sort(), [...sets.en].sort());
  for (const want of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1009-lang"]) {
    assert.ok(PAGINA_HTML.includes(want), `page missing ${want}`);
  }
});

test("three READMEs exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"]) {
      assert.ok(text.includes(link), `${f} missing ${link}`);
    }
  }
});
