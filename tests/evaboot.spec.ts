import { test } from '@playwright/test';

const icpDescription = process.env.ICP_DESCRIPTION || 'CEO OR CTO in Malaysia focused on AI adoption';

test('generate evaboot url', async ({ page }) => {
  test.setTimeout(120000);

  await page.goto('https://evaboot.com/sales-navigator-url-generator');
  await page.getByRole('textbox', { name: 'Describe your request' }).fill(icpDescription);
  await page.getByRole('button', { name: 'Generate URL' }).click();

  // Wait for #sn-open to be visible AND have a real href (not "#")
  await page.waitForFunction(() => {
    const el = document.querySelector('#sn-open') as HTMLAnchorElement;
    return el && el.offsetParent !== null && el.href && !el.href.endsWith('#');
  }, { timeout: 90000 });

  const salesNavUrl = await page
    .locator('#sn-open')
    .getAttribute('href');

  console.log(JSON.stringify({ sales_nav_url: salesNavUrl }));
});