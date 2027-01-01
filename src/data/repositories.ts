import { database } from "./database";
import type { Tracker } from "../domain/types";

export const trackerRepository = {
  async getAll(): Promise<Tracker[]> {
    return database.trackers.orderBy("order").toArray();
  },

  async save(tracker: Tracker): Promise<void> {
    await database.trackers.put(tracker);
  },
};
