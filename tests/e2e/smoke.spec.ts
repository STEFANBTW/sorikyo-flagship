import { test, expect } from '@playwright/test';

test.describe('Marketing Site Smoke Tests', () => {
  test('should load the home page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/SoriKyo Systems/);
    // Home page check
    await expect(page.locator('h1')).toContainText('Engineering the');
  });

  test('should navigate to portfolio', async ({ page }) => {
    await page.goto('/portfolio');
    // Portfolio page check
    await expect(page.locator('h1')).toContainText('Selected Works');
  });

  test('should navigate to onboarding', async ({ page }) => {
    await page.goto('/onboarding');
    // Onboarding page check (starts with name question)
    await expect(page.locator('h2')).toContainText('Let\'s start with your name.');
  });
});

test.describe('Onboarding Flow Smoke Test', () => {
  test('should progress through first few steps', async ({ page }) => {
    await page.goto('/onboarding');
    
    // Step 1: Name
    const nameInput = page.locator('input[placeholder="Elon Musk"]');
    await nameInput.fill('Test User');
    await page.click('button:has-text("Continue")');
    
    // Step 2: Email
    await expect(page.locator('h2')).toContainText('What\'s your email?');
    const emailInput = page.locator('input[placeholder="elon@x.com"]');
    await emailInput.fill('test@example.com');
    await page.click('button:has-text("Continue")');
    
    // Step 3: Company
    await expect(page.locator('h2')).toContainText('What company do you represent?');
  });
});
