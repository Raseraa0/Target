import { describe, expect, it } from "vitest";
import { couleurMoyenne } from "../src/domain/calendar";

describe("couleurMoyenne", () => {
  it("retourne la couleur unique lorsqu'il n'y a qu'une couleur", () => {
    expect(couleurMoyenne(["#ff0000"])).toBe("#ff0000");
  });

  it("calcule une couleur moyenne entre plusieurs gommettes", () => {
    expect(couleurMoyenne(["#ff0000", "#0000ff"])).toBe("#800080");
  });

  it("ignore une sélection vide", () => {
    expect(couleurMoyenne([])).toBeUndefined();
  });
});
