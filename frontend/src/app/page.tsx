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

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

type ArticlesResponse = {
  success: boolean;
  message: string;
  data: Article[];
};

export default function Home() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [input, setInput] = useState<string>("");
  const [debouncedInput, setDebouncedInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedInput(input);
    }, 500);

    return () => clearTimeout(timer);
  }, [input]);

  useEffect(() => {
    if (!debouncedInput.trim()) {
      setArticles([]);
      setError(null);
      setLoading(false);
      return;
    }

    // A new keystroke cancels the previous request so a slow response can't
    // overwrite the results of a newer search.
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams({ search: debouncedInput });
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

        console.error("Error occurred while fetching articles", err);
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
  }, [debouncedInput]);

  return (
    <main className="max-w-4xl mx-auto">
      <Card className="w-2xl p-2 rounded-sm mt-10" size="sm">
        <InputGroup>
          <InputGroupInput
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search articles..."
          />

          <InputGroupAddon>
            <HugeiconsIcon icon={Search01Icon} size={20} />
          </InputGroupAddon>
        </InputGroup>
      </Card>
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
              No articles found for “{debouncedInput}”.
            </p>
          ) : (
            articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))
          ))}
      </div>
    </main>
  );
}
