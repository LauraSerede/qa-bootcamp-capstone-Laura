import { expect, test } from '@playwright/test';
import { ProductListPage } from './pages/ProductListPage';
import { getAllProducts, matching } from './support/catalogue';

// Expected result: no products, and a clear message saying nothing was found, never a blank page.
// Source: the brief (R9) and the product owner's answers ("A clear message, never a blank page").
test('S3: a search with no match shows a clear no-results message', async ({ page, request }) => {
  const word = 'zzzz';
  // Guard the test data: make sure no product really contains the word today.
  expect(matching(await getAllProducts(request), word)).toHaveLength(0);

  const productList = new ProductListPage(page);
  await productList.open();
  await productList.search(word);

  await expect(productList.productCards).toHaveCount(0);
  await expect(page.getByText(/no products/i)).toBeVisible();
});
