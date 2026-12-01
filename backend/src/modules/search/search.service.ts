import { SearchRepositroy } from "./search.repository"

export class SearchService {
  private readonly searchRepository: SearchRepositroy;

  constructor() {
    this.searchRepository = new SearchRepositroy();
  }

  async search(text: string) {
    console.log('in search service');
    const data = await this.searchRepository.normalSearch(text);
    console.log('after search service');

    return data;
  }
}