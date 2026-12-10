import express from "express";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { todoRouter } from "./routes/todos.mjs";
import { logger } from "./middlewares/logger.mjs";
import { errorHandler } from "./middlewares/error-handler.mjs";
import { notFound } from "./middlewares/not-found.mjs";

export function createApp() {
  const app = express();
  app.use(express.json());
  app.use(logger);
  app.use("/api/v1/todos", todoRouter);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}

export function startServer() {
  const port = Number(process.env.PORT) || 3000;
  return createApp().listen(port, () => console.log(`Workshop 4 API listening at http://localhost:${port}`));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) startServer();
