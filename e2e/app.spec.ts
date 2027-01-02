import { expect, test } from "@playwright/test";

test("affiche les trackers exemples au premier lancement", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Suivi quotidien" }))
    .toBeVisible();
  await expect(page.getByRole("heading", { name: "Course" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Matin" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Muscu" })).toBeVisible();
});

test("affiche les trackers avec leurs sous-catégories", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Course", exact: true }))
    .toBeVisible();
  await expect(page.getByRole("button", { name: /Bien/ }).first())
    .toBeVisible();
  await expect(page.getByText("Séance", { exact: true }).first()).toBeVisible();
});

test("reste utilisable à une largeur Pixel étroite", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");

  await expect(page.getByRole("navigation")).toBeVisible();
  await expect(page.locator("body")).toHaveCSS("min-width", "320px");
  await page.getByRole("button", { name: "Calendrier" }).click();
  await expect(page.locator(".calendar")).toBeVisible();
  expect(
    await page.locator(".calendar").evaluate((element) =>
      element.scrollWidth <= element.clientWidth,
    ),
  ).toBe(true);
});

test("revient à aujourd'hui et permet de désélectionner une gommette", async ({ page }) => {
  await page.goto("/");
  const date = page.getByRole("textbox", { name: "Date suivie" });
  await date.fill("2027-01-01");
  await page.locator(".date-controls")
    .getByRole("button", { name: "Aujourd'hui", exact: true })
    .click();
  await expect(date).toHaveValue(new Date().toISOString().slice(0, 10));

  const bien = page.getByRole("button", { name: /Séance : Bien/ }).first();
  await bien.click();
  await expect(bien).toHaveClass(/selected/);
  await bien.click();
  await expect(bien).not.toHaveClass(/selected/);
});

test("change de mois et affiche une semaine avec des pastilles", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Bien/ }).first().click();
  await page.getByRole("button", { name: "Calendrier" }).click();

  const moisInitial = await page.locator(".calendar-toolbar h2").textContent();
  await page.getByRole("button", { name: "Mois suivant" }).click();
  await expect(page.locator(".calendar-toolbar h2")).not.toHaveText(
    moisInitial ?? "",
  );

  await page.locator(".calendar-navigation")
    .getByRole("button", { name: "Aujourd'hui", exact: true })
    .click();
  await page.getByRole("button", { name: "Semaine", exact: true }).click();
  await expect(page.locator(".calendar-week")).toBeVisible();
  await expect(page.locator(".calendar-week .day")).toHaveCount(7);
  await expect(page.locator(".calendar-week .day-dots span")).toHaveCount(1);
  await expect(page.locator(".calendar-week .day").filter({ hasText: "Bien" }))
    .toHaveCount(0);
});

test("la synthèse ne présente que les jours complets et incomplets saisis", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Synthèse" }).click();

  await expect(page.locator(".summary article")).toHaveCount(2);
  await expect(page.getByText(/sans saisie/i)).toHaveCount(0);
});
