type Env = Record<string, string | undefined>;

function firstNonEmpty(values: Array<string | undefined>): string | undefined {
  for (const value of values) {
    const trimmed = value?.trim();
    if (trimmed) return trimmed;
  }
  return undefined;
}

/** URL de conexión para la app (prefiere pooler; soporta Neon, Supabase y Vercel Postgres). */
export function getDatabaseUrl(env: Env = process.env): string | undefined {
  return firstNonEmpty([
    env.DATABASE_URL,
    env.SUPABASE_POSTGRES_URL,
    env.POSTGRES_URL,
    env.DATABASE_URL_UNPOOLED,
    env.SUPABASE_POSTGRES_URL_NON_POOLING,
    env.POSTGRES_URL_NON_POOLING,
  ]);
}

/** URL directa sin pooler para migraciones Drizzle (prefiere conexiones non-pooling). */
export function getDirectDatabaseUrl(env: Env = process.env): string | undefined {
  return firstNonEmpty([
    env.DATABASE_URL_UNPOOLED,
    env.SUPABASE_POSTGRES_URL_NON_POOLING,
    env.POSTGRES_URL_NON_POOLING,
    env.DATABASE_URL,
    env.SUPABASE_POSTGRES_URL,
    env.POSTGRES_URL,
  ]);
}
