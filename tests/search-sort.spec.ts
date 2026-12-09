import { expect, test } from '@playwright/test';
import { ProductListPage } from './pages/ProductListPage';
import { getAllProducts, matching, pickSearchWord } from './support/catalogue';

// Expected result: only products whose name contains the word, ordered from the highest price to the lowest.
// Source: the brief (R6, search, filters and sort work together) and the product owner's answers
// (search matches anywhere in the name and ignores capitals; sort applies to all results).
test('S7: search, then sort by price high to low, shows only matching products in price order', async ({
  page,
  request,
}) => {
  // Known defect DEF-001 (docs/defects.md): the site's search only finds a word at the start of a word
  // in the name. Searching "hammer" misses "Sledgehammer", but the product owner says search matches
  // anywhere in the name. Remove this line when DEF-001 is fixed.
  test.fail(true, 'DEF-001: search misses products where the word sits inside another word');

  const catalogue = await getAllProducts(request);
  const word = pickSearchWord(catalogue);
  const expected = matching(catalogue, word);
  const expectedPrices = expected.map((p) => p.price).sort((a, b) => b - a);

  const productList = new ProductListPage(page);
  await productList.open();
  await productList.search(word);
  await expect(productList.productCards).toHaveCount(expected.length);

  await productList.sortBy('Price (High - Low)');

  await expect.poll(() => productList.productPrices()).toEqual(expectedPrices);
  expect((await productList.productNames()).sort()).toEqual(expected.map((p) => p.name).sort());
});
