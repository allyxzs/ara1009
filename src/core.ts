// Forest Lab core: deterministic restoration simulation.
// Logistic canopy growth driven by rainfall and species mix; carbon stock
// follows canopy, biodiversity follows species richness and canopy maturity.

export interface Scenario {
  rainfallMm: number;    // mean annual rainfall
  species: number;       // native species planted
  years: number;         // simulation horizon
  areaHa: number;
  survivalPct: number;   // seedling survival, 0-100
}

export interface YearPoint {
  year: number;
  canopyPct: number;
  carbonTPerHa: number;
  carbonTotalT: number;
  biodiversity: number; // 0-100 index
}

export interface Simulation {
  scenario: Scenario;
  series: YearPoint[];
  final: YearPoint;
  verdict: string; // thriving | establishing | struggling
}

const round1 = (v: number): number => Math.round(v * 10) / 10;

export function validate(s: Scenario): string | null {
  if (!(s.rainfallMm >= 0 && s.rainfallMm <= 4000)) return "rainfallMm out of range 0-4000";
  if (!(s.species >= 1 && s.species <= 500)) return "species out of range 1-500";
  if (!(s.years >= 1 && s.years <= 100)) return "years out of range 1-100";
  if (!(s.areaHa > 0 && s.areaHa <= 100000)) return "areaHa out of range";
  if (!(s.survivalPct >= 0 && s.survivalPct <= 100)) return "survivalPct out of range 0-100";
  return null;
}

export function simulate(s: Scenario): Simulation {
  const rainFactor = Math.min(1, s.rainfallMm / 1600);           // saturates ~1600 mm
  const mixFactor = 0.55 + 0.45 * Math.min(1, s.species / 60);   // richer mix grows steadier
  const survival = s.survivalPct / 100;
  const carrying = 96 * rainFactor * (0.6 + 0.4 * survival);      // max canopy %
  const rate = 0.16 * (0.4 + 0.6 * rainFactor) * mixFactor;      // logistic rate /yr
  const series: YearPoint[] = [];
  for (let y = 0; y <= s.years; y++) {
    const canopy = carrying / (1 + Math.exp(-rate * (y - 9)));
    const carbonPerHa = 1.55 * canopy * (0.7 + 0.3 * mixFactor); // tCO2e/ha, illustrative
    const richness = Math.min(1, s.species / 80);
    const biodiversity = 100 * richness * (canopy / 100) ** 0.6 * (0.5 + 0.5 * survival);
    series.push({
      year: y,
      canopyPct: round1(canopy),
      carbonTPerHa: round1(carbonPerHa),
      carbonTotalT: round1(carbonPerHa * s.areaHa),
      biodiversity: round1(Math.min(100, biodiversity)),
    });
  }
  const final = series[series.length - 1];
  const verdict = final.canopyPct >= 65 && final.biodiversity >= 45 ? "thriving"
    : final.canopyPct >= 35 ? "establishing" : "struggling";
  return { scenario: s, series, final, verdict };
}

export const DEMO_SCENARIO: Scenario = {
  rainfallMm: 1450, species: 48, years: 30, areaHa: 120, survivalPct: 82,
};
