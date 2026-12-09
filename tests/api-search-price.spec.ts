import { expect, test } from '@playwright/test';
import { getAllProducts, matching, pickSearchWord } from './support/catalogue';

// Expected result: only products whose name contains the word and whose price is inside the range,
// with both ends of the range included, and none of those products missing.
// Source: the brief (R6, R7) and the product owner's answers (search, category and price filters
// all apply together; both ends of the price range are included; search matches anywhere in the name).
test('S8: search combined with a price range returns only matching products inside the range', async ({
  request,
}) => {
  const catalogue = await getAllProducts(request);
  const word = pickSearchWord(catalogue);
  const matches = matching(catalogue, word);

  // Use real prices as the edges, so the cheapest and the dearest match fall outside the range
  // and at least one product sits exactly on an edge.
  const prices = [...new Set(matches.map((p) => p.price))].sort((a, b) => a - b);
  const min = prices[1];
  const max = prices[prices.length - 2];
  const expected = matches.filter((p) => p.price >= min && p.price <= max);

  const results = await getAllProducts(request, { q: word, between: `price,${min},${max}` });

  for (const product of results) {
    expect(product.name.toLowerCase(), `${product.name} matches "${word}"`).toContain(word);
    expect(product.price, `${product.name} is inside ${min} to ${max}`).toBeGreaterThanOrEqual(min);
    expect(product.price, `${product.name} is inside ${min} to ${max}`).toBeLessThanOrEqual(max);
  }
  expect(results.map((p) => p.id).sort()).toEqual(expected.map((p) => p.id).sort());
});
