import type { OptionParam } from "./search.controller";
import { SearchRepositroy } from "./search.repository";

export class SearchService {
  private readonly searchRepository: SearchRepositroy;

  constructor() {
    this.searchRepository = new SearchRepositroy();
  }

  async search(text: string, option: OptionParam) {
    let data;
    switch (option) {
      case "ts_vector":
        console.log("Using ts_vector search");
        data = await this.searchRepository.fullTextSearch(text);
        break;
      case "fuzzy":
        console.log("Using fuzzy search");
        data = await this.searchRepository.fuzzySearch(text);
        break;
      case "pg_search":
        console.log("Using pg_search search");
        data = await this.searchRepository.pgSearch(text);
        break;
      default:
        console.log("Using normal ilike search");
        data = await this.searchRepository.normalSearch(text);
    }

    return data;
  }
}
