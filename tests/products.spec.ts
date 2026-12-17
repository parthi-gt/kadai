import { test, expect } from "@playwright/test";

test("shows all products", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Kadai Electronics" })).toBeVisible();
  await expect(page.getByTestId("product")).toHaveCount(5);
});

test("shows the correct price for the phone", async ({ page }) => {
  await page.goto("/");
  const phone = page.getByTestId("product").filter({ hasText: "Nova X5 Smartphone" });
  await expect(phone).toContainText("₹14,999.00");
});

test("opens the product detail page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Nova X5 Smartphone" }).click();
  await expect(page).toHaveURL(/\/products\/\d+$/, { timeout: 15000 });
  await expect(page.getByText("In stock: 20")).toBeVisible({ timeout: 15000 });
});