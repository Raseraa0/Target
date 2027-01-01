export type EtatJour = "complet" | "incomplet" | "sans-saisie";

export function calculerEtatJour(
  sousCategoriesActives: readonly string[],
  gommettesDuJour: ReadonlyMap<string, string>,
): EtatJour {
  if (gommettesDuJour.size === 0) {
    return "sans-saisie";
  }

  const toutesRenseignees = sousCategoriesActives.every((id) =>
    gommettesDuJour.has(id),
  );

  return toutesRenseignees ? "complet" : "incomplet";
}
