-- CreateTable
CREATE TABLE "Kayttaja" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "tunnus" TEXT NOT NULL,
    "salasana" TEXT NOT NULL,
    "rooli" TEXT NOT NULL DEFAULT 'kayttaja'
);

-- CreateTable
CREATE TABLE "Rotu" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nimi" TEXT NOT NULL,
    "koko" TEXT NOT NULL,
    "roturyhma" TEXT NOT NULL,
    "energisyys" INTEGER NOT NULL,
    "koulutettavuus" INTEGER NOT NULL,
    "turkinhoito" INTEGER NOT NULL,
    "lapsiystavallisyys" INTEGER NOT NULL,
    "kuvaus" TEXT NOT NULL,
    "kuva" TEXT
);

-- CreateTable
CREATE TABLE "Suosikki" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "kayttajaId" INTEGER NOT NULL,
    "rotuId" INTEGER NOT NULL,
    CONSTRAINT "Suosikki_kayttajaId_fkey" FOREIGN KEY ("kayttajaId") REFERENCES "Kayttaja" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Suosikki_rotuId_fkey" FOREIGN KEY ("rotuId") REFERENCES "Rotu" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Kayttaja_tunnus_key" ON "Kayttaja"("tunnus");

-- CreateIndex
CREATE UNIQUE INDEX "Suosikki_kayttajaId_rotuId_key" ON "Suosikki"("kayttajaId", "rotuId");
