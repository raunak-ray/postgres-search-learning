ALTER TABLE "articles" ADD COLUMN "search_vector" "tsvector" GENERATED ALWAYS AS (setWeight(to_tsvector('english', "articles"."title"), 'A') ||
              setWeight(to_tsvector('english', "articles"."body"), 'B')) STORED;--> statement-breakpoint
CREATE INDEX "article_search_idx" ON "articles" USING gin ("search_vector");
