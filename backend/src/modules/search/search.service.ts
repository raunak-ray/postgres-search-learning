import { SearchRepositroy } from "./search.repository"

export class SearchService {
  private readonly searchRepository: SearchRepositroy;

  constructor() {
    this.searchRepository = new SearchRepositroy();
  }

  async search(text: string) {
    const data = await this.searchRepository.normalSearch(text);

    return data;
  }
}