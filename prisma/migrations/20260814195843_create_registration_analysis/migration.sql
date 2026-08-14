-- CreateTable
CREATE TABLE "RegistrationRequest" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "cnpj" TEXT NOT NULL,
    "razaoSocial" TEXT NOT NULL,
    "nomeFantasia" TEXT,
    "email" TEXT NOT NULL,
    "telefone" TEXT,
    "quantidadeColaboradores" INTEGER,
    "cep" TEXT,
    "estado" TEXT,
    "cidade" TEXT,
    "bairro" TEXT,
    "endereco" TEXT,
    "numero" TEXT,
    "complemento" TEXT,
    "status" TEXT NOT NULL DEFAULT 'RECEBIDA',
    "submittedAt" DATETIME,
    "reviewedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "RegistrationDocument" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "requestId" TEXT NOT NULL,
    "originalName" TEXT NOT NULL,
    "storageKey" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "sizeBytes" INTEGER NOT NULL,
    "category" TEXT NOT NULL DEFAULT 'OUTRO',
    "status" TEXT NOT NULL DEFAULT 'RECEBIDO',
    "uploadedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewedAt" DATETIME,
    "reviewComment" TEXT,
    CONSTRAINT "RegistrationDocument_requestId_fkey" FOREIGN KEY ("requestId") REFERENCES "RegistrationRequest" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AiAnalysis" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "requestId" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'CONCLUIDA',
    "score" INTEGER,
    "riskLevel" TEXT,
    "summary" TEXT,
    "confidence" TEXT,
    "analyzedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "AiAnalysis_requestId_fkey" FOREIGN KEY ("requestId") REFERENCES "RegistrationRequest" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AiFinding" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "analysisId" TEXT NOT NULL,
    "severity" TEXT NOT NULL DEFAULT 'MEDIA',
    "category" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "evidence" TEXT,
    "recommendation" TEXT,
    "resolved" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resolvedAt" DATETIME,
    CONSTRAINT "AiFinding_analysisId_fkey" FOREIGN KEY ("analysisId") REFERENCES "AiAnalysis" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "HumanReview" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "requestId" TEXT NOT NULL,
    "reviewerId" TEXT,
    "decision" TEXT NOT NULL,
    "justification" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "HumanReview_requestId_fkey" FOREIGN KEY ("requestId") REFERENCES "RegistrationRequest" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "RegistrationRequest_cnpj_key" ON "RegistrationRequest"("cnpj");

-- CreateIndex
CREATE INDEX "RegistrationRequest_status_idx" ON "RegistrationRequest"("status");

-- CreateIndex
CREATE INDEX "RegistrationRequest_createdAt_idx" ON "RegistrationRequest"("createdAt");

-- CreateIndex
CREATE INDEX "RegistrationDocument_requestId_idx" ON "RegistrationDocument"("requestId");

-- CreateIndex
CREATE INDEX "RegistrationDocument_category_idx" ON "RegistrationDocument"("category");

-- CreateIndex
CREATE INDEX "RegistrationDocument_status_idx" ON "RegistrationDocument"("status");

-- CreateIndex
CREATE INDEX "AiAnalysis_requestId_idx" ON "AiAnalysis"("requestId");

-- CreateIndex
CREATE INDEX "AiAnalysis_status_idx" ON "AiAnalysis"("status");

-- CreateIndex
CREATE INDEX "AiFinding_analysisId_idx" ON "AiFinding"("analysisId");

-- CreateIndex
CREATE INDEX "AiFinding_severity_idx" ON "AiFinding"("severity");

-- CreateIndex
CREATE INDEX "AiFinding_resolved_idx" ON "AiFinding"("resolved");

-- CreateIndex
CREATE INDEX "HumanReview_requestId_idx" ON "HumanReview"("requestId");

-- CreateIndex
CREATE INDEX "HumanReview_decision_idx" ON "HumanReview"("decision");
