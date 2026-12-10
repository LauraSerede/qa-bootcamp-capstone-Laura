# Release recommendation: Toolshop release 2.4, search, filter and sort

**Final, 11 December 2026.** Every claim below links to a test, a defect report or a screenshot.

## Recommendation: hold

Hold release 2.4 until [DEF-001](defects.md#defect-def-001-search-misses-products-where-the-word-sits-inside-another-word) is fixed. Search misses products that match, and my [release criteria](test-plan.md#7-release-criteria) name that as a reason to hold.

This rests on one assumption nobody has confirmed: that the live site matches release 2.4 (A13 in the [test plan](test-plan.md#3-assumptions)). If it doesn't, my results need repeating on the real release.

## Against my release criteria

| Criterion | Met? | Evidence |
| --- | --- | --- |
| Ship: every high-impact scenario passes (S1, S5, S6, S7, S8, S12, S15) | No | S5, S6, S8 and S15 pass. S7 fails because of DEF-001. S1 and S12 weren't run as their own tests, because S7 does the same checks. See the last column of the [scenarios](test-plan.md#5-scenarios) |
| Ship: no open defect shows shoppers wrong products or wrong prices | No | DEF-001 hides matching products |
| Ship: the product owner confirms the assumptions | No | 6 points are unanswered, including parent categories (A4) and whether the live site matches the release (A13) |
| Hold: a defect shows shoppers wrong results, such as matching products missing from a search | Yes | [DEF-001](defects.md#defect-def-001-search-misses-products-where-the-word-sits-inside-another-word) |

## What I tested, and the evidence

I started with the riskiest areas: search combined with filters and sort, the price range edges, and sort across pages. A wrong result in any of these shows shoppers the wrong products or prices.

**What passed:**

| What | Scenario | Evidence |
| --- | --- | --- |
| A price range includes a product priced exactly on its edges | S5 | [tests/api-price-sort.spec.ts](../tests/api-price-sort.spec.ts) |
| A product one cent outside the range is left out | S15 | [tests/api-price-sort.spec.ts](../tests/api-price-sort.spec.ts) |
| Sort by price orders the whole catalogue across every page | S6 | [tests/api-price-sort.spec.ts](../tests/api-price-sort.spec.ts) |
| Search with a price range returns only matching products inside the range, with none missing | S8 | [tests/api-search-price.spec.ts](../tests/api-search-price.spec.ts) |
| A search with no match shows a clear message | S3 | [tests/search-no-results.spec.ts](../tests/search-no-results.spec.ts) |
| Special characters never break the page | S13, by hand | [screenshot](evidence/s13-apostrophe.png) |

All 7 tests pass locally, from a fresh clone and in [CI](https://github.com/LauraSerede/qa-bootcamp-capstone-Laura/actions). S7 counts as passing because it is marked as an expected failure for DEF-001.

**What failed:**

| Defect | Severity | Evidence |
| --- | --- | --- |
| DEF-001: searching "hammer" shows 6 products and misses "Sledgehammer". The product owner says search matches anywhere in the name | High | [report](defects.md#defect-def-001-search-misses-products-where-the-word-sits-inside-another-word), [screenshot](evidence/def-001-hammer-search.png), [S7 test](../tests/search-sort.spec.ts) |
| DEF-002: sorting after a search with spaces around the word shows no products | Medium | [report](defects.md#defect-def-002-sorting-after-a-search-with-spaces-around-the-word-shows-no-products), [screenshot](evidence/def-002-spaces-then-sort.png) |
| DEF-003: an empty search after a search keeps the old results | Medium | [report](defects.md#defect-def-003-an-empty-search-after-a-search-keeps-the-old-results), [screenshot](evidence/def-003-empty-search-after-search.png) |

**A question for the product owner, not a defect:** a 300-character search does nothing, with no message ([screenshot](evidence/s18-long.png)). That breaks my assumption A19, but the product owner hasn't decided on a maximum length.

## What I didn't test, and the risk the business accepts

| Gap | The risk if we ship |
| --- | --- |
| Parent categories (S4). In the API on 11 December, Hand Tools returns 8 products, but its sub-categories Hammer and Pliers have 12 between them | Shoppers who pick a parent category miss products. I don't know if that's intended, because the product owner didn't answer A4 |
| More than one category (S16) | Combined categories could show wrong products |
| Sort surviving a filter change, and a minimum price above the maximum (S9, S10) | A shopper's sort could reset without warning |
| Search combined with filters in the UI. S8 checks it through the API, and S7 stops at DEF-001 before its sort check | The UI could combine them differently from the API |
| Speed (S11) | Results could be slower than about 2 seconds under real load |
| Other browsers, mobile, accessibility, load and security | Out of scope, see the [exclusions](test-plan.md#2-exclusions) |

## The biggest risk that remains

DEF-001. Shoppers who search for a word that sits inside a product's name, like "hammer" in "Sledgehammer", won't find that product and can't buy it.

## What would change my mind

- **DEF-001 fixed and S7 passing:** I'd move to ship with known risks, with DEF-002 and DEF-003 as the known risks, if the product owner accepts them.
- **The product owner says search should only match the start of a word:** DEF-001 would no longer be a defect. I'd rerun S7 against that rule, and recommend ship with known risks if it passes.
- **The product owner says parent categories should include their sub-categories:** that's a second high-impact defect, and I'd keep the hold until it's fixed too.

## What I'd do next

1. Retest DEF-001 as soon as a fix is available, and remove the `test.fail()` mark from S7 once it passes.
2. Get answers on A4 and A13 from the product owner, then automate S4.
3. Automate S17 and S14 so DEF-002 and DEF-003 are caught automatically once they're fixed.
