import { Router } from "express";
import { SearchController } from "./search.controller";

const searchController = new SearchController();

const searchRouter = Router();

searchRouter.get("/", searchController.get.bind(searchController));

export default searchRouter;
