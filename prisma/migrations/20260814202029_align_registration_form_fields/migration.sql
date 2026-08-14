/*
  Warnings:

  - Added the required column `aceitaContato` to the `RegistrationRequest` table without a default value. This is not possible if the table is not empty.
  - Added the required column `responsavel` to the `RegistrationRequest` table without a default value. This is not possible if the table is not empty.
  - Added the required column `segmento` to the `RegistrationRequest` table without a default value. This is not possible if the table is not empty.
  - Made the column `bairro` on table `RegistrationRequest` required. This step will fail if there are existing NULL values in that column.
  - Made the column `cep` on table `RegistrationRequest` required. This step will fail if there are existing NULL values in that column.
  - Made the column `cidade` on table `RegistrationRequest` required. This step will fail if there are existing NULL values in that column.
  - Made the column `endereco` on table `RegistrationRequest` required. This step will fail if there are existing NULL values in that column.
  - Made the column `estado` on table `RegistrationRequest` required. This step will fail if there are existing NULL values in that column.
  - Made the column `numero` on table `RegistrationRequest` required. This step will fail if there are existing NULL values in that column.
  - Made the column `quantidadeColaboradores` on table `RegistrationRequest` required. This step will fail if there are existing NULL values in that column.
  - Made the column `telefone` on table `RegistrationRequest` required. This step will fail if there are existing NULL values in that column.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_RegistrationRequest" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "cnpj" TEXT NOT NULL,
    "razaoSocial" TEXT NOT NULL,
    "nomeFantasia" TEXT,
    "segmento" TEXT NOT NULL,
    "responsavel" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "aceitaContato" BOOLEAN NOT NULL,
    "quantidadeColaboradores" TEXT NOT NULL,
    "cep" TEXT NOT NULL,
    "estado" TEXT NOT NULL,
    "cidade" TEXT NOT NULL,
    "bairro" TEXT NOT NULL,
    "endereco" TEXT NOT NULL,
    "numero" TEXT NOT NULL,
    "complemento" TEXT,
    "status" TEXT NOT NULL DEFAULT 'RECEBIDA',
    "submittedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_RegistrationRequest" ("bairro", "cep", "cidade", "cnpj", "complemento", "createdAt", "email", "endereco", "estado", "id", "nomeFantasia", "numero", "quantidadeColaboradores", "razaoSocial", "reviewedAt", "status", "submittedAt", "telefone", "updatedAt") SELECT "bairro", "cep", "cidade", "cnpj", "complemento", "createdAt", "email", "endereco", "estado", "id", "nomeFantasia", "numero", "quantidadeColaboradores", "razaoSocial", "reviewedAt", "status", coalesce("submittedAt", CURRENT_TIMESTAMP) AS "submittedAt", "telefone", "updatedAt" FROM "RegistrationRequest";
DROP TABLE "RegistrationRequest";
ALTER TABLE "new_RegistrationRequest" RENAME TO "RegistrationRequest";
CREATE UNIQUE INDEX "RegistrationRequest_cnpj_key" ON "RegistrationRequest"("cnpj");
CREATE INDEX "RegistrationRequest_status_idx" ON "RegistrationRequest"("status");
CREATE INDEX "RegistrationRequest_createdAt_idx" ON "RegistrationRequest"("createdAt");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
