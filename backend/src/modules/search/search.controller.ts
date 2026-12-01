import type { Request, Response } from "express";
import { SearchService } from "./search.service";
import { successResponse } from "../../utils/responseHelpers";

export class SearchController {
  private readonly searchService: SearchService;

  constructor() {
    this.searchService = new SearchService();
  }

  async get(req: Request, res: Response) {
    const input = req.query.search as string;

    console.log('input:', input);

    const data = await this.searchService.search(input ?? "");

    return successResponse(res, {
      message: "Articles retrieved successfully",
      data,
      statusCode: 200,
    });
  }
}
