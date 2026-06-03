import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible();

  await page.getByRole('link', { name: 'Today\'s Deals' }).click();
  await page.goto('https://www.amazon.in/deals?ref_=nav_cs_gb&promotionsSearchLastSeenAsin=B0DQQPMNC2&promotionsSearchStartIndex=0&promotionsSearchPageSize=60');
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible();

  await page.getByRole('link', { name: 'V-Guard iD4 Ace 5540 AC Stabilizer for 1.5 ton Inverter AC | Digital Display with Colour Changing LED Rings | Intelligent Time Delay System| 3 Year Warranty | White (Working Range 130-280 VAC)', exact: true }).click();
  await page.goto('https://www.amazon.in/iD4-Ace-5540-Stabilizer-Intelligent/dp/B07N84865P?ref=dlx_deals_dg_dcl_B07N84865P_dt_sl10_fb_pi&pf_rd_r=XQ4GTBR04Q6GMPXZW3EJ&pf_rd_p=5cc5f0d6-d380-466e-add6-3b8f5f4b07fb&th=1');
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible();

  await page.getByRole('button', { name: 'Add to cart', exact: true }).click();
});