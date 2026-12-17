import { test } from "node:test";
import assert from "node:assert/strict";
import { DEMO_SCENARIO, simulate, validate } from "../src/core.ts";
import { graficoSVG } from "../src/grafico.ts";

test("demo simulation is deterministic and monotonic", () => {
  const a = simulate(DEMO_SCENARIO);
  const b = simulate(DEMO_SCENARIO);
  assert.deepEqual(a, b);
  assert.equal(a.series.length, DEMO_SCENARIO.years + 1);
  for (let i = 1; i < a.series.length; i++) {
    assert.ok(a.series[i].canopyPct >= a.series[i - 1].canopyPct);
    assert.ok(a.series[i].carbonTPerHa >= a.series[i - 1].carbonTPerHa);
  }
  assert.ok(a.final.canopyPct > 50 && a.final.carbonTotalT > 0);
});

test("more rain and species grow a better forest", () => {
  const dry = simulate({ rainfallMm: 500, species: 5, years: 30, areaHa: 10, survivalPct: 60 });
  const wet = simulate({ rainfallMm: 2000, species: 80, years: 30, areaHa: 10, survivalPct: 90 });
  assert.ok(wet.final.canopyPct > dry.final.canopyPct);
  assert.ok(wet.final.biodiversity > dry.final.biodiversity);
  assert.equal(dry.verdict, "struggling");
});

test("validate rejects out-of-range scenarios", () => {
  assert.equal(validate(DEMO_SCENARIO), null);
  assert.ok(validate({ ...DEMO_SCENARIO, years: 0 }));
  assert.ok(validate({ ...DEMO_SCENARIO, survivalPct: 101 }));
});

test("grafico is deterministic SVG", () => {
  const svg = graficoSVG();
  assert.ok(svg.startsWith("<svg"));
  assert.equal(svg, graficoSVG());
  assert.ok(svg.includes("Forest Lab"));
});
