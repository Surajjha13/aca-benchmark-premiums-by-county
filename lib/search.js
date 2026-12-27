export const columns = ['County', 'State', 'Plans 2027', 'Insurers 2027', 'Lowest bronze', 'Lowest silver', 'Benchmark 2027', 'Benchmark 2026', 'Change', 'Change %'];
/** Filter by county name, state or FIPS code, then sort. */
export function run(text, { state = 'all', sort = 'county' }, data) {
  const q = text.trim().toLowerCase();
  const found = data.filter((r) => (state === 'all' || r.state === state) && (!q || r.county.toLowerCase().includes(q) || r.fips === q));
  const by = {
    county: (a, b) => a.state.localeCompare(b.state) || a.county.localeCompare(b.county),
    high: (a, b) => b.benchmark_2027 - a.benchmark_2027,
    low: (a, b) => a.benchmark_2027 - b.benchmark_2027,
    rise: (a, b) => (b.change_pct ?? -Infinity) - (a.change_pct ?? -Infinity),
    fall: (a, b) => (a.change_pct ?? Infinity) - (b.change_pct ?? Infinity),
  }[sort];
  const rows = [...found].sort(by).map((r) => ({ cells: [r.county, r.state, r.plans_2027, r.insurers_2027, r.lowest_bronze_2027.toFixed(2), r.lowest_silver_2027.toFixed(2), r.benchmark_2027.toFixed(2), r.benchmark_2026?.toFixed(2) ?? 'not listed', r.change?.toFixed(2) ?? '', r.change_pct === null ? '' : `${r.change_pct.toFixed(1)}%`] }));
  return { rows, note: `${rows.length} ${rows.length === 1 ? 'county' : 'counties'}` };
}
