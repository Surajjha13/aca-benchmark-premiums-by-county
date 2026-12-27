# 2027 ACA benchmark premiums by county

What a 40-year-old pays before any tax credit in 592 counties across Florida, Michigan, North Carolina, Ohio and Texas, and how far the benchmark moved from 2026.

**Use it here: https://surajjha13.github.io/aca-benchmark-premiums-by-county/**

It runs in the browser with no dependencies, no analytics and no server.

## What the columns mean

The benchmark is the second-lowest-priced silver plan in a county. Premium tax credits are worked out from it, so a change in the benchmark changes what people with a credit can get, whichever plan they choose.

Prices are monthly dollars for one adult aged 40, before any tax credit. Child-only plans are left out.

## Where the numbers come from

They are computed from the plan year 2026 and 2027 Individual Medical landscape files published by CMS at [data.healthcare.gov](https://data.healthcare.gov/qhp-landscape-files), downloaded on December 13, 2026.

- Each county counts once. Nothing is weighted by enrollment, so averages of this file will not match KFF's statewide figures.
- Where a county lists a single silver plan, that plan stands in as the benchmark.
- CMS can republish the files. Check HealthCare.gov before you choose a plan.

To turn a benchmark into a credit for one household, use the [premium tax credit estimator](https://insuremath.com/tools/aca-premium-tax-credit-estimator/).

## Data files

| File | Rows | What it holds |
|---|---:|---|
| `data/county-premiums` (`.csv`, `.json`) | 592 | One row per county with plan and insurer counts, three premiums and the change from 2026 |

## Use the code

Plain ES modules for browsers and Node 18+. `npm test` runs the tests.

```js
import { readFile } from 'node:fs/promises';

const counties = JSON.parse(await readFile('data/county-premiums.json'));
counties.filter((c) => c.state === 'FL' && c.change_pct > 10).length;
```

## License

Code: [MIT](LICENSE). Data files in `data/`: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), with credit to [InsureMath](https://insuremath.com/). Made by the author of [InsureMath](https://insuremath.com/).
