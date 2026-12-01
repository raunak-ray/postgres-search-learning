import { db } from "../../config/db";
import { articles } from "../schema/index";
import sampleArticles from "./articles.json";

async function seed() {
  console.log(`Inserting ${sampleArticles.length} articles...`);

  await db.insert(articles).values(sampleArticles);

  console.log(`Inserted ${sampleArticles.length} articles successfully`);
}

await seed()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(() => process.exit(process.exitCode ?? 0));
  