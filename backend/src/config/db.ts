import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { env } from "./env";

export const pool = new Pool({
  connectionString: env.DB_URL,
});

pool.on("error", (error) =>
  console.error(`Error connecting to db`, error.message),
);

export const db = drizzle(pool);

export type Db = typeof db;
