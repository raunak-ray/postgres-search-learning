-- CASCADE also installs pg_search's required `vector` extension.
CREATE EXTENSION IF NOT EXISTS pg_search CASCADE;

--> statement-breakpoint

-- Replace the built-in tsvector GIN index with the ParadeDB (BM25) index.
DROP INDEX IF EXISTS "article_search_idx";

--> statement-breakpoint

CREATE INDEX "article_search_idx"
ON "articles"
USING paradedb (
    id,
    title,
    body
);
