# Test plan: Toolshop release 2.4, product search, filter and sort

This plan explains how I will test the new way shoppers find products on the Toolshop, so I can give the product owner a ship, hold or ship-with-known-risks recommendation on Friday.

**Status:** final, 11 December 2026. Updated on 10 December with the product owner's answers, and on 11 December to match what I built.

**What changed after the product owner's answers:**

- 5 assumptions are now settled by the product owner (A1, A2, A3, A6, A11), and their scenarios use the answers as their source.
- 4 answers covered things I hadn't asked about: spaces around the search word, special characters, sort covering all results, and filters combining. They are now A14 to A17.
- 3 answers said "not decided": products with the same price, mobile and accessibility, and a maximum search length. I kept or added an assumption for each (A9, A18, A19).
- A2 is stricter: an empty search must show the full catalogue, so prompting the shopper no longer passes S14.
- New scenarios: S17 (spaces around the search word) and S18 (a very long search).
- Risks: "search misses products that match" moved to the top, because I confirmed it (DEF-001 in `docs/defects.md`). I added two risks, an empty search and spaces around the word, which I later confirmed as DEF-003 and DEF-002.
- 6 of my unclear points were not answered (A4, A5, A7, A8, A10, A13), so they stay as assumptions. The biggest is A4, parent categories.

## 1. Scope

I test the product owner's requirements, written here in my own words:

| ID | Requirement |
| --- | --- |
| R1 | A shopper can type part or all of a product's name and get the products that match. |
| R2 | A shopper can narrow the results to a category. |
| R3 | A shopper can narrow the results to a price range. |
| R4 | A shopper can sort the results by name. |
| R5 | A shopper can sort the results by price. |
| R6 | Search, filters and sort work together, and the results respect all of them at once. |
| R7 | The results are accurate: every product shown matches, and none that match are missing. |
| R8 | The results come back quickly. |
| R9 | The results are easy to understand. |

The features and behaviours I will test:

| Area | Requirements | Why |
| --- | --- | --- |
| Search by name: part of a name, any case, no match, empty search, special characters | R1, R7, R9 | Shoppers who can't find a product can't buy it |
| Category filter, including parent categories and more than one category | R2, R7 | Already seen: a parent category leaves out its sub-categories' products |
| Price range filter, including the exact edges and a minimum above the maximum | R3, R7, R9 | Wrong edges hide affordable products or show ones the shopper can't afford |
| Sort by name and by price, in both directions, across all pages | R4, R5 | The first product a shopper sees must really be the cheapest or first A to Z |
| Search, filters and sort together | R6 | `/products/search` ignores sort and price range, so combinations are the riskiest area |
| The UI against the API: the same products, prices and counts | R7 | The API is the source of truth for what the shop really holds |
| How long results take to appear | R8 | Slow results lose shoppers, and the live site has been slow this week |
| Messages: no results, result count, active filters | R9 | A blank page looks broken |

## 2. Exclusions

