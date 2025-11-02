import { test, expect } from "../fixtures/test.fixture";
import { users } from "../data/credentials.data";

test("Scenario 4 - Verify product sorting (A to Z and Z to A)", async ({ loginPage, page }) => {
  // Step 1 – Login
  await loginPage.goto();
  await loginPage.login(users.standard_user);
  await loginPage.verifyHomePageVisible();

  // Step 2 – Select 'Name (A to Z)'
  await page.selectOption(".product_sort_container", "az");
  const namesAZ = await page.$$eval(".inventory_item_name", els =>
    els.map(e => e.textContent?.trim() ?? "")
  );
  const sortedAZ = [...namesAZ].sort();
  expect(namesAZ).toEqual(sortedAZ);
  console.log("✅ Verified sorting A → Z");

  // Step 3 – Select 'Name (Z to A)'
  await page.selectOption(".product_sort_container", "za");
  const namesZA = await page.$$eval(".inventory_item_name", els =>
    els.map(e => e.textContent?.trim() ?? "")
  );
  const sortedZA = [...namesZA].sort().reverse();
  expect(namesZA).toEqual(sortedZA);
  console.log("✅ Verified sorting Z → A");
});
