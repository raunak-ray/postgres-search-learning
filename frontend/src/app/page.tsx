"use client";

import { Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useState } from "react";

import ArticleCard, { type Article } from "@/components/ArticleCard";
import { Card } from "@/components/ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

type ArticlesResponse = {
  success: boolean;
  message: string;
  data: Article[];
};

type SearchType = "normal" | "ts_vector" | "fuzzy" | "pg_search";

export default function Home() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [input, setInput] = useState("");
  const [debouncedInput, setDebouncedInput] = useState("");
  const [searchType, setSearchType] = useState<SearchType>("normal");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedInput(input);
    }, 500);

    return () => clearTimeout(timer);
  }, [input]);

  // Fetch articles whenever the query or search type changes
  useEffect(() => {
    if (!debouncedInput.trim()) {
      setArticles([]);
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams({
          search: debouncedInput,
          type: searchType,
        });

        const response = await fetch(`${API_URL}/api/articles?${params}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const payload = (await response.json()) as ArticlesResponse;

        setArticles(Array.isArray(payload.data) ? payload.data : []);
      } catch (err) {
        if (controller.signal.aborted) return;

        console.error("Error occurred while fetching articles:", err);

        setError(err instanceof Error ? err.message : "Something went wrong");

        setArticles([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void fetchData();

    return () => controller.abort();
  }, [debouncedInput, searchType]);

  return (
    <main className="mx-auto max-w-4xl px-4">
      <Card className="mt-10 flex min-w-2xl flex-row items-center gap-2 rounded-sm p-2">
        {/* Search input */}
        <InputGroup className="flex-1">
          <InputGroupInput
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search articles..."
          />

          <InputGroupAddon>
            <HugeiconsIcon icon={Search01Icon} size={20} />
          </InputGroupAddon>
        </InputGroup>

        {/* Search type selector */}
        <Select
          value={searchType}
          onValueChange={(value) => setSearchType(value as SearchType)}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Search method" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="normal">Normal Search</SelectItem>

            <SelectItem value="ts_vector">Full-Text Search</SelectItem>
            <SelectItem value="fuzzy">Fuzzy Search</SelectItem>
            <SelectItem value="pg_search">ParadeDB Search</SelectItem>
          </SelectContent>
        </Select>
      </Card>

      {/* Search results */}
      <div className="mt-8 flex flex-col gap-4">
        {input.trim() &&
          (loading || input !== debouncedInput ? (
            <p className="text-sm text-muted-foreground">Searching...</p>
          ) : error ? (
            <p className="text-sm text-destructive">
              Could not load articles: {error}
            </p>
          ) : articles.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No articles found for "{debouncedInput}".
            </p>
          ) : (
            <>
              <p className="text-sm text-muted-foreground">
                Found {articles.length} articles using {searchType}
              </p>

              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </>
          ))}
      </div>
    </main>
  );
}
