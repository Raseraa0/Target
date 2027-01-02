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
  await expect(page.locator(".status-chip__label")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /Séance : Rien fait/ }).first())
    .toBeVisible();
  const targets = await page.locator("button").evaluateAll((buttons) =>
    buttons
      .map((button) => {
        const rect = button.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      })
      .filter((rect) => rect.width < 48 || rect.height < 48),
  );
  expect(targets).toEqual([]);
  await page.getByRole("button", { name: "Calendrier" }).click();
  await expect(page.locator(".calendar")).toBeVisible();
  expect(
    await page.evaluate(() => document.body.scrollWidth <= document.documentElement.clientWidth),
  ).toBe(true);
});

test("affiche une erreur explicite si les données locales ne peuvent pas être lues", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "indexedDB", {
      configurable: true,
      value: {
        open() {
          throw new Error("IndexedDB indisponible");
        },
      },
    });
  });

  await page.goto("/");

  await expect(
    page.getByText("Impossible de charger vos données locales."),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Réessayer" })).toBeVisible();
});

test("revient à aujourd'hui et permet de désélectionner une gommette", async ({ page }) => {
  await page.goto("/");
  const date = page.getByRole("textbox", { name: "Date suivie" });
  await date.fill("2027-01-01");
  await page.locator(".date-controls")
    .getByRole("button", { name: "Aujourd'hui", exact: true })
    .click();
  const aujourdHui = await page.evaluate(() => {
    const maintenant = new Date();
    return [
      maintenant.getFullYear(),
      String(maintenant.getMonth() + 1).padStart(2, "0"),
      String(maintenant.getDate()).padStart(2, "0"),
    ].join("-");
  });
  await expect(date).toHaveValue(aujourdHui);

  const bien = page.getByRole("button", { name: /Séance : Bien/ }).first();
  await bien.click();
  await expect(bien).toHaveClass(/selected/);
  await bien.click();
  await expect(bien).not.toHaveClass(/selected/);
});

test("navigue d'un jour avec les boutons précédent et suivant", async ({ page }) => {
  await page.goto("/");
  const date = page.getByRole("textbox", { name: "Date suivie" });
  const valeurInitiale = await date.inputValue();

  await page.getByRole("button", { name: "Jour précédent" }).click();
  await expect(date).not.toHaveValue(valeurInitiale);
  await page.getByRole("button", { name: "Jour suivant" }).click();
  await expect(date).toHaveValue(valeurInitiale);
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

test("calendrier affiche une légende textuelle et ouvre une date", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Calendrier", exact: true }).click();

  await expect(page.getByText("Jour complet")).toBeVisible();
  await expect(page.getByText("À compléter")).toBeVisible();
  await expect(page.getByText("Aucune saisie")).toBeVisible();

  await page.locator(".day").filter({ hasText: "2" }).first().click();
  await expect(page.locator("section").getByRole("button", { name: "Aujourd'hui", exact: true }))
    .toBeVisible();
});

test("la synthèse ne présente que les jours complets et incomplets saisis", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Synthèse" }).click();

  await expect(page.locator(".summary article")).toHaveCount(2);
  await expect(page.getByText(/sans saisie/i)).toHaveCount(0);
});

test("synthèse présente une période explicite et un état vide", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Synthèse", exact: true }).click();

  await expect(page.getByText("Période analysée")).toBeVisible();
  await expect(page.getByText(/Aucun statut enregistré/)).toBeVisible();
});

test("sépare la configuration des réglages", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Réglages" }).first().click();
  await page.locator("section")
    .getByRole("button", { name: "Réglages", exact: true })
    .click();

  await expect(page.getByRole("heading", { name: "Réglages" })).toBeVisible();
  await expect(page.getByRole("switch", { name: "Mode sombre" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Mes trackers" })).toHaveCount(0);
});

test("réglages affiche un rappel 24 h et une confirmation d’enregistrement", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Réglages", exact: true }).first().click();
  await page.locator("section").getByRole("button", { name: "Réglages", exact: true }).click();

  await page.getByLabel("Heure du rappel").fill("20:30");
  await page.getByRole("button", { name: "Enregistrer", exact: true }).click();

  await expect(page.getByRole("status")).toContainText("Rappel enregistré à 20 h 30");
});

test("configure un tracker sélectionné et ses sous-catégories", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Réglages" }).first().click();

  await expect(page.getByRole("button", { name: "Nouveau tracker" }))
    .toBeVisible();
  await expect(page.getByRole("button", { name: "Course", exact: true }))
    .toBeVisible();
  await page.getByRole("button", { name: "Course", exact: true }).click();

  await expect(page.getByLabel("Nom du tracker")).toHaveValue("Course");
  await expect(page.getByText("Sous-catégories", { exact: true }))
    .toBeVisible();
  await expect(page.getByRole("button", { name: "Supprimer", exact: true }).first())
    .toBeVisible();
});

test("configuration permet d’ajouter un tracker puis une sous-catégorie", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Réglages", exact: true }).first().click();

  await page.getByRole("button", { name: "Nouveau tracker" }).click();
  await page.getByLabel("Nom du nouveau tracker").fill("Lecture");
  await page.getByRole("button", { name: "Créer", exact: true }).click();

  await expect(page.getByRole("button", { name: "Lecture", exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Lecture", exact: true }).click();
  await page.getByLabel("Nom de la sous-catégorie").fill("Pages");
  await page.getByRole("button", { name: "Ajouter", exact: true }).click();

  await expect(page.getByLabel("Nom de Pages")).toHaveValue("Pages");
});

test("le retour navigateur quitte le détail du tracker", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Réglages", exact: true }).first().click();
  await page.getByRole("button", { name: "Course", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Course", exact: true })).toBeVisible();

  await page.goBack();

  await expect(page.getByRole("button", { name: "Nouveau tracker" })).toBeVisible();
});
