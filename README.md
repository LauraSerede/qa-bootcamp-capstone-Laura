# Toolshop release 2.4: search, filter and sort tests

Playwright tests for the product search, filter and sort in Toolshop release 2.4, written for my QA bootcamp capstone. The live site, <https://practicesoftwaretesting.com>, stands in for the release.

## How to run the tests

You need [Node.js](https://nodejs.org/) (the current LTS version) and [Git](https://git-scm.com/). From the repo folder, run:

```bash
npm ci
npx playwright install chromium
npx playwright test
```

You should see 7 passed. One of them, S7, passes because it fails as expected (see Known defects).

No `.env` file is needed: the tests use the live site and API addresses unless `TOOLSHOP_URL` or `TOOLSHOP_API_URL` are set. The same tests run in GitHub Actions on every push and pull request to `main`.

## What the suite covers

| Test | Scenario | UI or API |
| --- | --- | --- |
| `tests/search-sort.spec.ts` | S7: search, then sort by price, shows only matching products in price order | UI |
| `tests/search-no-results.spec.ts` | S3: a search with no match shows a clear message | UI |
| `tests/api-search-price.spec.ts` | S8: search combined with a price range | API |
| `tests/api-price-sort.spec.ts` | S5 and S15: the price range edges, in and just out. S6: sort by price covers every page | API |
| `tests/smoke.spec.ts` | The home page loads | UI |

The tests look up their data from the API when they run, because the catalogue changes from day to day. No test hard-codes a product count or id, and none use fixed waits.

I also tested S13, S14, S17 and S18 by hand. The results and evidence are in [docs/test-plan.md](docs/test-plan.md).

## What it doesn't cover

- **Parent categories and more than one category (S4, S16):** the product owner hasn't confirmed how they should work.
- **Sort surviving a filter change, and a minimum price above the maximum (S9, S10):** the price slider is hard to drive reliably, and there wasn't time.
- **Speed (S11):** I can't time results fairly on a shared live site.
- **Other browsers, mobile, accessibility, load and security:** out of scope. The reasons are in the test plan's exclusions.

## Known defects

Full reports with evidence are in [docs/defects.md](docs/defects.md).

| Defect | Severity | Expected failure in the suite |
| --- | --- | --- |
| DEF-001: search for "hammer" misses "Sledgehammer" | High | S7 is marked `test.fail()`. When the defect is fixed, Playwright reports S7 as failing, so remove the mark |
| DEF-002: sorting after a search with spaces around the word shows no products | Medium | None, found by hand |
| DEF-003: an empty search after a search keeps the old results | Medium | None, found by hand |

## Documents

- [docs/test-plan.md](docs/test-plan.md): scope, risks, scenarios and release criteria.
- [docs/defects.md](docs/defects.md): defect reports.
- [docs/release-recommendation.md](docs/release-recommendation.md): my release recommendation.
