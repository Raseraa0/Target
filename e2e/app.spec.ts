import { expect, test } from "@playwright/test";

test("affiche les trackers exemples au premier lancement", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Suivi quotidien" }))
    .toBeVisible();
  await expect(page.getByRole("heading", { name: "Course" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Matin" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Muscu" })).toBeVisible();
});

test("reste utilisable à une largeur Pixel étroite", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");

  await expect(page.getByRole("navigation")).toBeVisible();
  await expect(page.locator("body")).toHaveCSS("min-width", "320px");
});
