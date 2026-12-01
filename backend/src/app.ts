import cors from "cors";
import express, { type Request, type Response } from "express";
import errorMiddleware from "./middleware/error.middleware";
import notFoundMiddleware from "./middleware/notFound.middleware";
import searchRouter from "./modules/search/search.route";
import { getTimeStamp } from "./utils/helpers";
import { successResponse } from "./utils/responseHelpers";

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());

// Health check
app.get("/health", (_req: Request, res: Response) =>
  successResponse(res, {
    statusCode: 200,
    message: "API is up and running",
    data: {
      status: "ok",
      uptime: Math.round(process.uptime()),
      timestamp: getTimeStamp(),
    },
  }),
);

app.use("/api/articles", searchRouter);

// Unknown routes → 404, then every error gets formatted in one place.
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
