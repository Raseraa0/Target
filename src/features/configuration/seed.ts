import { database } from "../../data/database";

const palette = [
  { label: "Rien fait", color: "#b8b5ad" },
  { label: "Fail", color: "#d95f59" },
  { label: "Bof", color: "#d89b3c" },
  { label: "Bien", color: "#4f8a63" },
];

export async function initialiserExemples(): Promise<void> {
  const nombreTrackers = await database.trackers.count();
  if (nombreTrackers > 0) {
    return;
  }

  const exemples = [
    {
      tracker: { id: "course", name: "Course", color: "#d95f59", order: 0, active: true },
      sousCategories: [
        { id: "course-seance", name: "Séance", order: 0 },
      ],
    },
    {
      tracker: { id: "matin", name: "Matin", color: "#d89b3c", order: 1, active: true },
      sousCategories: [
        { id: "matin-dents", name: "Dents", order: 0 },
        { id: "matin-peau", name: "Produit pour la peau", order: 1 },
        { id: "matin-hydratation", name: "Hydratation", order: 2 },
        { id: "matin-etirements", name: "Étirements", order: 3 },
      ],
    },
    {
      tracker: { id: "muscu", name: "Muscu", color: "#4f8a63", order: 2, active: true },
      sousCategories: [
        { id: "muscu-seance", name: "Séance", order: 0 },
        { id: "muscu-mobilite", name: "Mobilité", order: 1 },
      ],
    },
  ];

  await database.transaction(
    "rw",
    [database.trackers, database.subcategories, database.statuses],
    async () => {
      for (const exemple of exemples) {
        await database.trackers.add(exemple.tracker);

        for (const sousCategorie of exemple.sousCategories) {
          await database.subcategories.add({
            ...sousCategorie,
            trackerId: exemple.tracker.id,
            active: true,
          });

          for (const [index, statut] of palette.entries()) {
            await database.statuses.add({
              id: `${sousCategorie.id}-${index}`,
              subcategoryId: sousCategorie.id,
              label: statut.label,
              color: statut.color,
              order: index,
            });
          }
        }
      }
    },
  );
}
