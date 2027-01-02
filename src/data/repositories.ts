import { database } from "./database";
import type {
  ApplicationExport,
  DailyComment,
  DailyEntry,
  Status,
  Subcategory,
  Tracker,
} from "../domain/types";

export const trackerRepository = {
  async getAll(): Promise<Tracker[]> {
    return database.trackers.orderBy("order").toArray();
  },

  async save(tracker: Tracker): Promise<void> {
    await database.trackers.put(tracker);
  },

  async delete(id: string): Promise<void> {
    const sousCategories = await database.subcategories
      .where("trackerId")
      .equals(id)
      .toArray();
    const sousCategorieIds = sousCategories.map((item) => item.id);

    await database.transaction(
      "rw",
      [
        database.trackers,
        database.subcategories,
        database.statuses,
        database.entries,
      ],
      async () => {
        await database.trackers.delete(id);
        await database.subcategories.where("trackerId").equals(id).delete();
        await database.statuses
          .where("subcategoryId")
          .anyOf(sousCategorieIds)
          .delete();
        await database.entries
          .where("subcategoryId")
          .anyOf(sousCategorieIds)
          .delete();
      },
    );
  },
};

export const subcategoryRepository = {
  async getAll(): Promise<Subcategory[]> {
    return database.subcategories.orderBy("order").toArray();
  },

  async save(subcategory: Subcategory): Promise<void> {
    await database.subcategories.put(subcategory);
  },

  async delete(id: string): Promise<void> {
    await database.transaction(
      "rw",
      [database.subcategories, database.statuses, database.entries],
      async () => {
        await database.subcategories.delete(id);
        await database.statuses.where("subcategoryId").equals(id).delete();
        await database.entries.where("subcategoryId").equals(id).delete();
      },
    );
  },
};

export const statusRepository = {
  async getAll(): Promise<Status[]> {
    return database.statuses.orderBy("order").toArray();
  },

  async save(status: Status): Promise<void> {
    await database.statuses.put(status);
  },

  async delete(id: string): Promise<void> {
    await database.statuses.delete(id);
  },
};

export const dailyRepository = {
  async getEntries(date: string): Promise<DailyEntry[]> {
    return database.entries.where("date").equals(date).toArray();
  },

  async saveEntry(entry: DailyEntry): Promise<void> {
    await database.entries.put(entry);
  },

  async deleteEntry(date: string, subcategoryId: string): Promise<void> {
    await database.entries
      .where("[date+subcategoryId]")
      .equals([date, subcategoryId])
      .delete();
  },

  async getComment(date: string): Promise<DailyComment | undefined> {
    return database.comments.get(date);
  },

  async saveComment(comment: DailyComment): Promise<void> {
    await database.comments.put(comment);
  },

  async getAllEntries(): Promise<DailyEntry[]> {
    return database.entries.toArray();
  },
};

export const applicationDataRepository = {
  async exportAll(): Promise<ApplicationExport> {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      data: {
        trackers: await database.trackers.toArray(),
        subcategories: await database.subcategories.toArray(),
        statuses: await database.statuses.toArray(),
        entries: await database.entries.toArray(),
        comments: await database.comments.toArray(),
      },
    };
  },

  async importAll(exportation: ApplicationExport): Promise<void> {
    if (exportation.version !== 1) {
      throw new Error("Version d'export non prise en charge");
    }

    await database.transaction(
      "rw",
      [
        database.trackers,
        database.subcategories,
        database.statuses,
        database.entries,
        database.comments,
      ],
      async () => {
        await database.trackers.clear();
        await database.subcategories.clear();
        await database.statuses.clear();
        await database.entries.clear();
        await database.comments.clear();

        await database.trackers.bulkAdd(exportation.data.trackers);
        await database.subcategories.bulkAdd(exportation.data.subcategories);
        await database.statuses.bulkAdd(exportation.data.statuses);
        await database.entries.bulkAdd(exportation.data.entries);
        await database.comments.bulkAdd(exportation.data.comments);
      },
    );
  },
};
