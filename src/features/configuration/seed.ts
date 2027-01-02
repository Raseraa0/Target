import { database } from "../../data/database";

const palette = [
  { label: "Rien fait", color: "#aebcc7" },
  { label: "Fail", color: "#ff6b57" },
  { label: "Bof", color: "#ffc857" },
  { label: "Bien", color: "#38bfa7" },
];

const couleursInitiales = {
  course: "#4c7dff",
  matin: "#f2c94c",
  muscu: "#e46a5f",
};

const anciennesCouleursExemples = {
  course: ["#d95f59", "#ff6b57"],
  matin: ["#d89b3c", "#ffc857"],
  muscu: ["#4f8a63", "#38bfa7"],
};

export async function initialiserExemples(): Promise<void> {
  const nombreTrackers = await database.trackers.count();
  if (nombreTrackers > 0) {
    await database.trackers
      .filter(
        (tracker) =>
          tracker.id in couleursInitiales &&
          anciennesCouleursExemples[
            tracker.id as keyof typeof anciennesCouleursExemples
          ].includes(tracker.color),
      )
      .modify((tracker) => {
        tracker.color =
          couleursInitiales[tracker.id as keyof typeof couleursInitiales];
      });
    return;
  }

  const exemples = [
    {
      tracker: { id: "course", name: "Course", color: couleursInitiales.course, order: 0, active: true },
      sousCategories: [
        { id: "course-seance", name: "Séance", order: 0 },
      ],
    },
    {
      tracker: { id: "matin", name: "Matin", color: couleursInitiales.matin, order: 1, active: true },
      sousCategories: [
        { id: "matin-dents", name: "Dents", order: 0 },
        { id: "matin-peau", name: "Produit pour la peau", order: 1 },
        { id: "matin-hydratation", name: "Hydratation", order: 2 },
        { id: "matin-etirements", name: "Étirements", order: 3 },
      ],
    },
    {
      tracker: { id: "muscu", name: "Muscu", color: couleursInitiales.muscu, order: 2, active: true },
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
