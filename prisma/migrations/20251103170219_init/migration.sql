-- CreateTable
CREATE TABLE "teorias" (
    "id" SERIAL NOT NULL,
    "teoria" TEXT NOT NULL,
    "filme" TEXT NOT NULL,
    "autor" TEXT,
    "categoria" TEXT NOT NULL,
    "evidencias" TEXT NOT NULL,
    "popularidade" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "dataCriacao" INTEGER NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "teorias_pkey" PRIMARY KEY ("id")
);
