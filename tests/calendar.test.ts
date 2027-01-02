import { describe, expect, it } from "vitest";
import {
  ajouterJours,
  construireDatesDeSemaine,
  construireJoursDuMois,
  debutDeSemaine,
  dateVersTexte,
  texteVersDate,
} from "../src/domain/calendar";

describe("calendrier", () => {
  it("construit une semaine commençant lundi", () => {
    const dates = construireDatesDeSemaine(texteVersDate("2027-01-03"));

    expect(dates.map(dateVersTexte)).toEqual([
      "2026-12-28",
      "2026-12-29",
      "2026-12-30",
      "2026-12-31",
      "2027-01-01",
      "2027-01-02",
      "2027-01-03",
    ]);
  });

  it("construit les jours visibles d'un mois sur 42 cases", () => {
    const dates = construireJoursDuMois(2027, 0);

    expect(dates).toHaveLength(42);
    expect(dateVersTexte(dates[0])).toBe("2026-12-28");
    expect(dateVersTexte(dates[41])).toBe("2027-02-07");
  });

  it("déplace une date de plusieurs jours", () => {
    expect(dateVersTexte(ajouterJours(texteVersDate("2027-01-31"), 1)))
      .toBe("2027-02-01");
  });

  it("détermine le début de semaine pour dimanche", () => {
    expect(dateVersTexte(debutDeSemaine(texteVersDate("2027-01-03"))))
      .toBe("2026-12-28");
  });
});
