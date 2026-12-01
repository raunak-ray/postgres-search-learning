import { defineConfig } from "drizzle-kit";
import { env } from "../config/env";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema/index.ts",
  out: "./src/db/migrations",
  verbose: true,
  strict: true,
  casing: "snake_case",
  dbCredentials: {
    url: env.DB_URL,
  }
})
