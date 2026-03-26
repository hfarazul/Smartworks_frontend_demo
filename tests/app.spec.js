import { test, expect } from '@playwright/test';

test.describe('Cortivo AI — Workspace', () => {
  test('loads workspace with quarter header', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1 >> text=Q4 FY26')).toBeVisible();
    await expect(page.locator('.annual-badge')).toBeVisible();
    await expect(page.locator('.countdown-number')).toHaveText('12');
  });

  test('shows readiness meter at 67%', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('67%')).toBeVisible();
    await expect(page.getByText('2 of 3 fully analyzed')).toBeVisible();
  });

  test('shows competitor checklist with 3 competitors', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('table a:has-text("Awfis")')).toBeVisible();
    await expect(page.locator('table a:has-text("WeWork India")')).toBeVisible();
    await expect(page.locator('table a:has-text("IndiQube")')).toBeVisible();
  });

  test('shows guidance scorecard cards', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('FY26 Guidance Scorecard')).toBeVisible();
    await expect(page.locator('.scorecard-verdict.strong')).toBeVisible();
  });

  test('shows recent briefs', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Q3 FY26 Prep Brief')).toBeVisible();
    await expect(page.getByText('Q4 FY25 Prep Brief')).toBeVisible();
  });
});

test.describe('Navigation', () => {
  test('navigates to all main pages', async ({ page }) => {
    await page.goto('/');

    await page.locator('.nav-item:has-text("Documents")').click();
    await expect(page.locator('h1:has-text("Documents")')).toBeVisible();

    await page.locator('.nav-item:has-text("Competitors")').click();
    await expect(page.locator('h1:has-text("Competitors")')).toBeVisible();

    await page.locator('.nav-item:has-text("Peer Comparison")').click();
    await expect(page.locator('h1:has-text("Peer Comparison")')).toBeVisible();

    await page.locator('.nav-item:has-text("Prep Brief")').click();
    await expect(page.locator('h1:has-text("Prep Brief")')).toBeVisible();

    await page.locator('.nav-item:has-text("Settings")').click();
    await expect(page.locator('h1:has-text("Settings")')).toBeVisible();
  });
});

test.describe('Documents Page', () => {
  test('shows matrix and list views', async ({ page }) => {
    await page.goto('/documents');
    await expect(page.locator('.toggle-item:has-text("Matrix")')).toBeVisible();
    await expect(page.locator('.toggle-item:has-text("List")')).toBeVisible();

    await page.locator('.toggle-item:has-text("List")').click();
    await expect(page.locator('th:has-text("File")')).toBeVisible();
  });

  test('shows upload zone', async ({ page }) => {
    await page.goto('/documents');
    await expect(page.getByText('Drag & drop files here')).toBeVisible();
  });
});

test.describe('Competitor Profile', () => {
  test('shows Awfis profile with tabs', async ({ page }) => {
    await page.goto('/competitors/awfis');
    await expect(page.locator('h1:has-text("Awfis Space Solutions")')).toBeVisible();

    // Financials tab default
    await expect(page.locator('.toggle-item:has-text("Quarterly")')).toBeVisible();

    // Switch to annual
    await page.locator('.toggle-item:has-text("Annual")').click();
    await expect(page.locator('th:has-text("FY25")')).toBeVisible();
  });

  test('shows concall analysis tab', async ({ page }) => {
    await page.goto('/competitors/awfis');
    await page.locator('.tab:has-text("Concall Analysis")').click();
    await expect(page.getByText('Overall Tone')).toBeVisible();
    await expect(page.getByText('Management Guidance')).toBeVisible();
    await expect(page.getByText('Managed Campuses', { exact: true })).toBeVisible();
  });

  test('shows guidance tracker tab', async ({ page }) => {
    await page.goto('/competitors/awfis');
    await page.locator('.tab:has-text("Guidance Tracker")').click();
    await expect(page.getByText('FY26 Annual Guidance Scorecard')).toBeVisible();
  });
});

test.describe('Peer Comparison', () => {
  test('shows chart and table with controls', async ({ page }) => {
    await page.goto('/comparison');
    await expect(page.locator('.toggle-item:has-text("Quarterly")')).toBeVisible();
    await expect(page.locator('.toggle-item:has-text("Annual")')).toBeVisible();
    await expect(page.locator('.toggle-item:has-text("Bar")')).toBeVisible();
    await expect(page.locator('.toggle-item:has-text("Line")')).toBeVisible();
    await expect(page.locator('th:has-text("Smartworks")')).toBeVisible();
  });

  test('toggles between quarterly and annual', async ({ page }) => {
    await page.goto('/comparison');
    await page.locator('.toggle-item:has-text("Annual")').first().click();
    await expect(page.locator('td:has-text("FY25")')).toBeVisible();
  });
});

test.describe('Prep Brief', () => {
  test('shows generate wizard step indicators', async ({ page }) => {
    await page.goto('/brief');
    await expect(page.getByText('Review Data Completeness')).toBeVisible();
  });

  test('steps through the wizard', async ({ page }) => {
    await page.goto('/brief');
    await expect(page.getByText('Review Data Completeness')).toBeVisible();
    await page.locator('button:has-text("Continue")').click();
    await expect(page.getByText('Configure Brief')).toBeVisible();
    await expect(page.getByText('Annual Guidance Scorecard')).toBeVisible();
  });

  test('shows archive with past briefs', async ({ page }) => {
    await page.goto('/brief');
    await page.locator('.tab:has-text("Archive")').click();
    await expect(page.locator('td:has-text("Q3 FY26")')).toBeVisible();
    await expect(page.locator('td:has-text("Q4 FY25")')).toBeVisible();
  });
});

test.describe('Settings', () => {
  test('shows competitor management', async ({ page }) => {
    await page.goto('/settings');
    await expect(page.getByText('Competitor Management')).toBeVisible();
    await expect(page.locator('td:has-text("Awfis Space Solutions")')).toBeVisible();
  });

  test('opens add competitor form', async ({ page }) => {
    await page.goto('/settings');
    await page.locator('button:has-text("Add Competitor")').click();
    await expect(page.getByText('Add New Competitor')).toBeVisible();
    await expect(page.getByPlaceholder('e.g., BHIVE Workspace')).toBeVisible();
  });
});
