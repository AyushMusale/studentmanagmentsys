import express from "express";

import { buildHttpRouter } from "./interfaces/http/routes/index.js";
import { notFound } from "./middlewares/notFound.js";
import { errorHandler } from "./middlewares/errorHandler.js";

function createApp() {
  const app = express();

  app.use(express.json({ limit: "1mb" }));

  app.use(buildHttpRouter());

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

export { createApp };


