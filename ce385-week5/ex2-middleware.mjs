import express from "express";
import { logger } from "./middlewares/logger.mjs";
import { requireApiKey } from "./middlewares/require-api-key.mjs";
import { listTodos } from "./services/todo-service.mjs";
import { errorHandler } from "./middlewares/error-handler.mjs";
import { notFound } from "./middlewares/not-found.mjs";

const app = express();
app.use(express.json());
app.use(logger);
app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/todos", requireApiKey);
app.get("/todos", (req, res) => res.json(listTodos().items));
app.use(notFound);
app.use(errorHandler);

app.listen(3000, () => console.log("ex2 listening at http://localhost:3000"));
