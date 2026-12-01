import { pgTable, bigserial, text, timestamp } from "drizzle-orm/pg-core";

export const articles = pgTable("articles", {
  id: bigserial("id", { mode: "number" }).primaryKey(),
  title: text("title").notNull(),
  body: text("body").notNull(),
  createdAt: timestamp("created_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});
