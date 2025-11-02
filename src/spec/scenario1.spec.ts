import { test, expect } from "../fixtures/test.fixture";
import { users } from "../data/credentials.data";

test("Scenario 1 - Login as standard_user and add one product to cart", async ({ loginPage, page }) => {
  // Step 1 – Navigate to login page
  await loginPage.goto();

  // Step 2 – Sign in as standard_user
  await loginPage.login(users.standard_user);

  // Verify home page is visible
  await loginPage.verifyHomePageVisible();

  // Step 3 – Add one product to the cart
  await page.click(".inventory_item:first-child button");

  // Verify the cart counter shows 1
  const cartCounter = page.locator(".shopping_cart_badge");
  await expect(cartCounter).toHaveText("1");
});
