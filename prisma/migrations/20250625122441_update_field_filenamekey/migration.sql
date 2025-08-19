/*
  Warnings:

  - A unique constraint covering the columns `[filenamekey]` on the table `Uploads` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Uploads_filenamekey_key" ON "Uploads"("filenamekey");
