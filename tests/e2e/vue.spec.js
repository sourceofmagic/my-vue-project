// @ts-check
import { test, expect } from '@playwright/test';

test('на главной странице отображается заголовок', async ({ page }) => {
  await page.goto('http://localhost:5173');

  await expect(page.locator('h1')).toHaveText('Главная страница')
});