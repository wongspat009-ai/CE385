import express from "express";
import { createTodo, deleteTodo, getTodo, listTodos, updateTodo } from "./services/todo-service.mjs";
import { validateTodo } from "./middlewares/validate-todo.mjs";
import { logger } from "./middlewares/logger.mjs";
import { requireApiKey } from "./middlewares/require-api-key.mjs";
import { errorHandler } from "./middlewares/error-handler.mjs";
import { notFound } from "./middlewares/not-found.mjs";

const app = express();
app.use(express.json());
app.use(logger);
app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/todos", requireApiKey);
app.get("/todos", (req, res) => res.json(listTodos(req.query)));
app.get("/todos/:id", (req, res, next) => {
  try { return res.json(getTodo(req.params.id)); } catch (error) { return next(error); }
});
app.post("/todos", validateTodo, (req, res) => res.status(201).json(createTodo(req.body)));
app.put("/todos/:id", validateTodo, (req, res, next) => {
  try { return res.json(updateTodo(req.params.id, req.body)); } catch (error) { return next(error); }
});
app.delete("/todos/:id", (req, res, next) => {
  try { deleteTodo(req.params.id); return res.status(204).end(); } catch (error) { return next(error); }
});
app.use(notFound);
app.use(errorHandler);

app.listen(3000, () => console.log("ex3 listening at http://localhost:3000"));
