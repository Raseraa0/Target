import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { database } from "../src/data/database";
import {
  applicationDataRepository,
  dailyRepository,
  subcategoryRepository,
  trackerRepository,
} from "../src/data/repositories";
import { initialiserExemples } from "../src/features/configuration/seed";
import type { Subcategory, Tracker } from "../src/domain/types";

const tracker: Tracker = {
  id: "tracker-course",
  name: "Course",
  color: "#d95f59",
  order: 0,
  active: true,
};

const sousCategorie: Subcategory = {
  id: "course-seance",
  trackerId: tracker.id,
  name: "Séance",
  order: 0,
  active: true,
};

beforeEach(async () => {
  await database.delete();
  await database.open();
});

describe("trackerRepository", () => {
  it("persiste et relit un tracker localement", async () => {
    await trackerRepository.save(tracker);

    await expect(trackerRepository.getAll()).resolves.toEqual([tracker]);
  });

  describe("dailyRepository", () => {
    it("supprime une gommette pour permettre de la renseigner plus tard", async () => {
      const entree = {
        id: "2027-01-02:course-seance",
        date: "2027-01-02",
        subcategoryId: "course-seance",
        statusId: "course-seance-1",
      };
      await dailyRepository.saveEntry(entree);

      await dailyRepository.deleteEntry(entree.date, entree.subcategoryId);

      await expect(dailyRepository.getEntries(entree.date)).resolves.toEqual([]);
    });

    describe("statusRepository", () => {
      it("supprime un statut configuré", async () => {
        const statut = {
          id: "course-seance-bien",
          subcategoryId: "course-seance",
          label: "Bien",
          color: "#10b981",
          order: 3,
        };
        const { statusRepository } = await import("../src/data/repositories");
        await statusRepository.save(statut);

        await statusRepository.delete(statut.id);

        await expect(statusRepository.getAll()).resolves.toEqual([]);
      });
    });
  });

  it("met à jour un tracker existant", async () => {
    await trackerRepository.save(tracker);

    await trackerRepository.save({ ...tracker, name: "Course du soir" });

    await expect(trackerRepository.getAll()).resolves.toEqual([
      { ...tracker, name: "Course du soir" },
    ]);
  });

  it("supprime un tracker et ses sous-catégories", async () => {
    await trackerRepository.save(tracker);
    await subcategoryRepository.save(sousCategorie);

    await trackerRepository.delete(tracker.id);

    await expect(trackerRepository.getAll()).resolves.toEqual([]);
    await expect(subcategoryRepository.getAll()).resolves.toEqual([]);
  });
});

describe("applicationDataRepository", () => {
  it("exporte puis réimporte les données localement", async () => {
    await trackerRepository.save(tracker);

    const exportation = await applicationDataRepository.exportAll();
    await database.delete();
    await database.open();
    await applicationDataRepository.importAll(exportation);

    await expect(trackerRepository.getAll()).resolves.toEqual([tracker]);
  });

  it("rejette un fichier d'import invalide", async () => {
    await expect(
      applicationDataRepository.importAll({
        version: 999,
        exportedAt: "2027-01-01T00:00:00.000Z",
        data: {},
      }),
    ).rejects.toThrow("Version d'export non prise en charge");
  });
});

describe("initialiserExemples", () => {
  it("peut être appelé plusieurs fois sans dupliquer les exemples", async () => {
    await Promise.all([initialiserExemples(), initialiserExemples()]);

    await expect(trackerRepository.getAll()).resolves.toHaveLength(3);
  });
});
