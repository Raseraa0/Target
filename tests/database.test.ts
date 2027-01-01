import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { database } from "../src/data/database";
import { trackerRepository } from "../src/data/repositories";
import type { Tracker } from "../src/domain/types";

const tracker: Tracker = {
  id: "tracker-course",
  name: "Course",
  color: "#d95f59",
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

  it("met à jour un tracker existant", async () => {
    await trackerRepository.save(tracker);

    await trackerRepository.save({ ...tracker, name: "Course du soir" });

    await expect(trackerRepository.getAll()).resolves.toEqual([
      { ...tracker, name: "Course du soir" },
    ]);
  });
});
