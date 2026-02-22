import { test, expect } from '@playwright/test';

test.describe('Greeting App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('displays label "Enter Your Name"', async ({ page }) => {
    await expect(page.getByText('Enter Your Name')).toBeVisible();
  });

  test('has text input with placeholder "Type your name here"', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    await expect(input).toBeVisible();
    await expect(input).toHaveAttribute('type', 'text');
  });

  test('has button labeled "Greet"', async ({ page }) => {
    const btn = page.getByRole('button', { name: 'Greet' });
    await expect(btn).toBeVisible();
  });

  test('clicking Greet shows "Hello" with entered name below the button', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });
    const output = page.locator('#greeting-output');

    await input.fill('Alice');
    await btn.click();
    await expect(output).toHaveText('Hello, Alice!');
  });

  test('clicking Greet with empty input shows "Hello, there!"', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });
    const output = page.locator('#greeting-output');

    await input.clear();
    await btn.click();
    await expect(output).toHaveText('Hello, there!');
  });

  test('greeting updates when name changes and button clicked again', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });
    const output = page.locator('#greeting-output');

    await input.fill('Bob');
    await btn.click();
    await expect(output).toHaveText('Hello, Bob!');

    await input.fill('Carol');
    await btn.click();
    await expect(output).toHaveText('Hello, Carol!');
  });

  test('animation container exists and is cleared between runs', async ({ page }) => {
    const container = page.locator('#animation-container');
    await expect(container).toBeAttached();

    const btn = page.getByRole('button', { name: 'Greet' });
    await page.getByPlaceholder('Type your name here').fill('Test');
    await btn.click();

    await page.waitForTimeout(300);
    const hasContentAfterClick = (await container.innerHTML().then(s => s.length)) > 0;
    expect(hasContentAfterClick).toBe(true);

    await page.waitForTimeout(3000);
    const isEmptyAfterAnimation = (await container.innerHTML().then(s => s.trim().length)) === 0;
    expect(isEmptyAfterAnimation).toBe(true);
  });

  test('clicking Greet multiple times triggers animation each time without overlap', async ({ page }) => {
    const container = page.locator('#animation-container');
    const btn = page.getByRole('button', { name: 'Greet' });

    await btn.click();
    await expect(container.locator('div').first()).toBeVisible({ timeout: 3000 });
    const count1 = await container.locator('div').count();
    expect(count1).toBeGreaterThan(0);

    await page.waitForTimeout(2600);
    await btn.click();
    await expect(container.locator('div').first()).toBeVisible({ timeout: 3000 });
    const count2 = await container.locator('div').count();
    expect(count2).toBeGreaterThan(0);
  });
});
