import { ilike, or, sql } from "drizzle-orm";
import { db, type Db } from "../../config/db";
import { articles } from "../../db/schema";

export class SearchRepositroy {
  private readonly db: Db;

  constructor() {
    this.db = db;
  }

  async normalSearch(text: string) {
    const result = await this.db
      .select({
        id: articles.id,
        title: articles.title,
        body: articles.body,
      })
      .from(articles)
      .where(
        or(
          ilike(articles.title, `%${text}%`),
          ilike(articles.body, `%${text}%`),
        ),
      );

    return result;
  }

  async fullTextSearch(text: string) {
    const data = await this.db.execute(sql`
        SELECT
          id,
          title,
          body,
          created_at,
          ts_rank(
            search_vector,
            websearch_to_tsquery('english', ${text})
          ) AS rank
        FROM articles
        WHERE search_vector @@ websearch_to_tsquery('english', ${text})
        ORDER BY rank DESC
      `);

    return data.rows;
  }

  async fuzzySearch(text: string) {
    const result = await this.db.execute(sql`
      SELECT
        id,
        title,
        body,
        created_at,
        GREATEST(
          similarity(title, ${text}),
          word_similarity(${text}, body)
        ) AS score
      FROM articles
      WHERE
        title % ${text}
        OR ${text} <% body
      ORDER BY score DESC
    `);

    return result.rows;
  }

  
  async pgSearch(text: string) {
    const result = await this.db.execute(sql`
      SELECT
        id,
        title,
        body,
        created_at,
        pdb.score(id) AS score
      FROM articles
      WHERE
        title ||| (${text})::pdb.fuzzy(2)
        OR body ||| (${text})::pdb.fuzzy(2)
      ORDER BY pdb.score(id) DESC
    `);
  
    return result.rows;
  }

}

// const obj = new SearchRepositroy(articles)
// const data = await obj.normalSearch("node")
// console.log(data)
