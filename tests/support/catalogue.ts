import { APIRequestContext, expect } from '@playwright/test';

export const API_URL = process.env.TOOLSHOP_API_URL ?? 'https://api.practicesoftwaretesting.com';

export type Product = { id: string; name: string; price: number };

// Reads every page of /products, because the API returns 9 products a page.
// Extra query parameters (q, between, sort) are passed straight through.
export async function getAllProducts(
  request: APIRequestContext,
  query: Record<string, string> = {},
): Promise<Product[]> {
  const products: Product[] = [];
  let page = 1;
  let lastPage = 1;
  do {
    const response = await request.get(`${API_URL}/products`, {
      params: { ...query, page: String(page) },
    });
    expect(response.status(), `GET /products page ${page}`).toBe(200);
    const body = await response.json();
    products.push(...body.data.map((p: Product) => ({ id: p.id, name: p.name, price: p.price })));
    lastPage = body.last_page;
    page++;
  } while (page <= lastPage);
  return products;
}

// Picks a word that appears in 3 to 9 product names (so the results fit on one page)
// with at least 3 different prices (so a sort or a price range has something to do).
// The catalogue changes from day to day, so the word is chosen when the test runs.
export function pickSearchWord(products: Product[]): string {
  const words = new Set(products.flatMap((p) => p.name.toLowerCase().match(/[a-z]{4,}/g) ?? []));
  const candidates = [...words]
    .map((word) => ({ word, matches: matching(products, word) }))
    .filter((c) => c.matches.length >= 3 && c.matches.length <= 9)
    .filter((c) => new Set(c.matches.map((p) => p.price)).size >= 3)
    .sort((a, b) => b.matches.length - a.matches.length || a.word.localeCompare(b.word));
  if (candidates.length === 0) {
    throw new Error('No word in the catalogue matches 3 to 9 products with 3 different prices');
  }
  return candidates[0].word;
}

// The product owner's rule: search matches anywhere in the name, and capital letters don't matter.
export function matching(products: Product[], word: string): Product[] {
  return products.filter((p) => p.name.toLowerCase().includes(word.toLowerCase()));
}
