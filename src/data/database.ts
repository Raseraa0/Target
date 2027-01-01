import Dexie, { type EntityTable } from "dexie";
import type {
  DailyComment,
  DailyEntry,
  Status,
  Subcategory,
  Tracker,
} from "../domain/types";

export class ApplicationDatabase extends Dexie {
  trackers!: EntityTable<Tracker, "id">;
  subcategories!: EntityTable<Subcategory, "id">;
  statuses!: EntityTable<Status, "id">;
  entries!: EntityTable<DailyEntry, "id">;
  comments!: EntityTable<DailyComment, "date">;

  constructor() {
    super("suivi-quotidien");

    this.version(1).stores({
      trackers: "id, order, active",
      subcategories: "id, trackerId, order, active",
      statuses: "id, subcategoryId, order",
      entries: "id, date, subcategoryId, [date+subcategoryId]",
      comments: "date",
    });
  }
}

export const database = new ApplicationDatabase();
