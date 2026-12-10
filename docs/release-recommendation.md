# Release recommendation: Toolshop release 2.4, search, filter and sort

**Draft, 11 December 2026. Part 1. To be finished after lunch.**

## Recommendation: hold

Hold release 2.4 until DEF-001 is fixed. Search misses products that match, which my release criteria name as a reason to hold. This assumes the live site matches release 2.4 (A13), which nobody has confirmed.

## The evidence

**Against my release criteria:**

| Criterion | Met? | Evidence |
| --- | --- | --- |
| Ship: every high-impact scenario passes (S1, S5, S6, S7, S8, S12, S15) | No | S5, S6, S8 and S15 pass. S7 fails because of DEF-001. S1 and S12 weren't run as their own tests: S7 covers the same checks and found DEF-001 |
| Ship: no open defect shows shoppers wrong products or wrong prices | No | DEF-001 hides matching products |
| Ship: the assumptions are confirmed by the product owner | No | 6 points were not answered, including parent categories (A4) and whether the live site matches the release (A13) |
| Hold: a defect shows shoppers wrong results, such as matching products missing from a search | Yes | DEF-001 |

**What passed:**

- The price range includes both of its edges, and leaves out a product one cent outside it (S5, S15).
- Sort by price orders the whole catalogue across every page, not just the first (S6).
- Search combined with a price range returns only matching products inside the range, with none missing (S8, API).
- A search with no match shows a clear message (S3), and special characters never broke the page (S13).
- All 7 tests pass locally, from a fresh clone and in 3 green CI runs.

**What failed:**

- **DEF-001 (high):** searching "hammer" shows 6 products and misses "Sledgehammer". The site's search only finds a word at the start of a word, but the product owner says it should match anywhere in the name.
- **DEF-002 (medium):** sorting after a search with spaces around the word shows no products.
- **DEF-003 (medium):** an empty search after a search keeps the old results instead of the full catalogue.
- **S18:** a 300-character search does nothing, with no message. This is against my own assumption, not a decided requirement, so it's a question for the product owner rather than a defect.

## What I didn't test

- Parent categories and more than one category (S4, S16), because the product owner didn't answer how they should work.
- Sort surviving a filter change, and a minimum price above the maximum (S9, S10).
- Speed (S11).
- Other browsers, mobile, accessibility, load and security.

## The biggest risk that remains

DEF-001. Shoppers who search for a product whose name contains the word inside another word, like "Sledgehammer", won't find it and can't buy it. It also stops S7 before it reaches its sort check in the UI, so sort after a search is only proven through the API (S6) and by hand.

After that, the biggest gap is parent categories. In the API, Hand Tools returns 1 product while its sub-category Pliers alone has 5, and I don't know whether that's intended.

## What would change my mind

- **DEF-001 fixed and S7 passing:** I would move to ship with known risks, with DEF-002 and DEF-003 logged as the known risks, if the product owner accepts them.
- **The product owner says search should only match the start of a word:** DEF-001 would no longer be a defect. I'd rerun S7 against the new rule, and recommend ship with known risks if it passes.
- **The product owner confirms parent categories should include their sub-categories:** that would add a new defect, and I'd keep the hold until it's fixed too.
