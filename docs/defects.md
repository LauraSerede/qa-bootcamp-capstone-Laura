# Defects

Three defects found while testing release 2.4 search, filter and sort on 10 December 2026. Every expected result names its source. Evidence screenshots are in `docs/evidence/`.

## Defect: DEF-001, search misses products where the word sits inside another word

- **Where:** the product list search on the home page, which calls `/products/search?q=`
- **Environment:** Chromium (Playwright 1.65.1), 10 December 2026, <https://practicesoftwaretesting.com>
- **Steps to repeat:**
  1. Open <https://practicesoftwaretesting.com>.
  2. Type "hammer" in the search box and press Search.
  3. Look for "Sledgehammer" in the results.
- **Expected:** every product with "hammer" anywhere in its name is shown: 7 products, including "Sledgehammer" (source: product owner's answers, "Does search match part of a name? Yes, anywhere in the name").
- **Actual:** 6 products are shown, and "Sledgehammer" is missing. `/products/search?q=hammer` returns 6, while `/products?q=hammer` returns all 7.
- **Evidence:**
  - `docs/evidence/def-001-hammer-search.png`
  - The S7 test in `tests/search-sort.spec.ts` fails with "Expected: 7, Received: 6". It is marked `test.fail()` until this is fixed.
- **Severity:** high. A shopper who searches for a product can't find it, so they can't buy it. Under my release criteria, this means hold.

## Defect: DEF-002, sorting after a search with spaces around the word shows no products

- **Where:** the product list search and sort menu on the home page. The sort calls `/products` with the search word
- **Environment:** Chromium (Playwright 1.65.1), 10 December 2026, <https://practicesoftwaretesting.com>
- **Steps to repeat:**
  1. Open <https://practicesoftwaretesting.com>.
  2. Type " pliers ", with a space before and after, in the search box and press Search. 4 products are shown.
  3. Choose "Price (High - Low)" in the sort menu.
- **Expected:** the same 4 pliers, sorted from the highest price to the lowest (source: product owner's answers, "Are spaces at the start or end ignored? Yes", and "Can search, category and price filters be combined? Yes").
- **Actual:** "0 products found for ' pliers '" and "There are no products found." The search ignores the spaces, but the sort sends them to `/products?q=`, which returns 0.
- **Evidence:**
  - `docs/evidence/def-002-spaces-then-sort.png`
  - `GET https://api.practicesoftwaretesting.com/products?q=%20pliers%20` returns `"total":0`.
- **Severity:** medium. The shopper sees an empty shop for products that exist, often from text pasted with a space. They can recover by searching again without the spaces.

## Defect: DEF-003, an empty search after a search keeps the old results

- **Where:** the product list search on the home page
- **Environment:** Chromium (Playwright 1.65.1), 10 December 2026, <https://practicesoftwaretesting.com>
- **Steps to repeat:**
  1. Open <https://practicesoftwaretesting.com>.
  2. Search for "pliers". 4 products are shown.
  3. Clear the search box and press Search.
- **Expected:** the full catalogue is shown (source: product owner's answers, "What does an empty search do? It shows the full catalogue").
- **Actual:** the 4 pliers stay on screen with "Searched for: pliers". No request is sent. After a search with no results, such as "zzzz", the page stays empty.
- **Evidence:** `docs/evidence/def-003-empty-search-after-search.png`
- **Severity:** medium. The shopper can't get back to the full shop by clearing the search, but reloading the page brings it back.
