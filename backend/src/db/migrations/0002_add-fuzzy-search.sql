CREATE EXTENSION IF NOT EXISTS pg_trgm;

--> statement-breakpoint

CREATE INDEX "article_title_trgm_idx"
ON "articles"
USING gin ("title" gin_trgm_ops);

--> statement-breakpoint

CREATE INDEX "article_body_trgm_idx"
ON "articles"
USING gin ("body" gin_trgm_ops);
