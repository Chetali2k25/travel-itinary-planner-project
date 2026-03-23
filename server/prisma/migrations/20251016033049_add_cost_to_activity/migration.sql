-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Activity" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "duration" INTEGER NOT NULL,
    "location" TEXT NOT NULL,
    "latitude" REAL,
    "longitude" REAL,
    "cost" REAL NOT NULL DEFAULT 0
);
INSERT INTO "new_Activity" ("category", "duration", "id", "latitude", "location", "longitude", "name") SELECT "category", "duration", "id", "latitude", "location", "longitude", "name" FROM "Activity";
DROP TABLE "Activity";
ALTER TABLE "new_Activity" RENAME TO "Activity";
CREATE UNIQUE INDEX "Activity_name_key" ON "Activity"("name");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