| Not tested | Why |
| --- | --- |
| Bookmarking or sharing a search (the address doesn't change after a search) | The brief asks for the right results on screen, not for a search that can be saved or sent. The address never changes after a search, so sharing isn't part of this release and there is nothing to test. A shopper who can't share a search can still search again, so the impact is low. Logged as an observation for the product owner |
| Sorting by CO₂ rating | Not in the product owner's requirements |
| Brand and rental filters | Not in the brief |
| Load testing, meaning many shoppers at once | I can't load-test a shared live site responsibly. I only time single searches |
| Browsers other than Chromium, and mobile layouts | Not enough time in three days, and the product owner says mobile is not decided for this release (A18). Named as a risk in the recommendation |
| A full accessibility audit | A separate kind of testing with its own tools, and the product owner says accessibility is not decided for this release (A18). Anything obvious is noted |
| Security testing beyond special characters | Not in the brief, and not appropriate against a shared live site |

## 3. Assumptions

The product owner answered on 10 December. Where they answered, the answer is the source. Where they didn't answer, or said "not decided", I keep an assumption.

| ID | Unclear point | Answer or assumption | Source |
| --- | --- | --- | --- |
| A1 | How search matches | Search matches anywhere in the name, and capital letters don't matter | Product owner's answers |
| A2 | What an empty search does | It shows the full catalogue | Product owner's answers |
| A3 | What a no-match search shows | A clear message, never a blank page | Product owner's answers |
| A4 | Whether a parent category includes its sub-categories | It does | My assumption, not answered |
| A5 | Whether more than one category can be picked | It can | My assumption, not answered |
| A6 | Whether the price range includes its edges | Both ends are included | Product owner's answers |
| A7 | What happens when the minimum is above the maximum | A message appears, not a silent empty page | My assumption, not answered |
| A8 | Whether prices include tax | Prices are filtered exactly as displayed | My assumption, not answered |
| A9 | The order of products with the same price | Any order is acceptable, as long as the products around them are in order | My assumption. The product owner says not decided |
| A10 | Whether sort and filters survive a change | They stay in place when another filter or the search changes | My assumption, not answered |
| A11 | What "quick" means | Within about 2 seconds under normal conditions | Product owner's answers |
| A12 | What "easy to understand" means | A result count, visible active filters and a clear no-results message | My assumption. Only the no-results message is answered (A3) |
| A13 | Whether the live site matches the release | It does. My recommendation depends on this | My assumption, not answered |
| A14 | Spaces at the start or end of a search | They are ignored | Product owner's answers. I didn't think to ask this |
| A15 | Special characters in a search | They are treated as plain text and must never break the page | Product owner's answers |
| A16 | Whether sort covers all results or only the visible page | All results | Product owner's answers |
| A17 | Whether search, category and price filters combine | Yes, they all apply together | Product owner's answers |
| A18 | Mobile and accessibility | Out of scope for this release | My assumption. The product owner says not decided |
| A19 | A maximum search length | There is no maximum, and a very long search must not break the page | My assumption. The product owner says not decided |

## 4. Risks

Riskiest first. Updated on 10 December: the first row moved up from fifth after I confirmed it, and the rows for an empty search and for spaces are new.

| Risk | Likelihood | Impact | Why | A test idea |
| --- | --- | --- | --- | --- |
| Search misses products that match | High (confirmed, DEF-001) | High | The site's search for "hammer" misses "Sledgehammer". A product that can't be found can't be bought | S1, S2, S7 |
| Search combined with a price filter or sort returns the wrong products | Medium | High | `/products/search` ignores `sort` and `between`. If any screen uses it, shoppers see products outside their budget or in the wrong order | S7, S8 |
| A parent category leaves out its sub-categories' products | High | Medium | Seen in the API: Hand Tools returns 1 product while its sub-category Pliers alone has 5 | S4 |
| The price filter wrongly includes or excludes products at the exact edges | Medium | High | Shoppers miss products they can afford, or see ones they can't | S5 |
| Sort only sorts the page on screen | Low | High | The cheapest product could be on page 3 and never seen | S6 |
| An empty search after a search keeps the old results instead of the full catalogue | High (confirmed, DEF-003) | Medium | Shoppers can't get back to the full shop by clearing the search | S14 |
| Spaces around the search word give no results after sorting | High (confirmed, DEF-002) | Medium | Text pasted with a space shows an empty shop once the shopper sorts | S17 |
| Results load slowly | Medium | Medium | One API test run took 22 seconds this week | S11 |
| Filters or sort reset without warning | Medium | Medium | Shoppers see results they didn't ask for | S9 |
| No clear message when nothing matches | Medium | Medium | A blank page looks broken | S3, S10 |
| The UI shows a different price or count from the API | Low | High | Shoppers would pay a different price from the one shown | S12 |
| Special characters in a search break the page | Low | Medium | A typo could show an error page | S13 |

## 5. Scenarios

Every expected result comes from one of these sources, never from what the app does today:

- **Brief:** the requirements R1 to R9 in Scope.
- **Product owner's answers:** given on 10 December, listed in Assumptions with that source.
- **Assumption:** the points in Assumptions that the product owner didn't answer or hasn't decided.
- **API documentation:** the published spec at <https://api.practicesoftwaretesting.com/api/documentation>.

S14 to S16 cover assumptions that had no scenario of their own.

**What I built, as of 11 December:** 6 scenarios automated (S3, S5, S6, S7, S8, S15), 4 tested by hand (S13, S14, S17, S18) and 8 skipped (S1, S2, S4, S9, S10, S11, S12, S16), each with its reason in the last column.

| ID | Type | Scenario | Steps | Expected result | Source of the expected result | UI or API | What I did |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S1 | Positive | Search finds matching products | 1. Take a word from a real product name, looked up from `/products`. 2. Search for it on the site. 3. Search for it with `/products/search?q=`. | Every product with the word anywhere in its name is shown, and the UI list matches the API list | Brief (R1, R7), product owner's answers (A1), API documentation | UI and API | **Skipped** as its own test. S7 does the same check, every matching product shown, and found DEF-001 |
| S2 | Positive | Search ignores case and matches part of a word | 1. Search the S1 word in upper case. 2. Search a shorter part of it. | The same products as S1 | Brief (R1), product owner's answers (A1) | API | **Skipped.** Lower risk than the combinations, and S7's partial-word match is what found DEF-001 |
| S3 | Negative | Search with no match | 1. Search for a word no product contains, such as "zzzz". | A clear no-results message, not a blank page | Brief (R9), product owner's answers (A3) | UI | **Automated.** Passes. `tests/search-no-results.spec.ts` |
| S4 | Positive | A parent category includes its sub-categories | 1. Look up a parent category and its sub-categories from `/categories/tree`. 2. Filter by the parent. 3. Filter by each sub-category. | The parent's results include every product from its sub-categories | Brief (R2), assumption A4 | API, then UI | **Skipped.** The product owner didn't answer A4, so I have no source for the expected result |
| S5 | Boundary | The price range includes its edges | 1. Take a real product's price from the API. 2. Set the range from that price to that price. | That product appears, and no product outside the range does | Brief (R3), product owner's answers (A6) | API | **Automated.** Passes. `tests/api-price-sort.spec.ts` |
| S6 | Positive | Sort by price covers every page | 1. Sort by price, low to high. 2. Read the first product. 3. Read the prices on every page. | The first product is the cheapest in the shop, and prices never go down across pages | Brief (R5, R7), product owner's answers (A16) | API | **Automated.** Passes. `tests/api-price-sort.spec.ts` |
| S7 | Positive | Search, then sort | 1. Search for a word with several matches. 2. Sort by price, high to low. | Only matching products, in price order | Brief (R6), product owner's answers (A1, A16, A17) | UI | **Automated.** Fails as expected, marked `test.fail()` for DEF-001. `tests/search-sort.spec.ts` |
| S8 | Positive | Search, then filter by price | 1. Search for a word with several matches. 2. Set a price range that excludes some of them. | Only matching products, all inside the range | Brief (R6), product owner's answers (A6, A17) | API | **Automated.** Passes. `tests/api-search-price.spec.ts` |
| S9 | Positive | Sort survives a filter change | 1. Sort by price. 2. Change the price range. | The sort is still applied | Brief (R6), assumption A10 | UI | **Skipped.** The price slider is hard to drive reliably, and there wasn't time to do it well |
| S10 | Negative | Minimum price above the maximum | 1. Set the minimum above the maximum. | A clear message, not a silent empty page | Brief (R3, R9), assumption A7 | UI | **Skipped.** Not enough time. The slider may not allow it at all |
| S11 | Positive | Results appear quickly | 1. Time a search, a filter and a sort, from the shopper's action to results on screen. | Within 2 seconds | Brief (R8), product owner's answers (A11) | UI | **Skipped.** I can't time it fairly on a shared live site. No search felt slow while testing |
| S12 | Positive | The UI and API agree on prices and count | 1. Run the same search in the UI and the API. 2. Compare the products, prices and count. | They match exactly | Brief (R7), API documentation | UI and API | **Skipped** as its own test. S7 compares the UI's names and prices with the API's catalogue for the searched products |
| S13 | Negative | Special characters don't break search | 1. Search for "50%", a quote mark and an apostrophe. | The characters are searched as plain text: results or a no-results message, never an error page | Brief (R1, R9), product owner's answers (A15) | UI | **Tested by hand,** 11 December. **Pass:** "50%", an apostrophe and `<b>` show a no-results message, and no page errors. Observation: `claw"` shows 3 claw hammers, so the quote is dropped, not searched as plain text. Evidence `docs/evidence/s13-apostrophe.png` |
| S14 | Negative | Empty search | 1. Leave the search box empty and search. | The full catalogue is shown | Brief (R9), product owner's answers (A2) | UI | **Tested by hand,** 10 December. **Fail:** on a fresh page an empty search keeps the full catalogue, but after a search it keeps the old results. DEF-003, evidence `docs/evidence/def-003-empty-search-after-search.png` |
| S15 | Boundary | A product just outside the price range is left out | 1. Take a real product's price from the API. 2. Set the minimum one cent above it. | That product does not appear | Brief (R3), product owner's answers (A6) | API | **Automated.** Passes. `tests/api-price-sort.spec.ts` |
| S16 | Positive | More than one category | 1. Look up two category ids from `/categories/tree`. 2. Filter by both. | Products from both categories, and none from others | Brief (R2), assumption A5 | API | **Skipped.** Not enough time, and A5 wasn't answered |
| S17 | Positive | Spaces around the search word are ignored | 1. Search the S1 word with a space before and after it, in the UI and with `/products?q=`. 2. Sort the results. | The same products as S1, before and after sorting | Product owner's answers (A14) | UI and API | **Tested by hand,** 10 December. **Fail:** " pliers " finds 4, then sorting shows 0. DEF-002, evidence `docs/evidence/def-002-spaces-then-sort.png` |
| S18 | Negative | A very long search | 1. Search for 300 characters. | Results or a no-results message, never an error page | Brief (R9), assumption A19 | UI | **Tested by hand,** 11 December. **Fail against my assumption A19:** a 300-character search does nothing. No request, no message, and the old products stay. Not a confirmed defect, because the product owner hasn't decided on a maximum. A question for them. Evidence `docs/evidence/s18-long.png` |

## 6. Test data and environment

**Where I test:**

- The live site, https://practicesoftwaretesting.com, and its API, https://api.practicesoftwaretesting.com. The live site stands in for release 2.4.
- Chromium only, locally and in GitHub Actions on every push and pull request.

**The data I need:**

- Search words taken from real product names.
- Category and sub-category ids, from `/categories/tree`.
- Real product prices, for the price edges.
- The cheapest product in the shop, from `/products?sort=price,asc`.

**How I handle the data:** the catalogue changes during the week. On different days I saw 50, 55 and 58 products, and the category ids changed overnight. So no test hard-codes a product count, a product id or a category id. Every test looks up its data from the API when it runs, and UI tests wait with Playwright's retrying assertions, never with fixed sleeps.

## 7. Release criteria

My recommendation depends on the live site matching release 2.4 (A13). If I can't confirm that, my recommendation will be conditional on it.

| Recommendation | When |
| --- | --- |
| **Ship** | Every high-impact scenario passes (S1, S5, S6, S7, S8, S12, S15), no defect is open that shows shoppers wrong products or wrong prices, and the assumptions are confirmed by the product owner. |
| **Ship with known risks** | Every high-impact scenario passes, but medium-impact defects remain open, such as a missing no-results message, slow results now and then, or a parent category that leaves out sub-categories. Each one is logged with its impact and a workaround, and the product owner accepts them. |
| **Hold** | Any defect that shows shoppers wrong results: products outside the price range, a wrong sort order, matching products missing from a search, or a UI price that differs from the API. Also hold if search, filter or sort doesn't work at all. |
