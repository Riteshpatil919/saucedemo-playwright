import { test, expect } from "../fixtures/test.fixture";
import { users } from "../data/credentials.data";

test("Scenario 2 - Add two products and remove one", async ({ loginPage, page }) => {
  // Step 1 – Navigate to login page and verify visible
  await loginPage.goto();
  await loginPage.verifyLoginPageVisible();

  // Step 2 – Login as standard_user
  await loginPage.login(users.standard_user);
  await loginPage.verifyHomePageVisible();

  // Step 3 – Add two products
  const addButtons = await page.locator(".inventory_item button");
  await addButtons.nth(0).click();
  await addButtons.nth(1).click();

  // Verify the counter shows 2
  const cartCounter = page.locator(".shopping_cart_badge");
  await expect(cartCounter).toHaveText("2");

  // Step 4 – Remove one product
  const removeButtons = await page.locator(".inventory_item button:text('Remove')");
  await removeButtons.first().click();

  // Verify counter returns to 1
  await expect(cartCounter).toHaveText("1");
});
