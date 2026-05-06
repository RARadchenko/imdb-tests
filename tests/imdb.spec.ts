import { test, expect } from '@playwright/test';

test.describe('IMDb autotests', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.imdb.com/', { waitUntil: 'commit' });
  });

  test('Сценарій 1: Пошук фільму', async ({ page }) => {
    const searchInput = page.locator('input[name="q"]');
    await searchInput.fill('Inception');
    await searchInput.press('Enter');
    
    await page.waitForSelector('[data-testid="find-results-section-title"], .findHeader');
    await expect(page).toHaveURL(/find/);
    await expect(page.locator('body')).toContainText('Inception');
  });

  test('Сценарій 2: Неіснуючий фільм', async ({ page }) => {
    const searchInput = page.locator('input[name="q"]');
    await searchInput.fill('zxcvbnm123');
    await searchInput.press('Enter');
    await page.waitForSelector('[data-testid="find-results-section-title"], .findHeader');
    await page.waitForTimeout(1000); 
    await expect(page.locator('body')).toContainText(/No results found/i);
  });

  test('Сценарій 3: Toп 250', async ({ page }) => {
    await page.goto('https://www.imdb.com/chart/top/');
    const firstMovie = page.locator('main a[href*="/title/"]').first();
    await firstMovie.click();
    await expect(page).toHaveURL(/title/);
    await expect(page.locator('h1')).toBeVisible();
  });

  test('Сценарій 4: некоректний email', async ({ page }) => {
    await page.goto('https://www.imdb.com/registration/signin?u=%2Fchart%2Ftop%2F&ref_=chttp_nv_generic_lgin&subPageType=sign_in');
    await page.click('[data-testid="sign_in_option_IMDB"]');
    const emailInput = page.locator('#ap_email');
    await emailInput.waitFor({ state: 'visible' });
    await emailInput.fill('user_test_domain.com');
    const passwordInput = page.locator('#ap_password');
    await passwordInput.fill('Pass123!');

    await page.click('#signInSubmit');
    const errorBox = page.locator('#auth-error-message-box, .a-alert-error').first();
    await expect(errorBox).toBeVisible({ timeout: 10000 });
    
    await expect(page.locator('body')).toContainText(/Enter a valid email|address|problem/i);
  });
});