/*
  Warnings:

  - The primary key for the `Trip` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ItineraryActivity" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "tripId" TEXT NOT NULL,
    "activityId" INTEGER NOT NULL,
    "dayNumber" INTEGER NOT NULL,
    "notes" TEXT,
    CONSTRAINT "ItineraryActivity_tripId_fkey" FOREIGN KEY ("tripId") REFERENCES "Trip" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "ItineraryActivity_activityId_fkey" FOREIGN KEY ("activityId") REFERENCES "Activity" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_ItineraryActivity" ("activityId", "dayNumber", "id", "notes", "tripId") SELECT "activityId", "dayNumber", "id", "notes", "tripId" FROM "ItineraryActivity";
DROP TABLE "ItineraryActivity";
ALTER TABLE "new_ItineraryActivity" RENAME TO "ItineraryActivity";
CREATE INDEX "ItineraryActivity_tripId_idx" ON "ItineraryActivity"("tripId");
CREATE INDEX "ItineraryActivity_activityId_idx" ON "ItineraryActivity"("activityId");
CREATE TABLE "new_Trip" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "destination" TEXT NOT NULL,
    "startDate" DATETIME NOT NULL,
    "endDate" DATETIME NOT NULL
);
INSERT INTO "new_Trip" ("destination", "endDate", "id", "startDate") SELECT "destination", "endDate", "id", "startDate" FROM "Trip";
DROP TABLE "Trip";
ALTER TABLE "new_Trip" RENAME TO "Trip";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
