import { ilike, or } from "drizzle-orm";
import { db, type Db } from "../../config/db";
import { articles } from "../../db/schema";

export class SearchRepositroy {
  private readonly db: Db;

  constructor() {
    this.db = db;
  }

  async normalSearch(text: string) {
    const result = await this.db
      .select()
      .from(articles)
      .where(
        or(
          ilike(articles.title, `%${text}%`),
          ilike(articles.body, `%${text}%`),
        ),
      );

    return result;
  }
}

// const obj = new SearchRepositroy(articles)
// const data = await obj.normalSearch("node")
// console.log(data)
