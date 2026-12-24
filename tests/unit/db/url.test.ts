import { describe, expect, it } from "vitest";
import { getDatabaseUrl, getDirectDatabaseUrl } from "@/db/url";

describe("resolución de URL de PostgreSQL", () => {
  it("prefiere DATABASE_URL para la app y cae a SUPABASE_POSTGRES_URL", () => {
    expect(
      getDatabaseUrl({
        DATABASE_URL: "postgres://primary",
        SUPABASE_POSTGRES_URL: "postgres://supabase-pool",
      }),
    ).toBe("postgres://primary");

    expect(
      getDatabaseUrl({
        SUPABASE_POSTGRES_URL: "postgres://supabase-pool",
        SUPABASE_POSTGRES_URL_NON_POOLING: "postgres://supabase-direct",
      }),
    ).toBe("postgres://supabase-pool");
  });

  it("prefiere conexión directa sin pooler para migraciones", () => {
    expect(
      getDirectDatabaseUrl({
        DATABASE_URL_UNPOOLED: "postgres://neon-direct",
        SUPABASE_POSTGRES_URL_NON_POOLING: "postgres://supabase-direct",
        DATABASE_URL: "postgres://primary",
      }),
    ).toBe("postgres://neon-direct");

    expect(
      getDirectDatabaseUrl({
        SUPABASE_POSTGRES_URL: "postgres://supabase-pool",
        SUPABASE_POSTGRES_URL_NON_POOLING: "postgres://supabase-direct",
      }),
    ).toBe("postgres://supabase-direct");
  });

  it("regresa undefined cuando no hay variables configuradas", () => {
    expect(getDatabaseUrl({})).toBeUndefined();
    expect(getDirectDatabaseUrl({ DATABASE_URL: "   " })).toBeUndefined();
  });
});
