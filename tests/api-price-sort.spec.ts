import { expect, test } from '@playwright/test';
import { getAllProducts, Product } from './support/catalogue';

// A real product from the middle of the price list, chosen when the test runs.
function middleProduct(catalogue: Product[]): Product {
  const byPrice = [...catalogue].sort((a, b) => a.price - b.price);
  return byPrice[Math.floor(byPrice.length / 2)];
}

const ids = (products: Product[]) => products.map((p) => p.id).sort();

// Expected result: a range from a product's price to the same price includes that product, and only
// products at exactly that price.
// Source: the brief (R3) and the product owner's answers (both ends of the price range are included).
test('S5: a price range includes a product priced exactly on its edges', async ({ request }) => {
  const catalogue = await getAllProducts(request);
  const product = middleProduct(catalogue);
  const expected = catalogue.filter((p) => p.price === product.price);

  const results = await getAllProducts(request, {
    between: `price,${product.price},${product.price}`,
  });

  expect(ids(results), `products priced exactly ${product.price}`).toEqual(ids(expected));
  expect(ids(results)).toContain(product.id);
});

// Expected result: a range that starts one cent above a product's price leaves that product out,
// and still includes every product inside the range.
// Source: the brief (R3) and the product owner's answers (both ends of the price range are included).
test('S15: a product one cent below the price range is left out', async ({ request }) => {
  const catalogue = await getAllProducts(request);
  const product = middleProduct(catalogue);
  const min = Number((product.price + 0.01).toFixed(2));
  const max = Math.max(...catalogue.map((p) => p.price));
  const expected = catalogue.filter((p) => p.price >= min && p.price <= max);

  const results = await getAllProducts(request, { between: `price,${min},${max}` });

  expect(ids(results)).not.toContain(product.id);
  expect(ids(results), `products from ${min} to ${max}`).toEqual(ids(expected));
});

// Expected result: sorting by price, low to high, orders the whole catalogue across every page,
// so the first product is the cheapest in the shop and no product is lost.
// Source: the brief (R5, R7) and the product owner's answers (sort applies to all results).
// Products with the same price may come in any order (assumption A9).
test('S6: sort by price covers every page, not just the first', async ({ request }) => {
  const catalogue = await getAllProducts(request);

  const sorted = await getAllProducts(request, { sort: 'price,asc' });
  const prices = sorted.map((p) => p.price);

  expect(prices).toEqual([...prices].sort((a, b) => a - b));
  expect(prices[0]).toBe(Math.min(...catalogue.map((p) => p.price)));
  expect(ids(sorted)).toEqual(ids(catalogue));
});
