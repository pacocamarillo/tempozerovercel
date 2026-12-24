import { defineConfig } from "drizzle-kit";
import { getDirectDatabaseUrl } from "./src/db/url";

export default defineConfig({
  schema: "./src/db/schema/index.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: getDirectDatabaseUrl() ?? "postgres://postgres:postgres@localhost:5432/lambda_score",
  },
});
