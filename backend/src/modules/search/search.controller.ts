import type { Request, Response } from "express";
import { SearchService } from "./search.service";
import { successResponse } from "../../utils/responseHelpers";

export type OptionParam = "normal" | "ts_vector" | "fuzzy" | "pg_search";

export class SearchController {
  private readonly searchService: SearchService;

  constructor() {
    this.searchService = new SearchService();
  }

  async get(req: Request, res: Response) {
    const text = req.query.search as string;
    const option = req.query.type as OptionParam ?? "normal";

    const data = await this.searchService.search(text ?? "", option);

    return successResponse(res, {
      message: "Articles retrieved successfully",
      data,
      statusCode: 200,
    });
  }
}
