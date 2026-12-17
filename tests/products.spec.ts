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