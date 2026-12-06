const { test, expect } = require('@playwright/test');

test.describe('Mini Shop - product catalogue', () => {
  test('TC-01: Customer can search for Nimbus 14', async ({ page }) => {
    await page.goto('/shop');

    await test.step('Search for the laptop', async () => {
      await page
        .getByRole('searchbox', { name: 'Search products' })
        .fill('Nimbus 14');

      await page.getByRole('button', { name: 'Search' }).click();
    });

    await test.step('Verify the matching product', async () => {
      await expect(page.getByText('1 product')).toBeVisible();

      await expect(
        page.getByRole('link', { name: 'Nimbus 14 Laptop' })
      ).toBeVisible();
    });

    await test.step('Open the product', async () => {
      await page.getByRole('link', {
        name: 'Nimbus 14 Laptop'
      }).click();

      await expect(
        page.getByRole('heading', {
          name: 'Nimbus 14 Laptop',
          level: 1
        })
      ).toBeVisible();
    });
  });
});