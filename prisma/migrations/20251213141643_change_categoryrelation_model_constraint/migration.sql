/*
  Warnings:

  - A unique constraint covering the columns `[parentId,childId,path]` on the table `CategoryRelation` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "CategoryRelation_parentId_childId_key";

-- CreateIndex
CREATE UNIQUE INDEX "CategoryRelation_parentId_childId_path_key" ON "CategoryRelation"("parentId", "childId", "path");
