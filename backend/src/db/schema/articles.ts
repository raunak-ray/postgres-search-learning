import { sql, type SQL } from "drizzle-orm";
import {
  pgTable,
  bigserial,
  text,
  timestamp,
  customType,
  index,
} from "drizzle-orm/pg-core";

const tsvector = customType<{ data: string }>({
  dataType() {
    return "tsvector";
  },
});

export const articles = pgTable(
  "articles",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    title: text("title").notNull(),
    body: text("body").notNull(),
    searchVector: tsvector("search_vector").generatedAlwaysAs(
      (): SQL =>
        sql`setWeight(to_tsvector('english', ${articles.title}), 'A') ||
              setWeight(to_tsvector('english', ${articles.body}), 'B')`,
    ),
    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [index("article_search_idx").using("gin", table.searchVector)],
);
