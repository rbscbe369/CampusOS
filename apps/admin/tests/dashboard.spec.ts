import { test, expect } from '@playwright/test';

test.describe('CampusOS Admin Dashboard E2E', () => {
  test('should render the dashboard layout correctly', async ({ page }) => {
    // Navigate to the root dashboard
    await page.goto('/');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/CampusOS/);

    // Expect the sidebar navigation to exist
    const sidebar = page.locator('aside');
    await expect(sidebar).toBeVisible();

    // Verify key metric cards are rendering
    await expect(page.getByText('Total Students')).toBeVisible();
    await expect(page.getByText('Active Faculty')).toBeVisible();
    await expect(page.getByText('Campus Revenue')).toBeVisible();
  });

  test('should navigate to the student module', async ({ page }) => {
    await page.goto('/');
    
    // Click the Students link in the sidebar
    await page.click('text=Students');

    // Expect the URL to contain /students
    await expect(page).toHaveURL(/.*\/students/);
    
    // Expect the Student Directory header
    await expect(page.getByRole('heading', { name: /Student Directory/i })).toBeVisible();
  });
});
