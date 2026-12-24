/**
 * Importa contactos desde un Excel local (no hay JSON en el repo).
 * Uso: npm run db:seed-participants -- path/al/archivo.xlsx
 * Requiere DATABASE_URL.
 */
import { readFileSync } from "node:fs";
import { getDatabaseUrl } from "../src/db/url";
import { importParticipantProfilesFromExcel } from "../src/modules/participants/directory";

async function main() {
  if (!getDatabaseUrl()) {
    console.error("DATABASE_URL (o SUPABASE_POSTGRES_URL) no está configurada.");
    process.exit(1);
  }

  const filePath = process.argv[2];
  if (!filePath) {
    console.error("Uso: npm run db:seed-participants -- path/al/archivo.xlsx");
    process.exit(1);
  }

  const buffer = readFileSync(filePath);
  const result = await importParticipantProfilesFromExcel(buffer);
  if (!result.ok) {
    console.error(result.message);
    process.exit(1);
  }
  console.log(
    `Participantes procesados: ${result.imported}. Omitidos: ${result.skipped}. Filas válidas: ${result.total}.`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
