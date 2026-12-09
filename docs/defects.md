# Defects and possible defects

## DEF-001: search misses products where the word sits inside another word

**Status:** open, confirmed on 10 December 2026 in two separate runs.

**Expected:** searching "hammer" shows every product with "hammer" anywhere in its name. Source: the product owner's answers ("Does search match part of a name? Yes, anywhere in the name").

**Actual:** the site shows 6 products and leaves out "Sledgehammer". The site's search calls `/products/search?q=hammer`, which returns 6. The other endpoint, `/products?q=hammer`, returns all 7.

**Steps:**

1. Open https://practicesoftwaretesting.com.
2. Search for "hammer".
3. Look for "Sledgehammer" in the results.

**Impact:** high. A shopper can't find a product they searched for, so they can't buy it.

**Test:** `tests/search-sort.spec.ts` (S7) is marked with `test.fail()` until this is fixed.

## Possible defects, not yet confirmed in the UI

| ID | What I saw | Expected | Source |
| --- | --- | --- | --- |
| PD-1 | An empty search shows 0 products in the UI. `/products/search?q=` also returns 0 | The full catalogue | Product owner's answers |
| PD-2 | `/products?q=%20pliers%20` (spaces around the word) returns 0. `/products/search` trims the spaces and returns 4 | Spaces at the start or end are ignored | Product owner's answers |
