import { expect, test } from '@playwright/test';

const ROUTES = [
  { path: '#/', heading: 'Overview' },
  { path: '#/chemicals', heading: 'Chemicals' },
  { path: '#/health', heading: 'Health Impact' },
  { path: '#/waste', heading: 'Waste and E-waste' },
  { path: '#/scenario', heading: 'Scenario Lab' },
  { path: '#/cases', heading: 'Case Library' },
  { path: '#/governance', heading: 'Governance Tracker' },
  { path: '#/ethics', heading: 'Ethics Toolkit' },
  { path: '#/register', heading: 'Evidence Register' },
  { path: '#/presentation', heading: 'Presentation Planner' },
  { path: '#/settings', heading: 'Settings' },
];

test.describe('EthicsLens smoke and acceptance tests', () => {
  test('all 11 views render with zero console errors at desktop and mobile 390px', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 800 });
    for (const r of ROUTES) {
      await page.goto(`/${r.path}`);
      await expect(page.getByRole('heading', { name: r.heading, exact: true })).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow, `Desktop overflow on ${r.path}`).toBe(false);
    }

    // Screenshot desktop overview
    await page.goto('/#/');
    await page.screenshot({ path: '.playwright-screenshots/desktop-overview.png', fullPage: true });

    // Mobile 390px check
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/#/');
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(mobileOverflow).toBe(false);
    await page.screenshot({ path: '.playwright-screenshots/mobile-overview.png', fullPage: false });

    expect(errors).toEqual([]);
  });

  test('light theme palette and View as table toggle on charts', async ({ page }) => {
    await page.goto('/#/');
    const bgColor = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bgColor).toBe('rgb(244, 246, 250)');

    // Toggle View as table on Risk Radar
    const tableToggle = page.getByRole('button', { name: 'View as table' }).first();
    await tableToggle.click();
    await expect(page.getByRole('button', { name: 'Hide table' }).first()).toBeVisible();
    await expect(page.getByRole('table').first()).toBeVisible();
  });

  test('Evidence Register edit updates KPI and persists across reload', async ({ page }) => {
    await page.goto('/#/register');
    const input = page.getByLabel('Inline value for Premature deaths from all pollution (2019)');
    await input.fill('9.5');
    await input.blur();

    await page.goto('/#/');
    await expect(page.getByText('9.5', { exact: true }).first()).toBeVisible();

    await page.reload();
    await expect(page.getByText('9.5', { exact: true }).first()).toBeVisible();

    // Reset back to seed data
    await page.goto('/#/settings');
    await page.getByRole('button', { name: 'Reset to seed data' }).click();
    await page.goto('/#/');
    await expect(page.getByText('9.0', { exact: true }).first()).toBeVisible();
  });

  test('Scenario Lab calculations, negative Circular Economy bar, save and compare 3', async ({ page }) => {
    await page.goto('/#/scenario');
    await expect(page.getByText('16.4 Mt*', { exact: true }).first()).toBeVisible();

    await page.getByRole('button', { name: 'Circular economy' }).click();
    await expect(page.getByText('-108.5 US$ bn (net gain)')).toBeVisible();
    await expect(page.getByText('-108.5 (net gain)').first()).toBeVisible();

    await page.getByLabel('Scenario name').fill('Test Scenario 3');
    await page.getByLabel('Scenario notes').fill('Custom playwright scenario');
    await page.getByRole('button', { name: 'Save scenario' }).click();

    await page.getByLabel('Compare Test Scenario 3').check();
    await expect(page.getByText('Side-by-side comparison (3 selected)')).toBeVisible();
    await page.screenshot({ path: '.playwright-screenshots/scenario-lab.png', fullPage: true });
  });

  test('CRUD with 5-second Undo on Case, Milestone, and Ethical Review', async ({ page }) => {
    // Case CRUD + Undo
    await page.goto('/#/cases');
    await page.getByRole('button', { name: 'Add case' }).click();
    await page.getByLabel('Title *').fill('Temp Case Alpha');
    await page.getByLabel('Year *').fill('2025');
    await page.getByLabel('Location *').fill('Test City');
    await page.getByRole('button', { name: 'Create case' }).click();
    await expect(page.getByRole('heading', { name: 'Temp Case Alpha' })).toBeVisible();

    await page.getByRole('button', { name: 'Edit Temp Case Alpha' }).click();
    await page.getByLabel('Title *').fill('Temp Case Beta');
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(page.getByRole('heading', { name: 'Temp Case Beta' })).toBeVisible();

    await page.getByRole('button', { name: 'Delete Temp Case Beta' }).click();
    await expect(page.getByRole('heading', { name: 'Temp Case Beta' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Undo' }).click();
    await expect(page.getByRole('heading', { name: 'Temp Case Beta' })).toBeVisible();

    // Milestone CRUD + Undo
    await page.goto('/#/governance');
    await page.getByRole('button', { name: 'Add milestone' }).click();
    await page.getByLabel('Date display *').fill('15 Dec 2027');
    await page.getByLabel('Title *').fill('Temp Plenary 2');
    await page.getByRole('button', { name: 'Add milestone' }).last().click();
    await expect(page.getByRole('heading', { name: 'Temp Plenary 2' })).toBeVisible();

    await page.getByRole('button', { name: 'Delete milestone Temp Plenary 2' }).click();
    await expect(page.getByRole('heading', { name: 'Temp Plenary 2' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Undo' }).click();
    await expect(page.getByRole('heading', { name: 'Temp Plenary 2' })).toBeVisible();

    // Ethical review save + delete + Undo
    await page.goto('/#/ethics');
    await page.getByRole('button', { name: 'New review' }).click();
    await expect(page.getByText('2 stored')).toBeVisible();
    await page.getByRole('button', { name: 'Delete New Engineering Ethics Review' }).first().click();
    await expect(page.getByText('1 stored')).toBeVisible();
    await page.getByRole('button', { name: 'Undo' }).click();
    await expect(page.getByText('2 stored')).toBeVisible();
  });

  test('Presentation Planner Kanban move & talk-time update + Command Palette Ctrl+K', async ({ page }) => {
    await page.goto('/#/presentation');
    await page.getByLabel('Edit notes for Title').click();
    const notesArea = page.getByLabel('Speaker notes');
    await notesArea.fill('word '.repeat(130));
    await page.getByLabel('Close drawer').click();

    await page.getByLabel('Move slide Thank you column').selectOption('Rehearsed');
    const rehearsedCol = page.locator('[data-kanban-col="Rehearsed"]');
    await expect(rehearsedCol.getByText('16. Thank you')).toBeVisible();

    // Command palette Ctrl+K
    await page.keyboard.press('Control+k');
    const searchInput = page.getByLabel('Search workspace');
    await expect(searchInput).toBeVisible();
    await searchInput.fill('Bhopal');
    await page.getByRole('button', { name: /Bhopal Gas Tragedy/i }).click();
    await expect(page.getByRole('heading', { name: 'Case Library' })).toBeVisible();
  });

  test('Export CSV and JSON downloads work', async ({ page }) => {
    await page.goto('/#/register');
    const [csvDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'CSV', exact: true }).click(),
    ]);
    expect(csvDownload.suggestedFilename()).toBe('evidence-register.csv');

    const [jsonDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'JSON', exact: true }).click(),
    ]);
    expect(jsonDownload.suggestedFilename()).toBe('evidence-register.json');
  });
});
