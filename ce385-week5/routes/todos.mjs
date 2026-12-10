import { Router } from "express";
import { createTodo, deleteTodo, getTodo, listTodos, updateTodo } from "../services/todo-service.mjs";
import { requireApiKey } from "../middlewares/require-api-key.mjs";
import { validateTodo } from "../middlewares/validate-todo.mjs";

export const todoRouter = Router();

function loadTodo(req, res, next, id) {
  try { req.todo = getTodo(id); return next(); } catch (error) { return next(error); }
}

function healthHandler(req, res) { return res.json({ status: "ok" }); }
function listHandler(req, res) { return res.json(listTodos(req.query)); }
function getHandler(req, res) { return res.json(req.todo); }
function createHandler(req, res) { return res.status(201).json(createTodo(req.body)); }
function updateHandler(req, res) { return res.json(updateTodo(req.params.id, req.body)); }
function deleteHandler(req, res) { deleteTodo(req.params.id); return res.status(204).end(); }

todoRouter.param("id", loadTodo);
todoRouter.get("/health", healthHandler);
todoRouter.use(requireApiKey);
todoRouter.get("/", listHandler);
todoRouter.get("/:id", getHandler);
todoRouter.post("/", validateTodo, createHandler);
todoRouter.post("/todos", validateTodo, createHandler);
todoRouter.put("/:id", validateTodo, updateHandler);
todoRouter.delete("/:id", deleteHandler);
