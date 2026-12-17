import { readFileSync } from "node:fs";
import { DEMO_SCENARIO, simulate, validate, type Scenario } from "./core.ts";
import { graficoSVG } from "./grafico.ts";
import { serve } from "./servidor.ts";

const args = process.argv.slice(2).filter((a, i, all) => a !== "--lang" && all[i - 1] !== "--lang");
const cmd = args[0] ?? "demo";

function printSim(s: Scenario): void {
  const sim = simulate(s);
  console.log(`scenario: ${s.rainfallMm} mm/yr · ${s.species} species · ${s.years} years · ${s.areaHa} ha · survival ${s.survivalPct}%`);
  for (const p of sim.series.filter((p) => p.year % 5 === 0 || p.year === s.years)) {
    console.log(`  year ${String(p.year).padStart(2)}  canopy ${p.canopyPct.toFixed(1).padStart(5)}%  carbon ${p.carbonTPerHa.toFixed(1).padStart(6)} tCO2e/ha  biodiversity ${p.biodiversity.toFixed(1).padStart(5)}`);
  }
  console.log(`final: canopy ${sim.final.canopyPct}% · total carbon ${sim.final.carbonTotalT} tCO2e · biodiversity ${sim.final.biodiversity} · verdict: ${sim.verdict}`);
}

switch (cmd) {
  case "--version":
  case "version":
    console.log("ara1009 1.0.0");
    break;
  case "demo":
    console.log("ARA 1009 — Forest Lab · demo (fictional scenario, 2026-12-17)");
    printSim(DEMO_SCENARIO);
    break;
  case "simulate":
  case "simular": {
    if (!args[1]) { console.error("usage: ara1009 simulate <file.json>"); process.exit(2); }
    const s = JSON.parse(readFileSync(args[1], "utf-8")) as Scenario;
    const err = validate(s);
    if (err) { console.error(err); process.exit(1); }
    printSim(s);
    break;
  }
  case "grafico":
    process.stdout.write(graficoSVG());
    break;
  case "serve":
    serve();
    break;
  default:
    console.error("commands: demo | simulate <file.json> | grafico | serve | --version");
    process.exit(2);
}
