import { describe, expect, it } from "vitest";
import { calculerEtatJour } from "../src/domain/day-state";

describe("calculerEtatJour", () => {
  it("retourne sans-saisie lorsqu'aucune gommette n'est présente", () => {
    expect(calculerEtatJour(["dent", "peau"], new Map())).toBe("sans-saisie");
  });

  it("retourne incomplet lorsqu'une sous-catégorie manque", () => {
    expect(calculerEtatJour(["dent", "peau"], new Map([["dent", "bien"]])))
      .toBe("incomplet");
  });

  it("retourne complet lorsque toutes les sous-catégories sont renseignées", () => {
    expect(
      calculerEtatJour(
        ["dent", "peau"],
        new Map([
          ["dent", "bien"],
          ["peau", "bof"],
        ]),
      ),
    ).toBe("complet");
  });
});
