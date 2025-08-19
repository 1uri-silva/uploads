-- CreateTable
CREATE TABLE "Uploads" (
    "id" TEXT NOT NULL,
    "filenamekey" TEXT NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Uploads_pkey" PRIMARY KEY ("id")
);
