const { test, expect } = require('@playwright/test');

test.describe('Mini Shop - product catalogue', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/shop');
  });

  test('TC-01: Customer can search for a product', async ({ page }) => {
    await page.getByRole('searchbox', {
      name: 'Search products'
    }).fill('Nimbus 14');

    await page.getByRole('button', {
      name: 'Search'
    }).click();

    await expect(
      page.getByRole('link', {
        name: 'Nimbus 14 Laptop'
      })
    ).toBeVisible();
  });

  test('TC-02: Customer can add a product to the cart', async ({ page }) => {
  const product = page
    .getByRole('list', { name: 'Products' })
    .getByRole('listitem')
    .filter({ hasText: 'Aurora OLED TV' });

  await product.getByRole('button', {
    name: 'Add to cart'
  }).click();

  await expect(
    page.getByRole('link', { name: /cart/i })
  ).toContainText('1');
});
  test('TC-03: Customer can open a product from search results', async ({ page }) => {
    await page.getByRole('searchbox', {
      name: 'Search products'
    }).fill('Nimbus 14');

    await page.getByRole('button', {
      name: 'Search'
    }).click();

    await page.getByRole('link', {
      name: 'Nimbus 14 Laptop'
    }).click();

    await expect(
      page.getByText('Nimbus 14', { exact: false }).first()
    ).toBeVisible();
  });

});