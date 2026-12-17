import { DEMO_SCENARIO, simulate } from "./core.ts";

// Deterministic SVG: carbon (mint) and biodiversity (lime) curves of the demo.
export function graficoSVG(): string {
  const sim = simulate(DEMO_SCENARIO);
  const W = 880, H = 460, x0 = 70, x1 = 830, y0 = 90, y1 = 390;
  const maxCarbon = Math.max(...sim.series.map((p) => p.carbonTPerHa));
  const px = (year: number) => (x0 + (x1 - x0) * year / DEMO_SCENARIO.years).toFixed(1);
  const pyC = (v: number) => (y1 - (y1 - y0) * v / maxCarbon).toFixed(1);
  const pyB = (v: number) => (y1 - (y1 - y0) * v / 100).toFixed(1);
  const line = (pts: string[]) => pts.join(" ");
  const carbon = line(sim.series.map((p) => `${px(p.year)},${pyC(p.carbonTPerHa)}`));
  const bio = line(sim.series.map((p) => `${px(p.year)},${pyB(p.biodiversity)}`));
  const f = sim.final;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="sans-serif">
<rect width="${W}" height="${H}" fill="#08110d"/>
<text x="40" y="44" font-size="24" font-weight="bold" fill="#ecfdf5">ARA 1009 — Forest Lab demo (${DEMO_SCENARIO.years} years)</text>
<rect x="40" y="58" width="14" height="14" rx="3" fill="#34d399"/><text x="62" y="70" font-size="14" fill="#cbd5e1">Carbon tCO2e/ha (final ${f.carbonTPerHa})</text>
<rect x="360" y="58" width="14" height="14" rx="3" fill="#a3e635"/><text x="382" y="70" font-size="14" fill="#cbd5e1">Biodiversity index (final ${f.biodiversity})</text>
<line x1="${x0}" y1="${y1}" x2="${x1}" y2="${y1}" stroke="#334155"/>
<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="#334155"/>
<polyline points="${carbon}" fill="none" stroke="#34d399" stroke-width="4" stroke-linejoin="round"/>
<polyline points="${bio}" fill="none" stroke="#a3e635" stroke-width="4" stroke-linejoin="round"/>
<text x="${x0}" y="${y1 + 28}" font-size="13" fill="#94a3b8">year 0</text>
<text x="${x1 - 60}" y="${y1 + 28}" font-size="13" fill="#94a3b8">year ${DEMO_SCENARIO.years}</text>
<text x="40" y="${H - 18}" font-size="14" fill="#94a3b8">canopy ${f.canopyPct}% · total carbon ${f.carbonTotalT} tCO2e · verdict: ${sim.verdict}</text>
</svg>
`;
}
