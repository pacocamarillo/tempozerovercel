import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";
import { getDatabaseUrl } from "./url";

type Database = ReturnType<typeof drizzle<typeof schema>>;

let database: Database | null = null;

export function getDb(): Database {
  const url = getDatabaseUrl();
  if (!url) {
    throw new Error("DATABASE_URL (o SUPABASE_POSTGRES_URL) no está configurada");
  }
  if (!database) {
    const client = postgres(url, { max: 1, prepare: false });
    database = drizzle(client, { schema });
  }
  return database;
}

export function hasDatabase(): boolean {
  return Boolean(getDatabaseUrl());
}
