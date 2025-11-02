import { test, expect } from "../fixtures/test.fixture";
import { users } from "../data/credentials.data";

test("Scenario 3 - Print all product names after login", async ({ loginPage, page }) => {
  // Step 1 – Login
  await loginPage.goto();
  await loginPage.verifyLoginPageVisible();
  await loginPage.login(users.standard_user);
  await loginPage.verifyHomePageVisible();

  // Step 2 – Get all product names
  const productNames = await page.$$eval(".inventory_item_name", items =>
    items.map(item => item.textContent?.trim())
  );

  // Step 3 – Print them in the console
  console.log("\n🛍️ List of Products:");
  productNames.forEach(name => console.log("•", name));

  // Optional check: ensure at least one product exists
  expect(productNames.length).toBeGreaterThan(0);
});
