-- AlterTable
ALTER TABLE "Akun" ADD COLUMN     "email" TEXT NOT NULL,
ADD COLUMN     "panitiaSafariDaerahId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Akun_email_key" ON "Akun"("email");

-- CreateIndex
CREATE INDEX "Akun_panitiaSafariDaerahId_idx" ON "Akun"("panitiaSafariDaerahId");

-- AddForeignKey
ALTER TABLE "Akun" ADD CONSTRAINT "Akun_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
