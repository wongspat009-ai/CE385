import express from "express";
import { getTodo, listTodos } from "./services/todo-service.mjs";

const app = express();
app.get("/health", (req, res) => res.json({ status: "ok" }));
app.get("/todos", (req, res) => res.json(listTodos().items));
app.get("/todos/:id", (req, res, next) => {
  try { return res.json(getTodo(req.params.id)); } catch (error) { return next(error); }
});
app.use((req, res) => res.status(404).json({ error: `ไม่พบเส้นทาง ${req.originalUrl}` }));
app.use((err, req, res, next) => res.status(err.status ?? 500).json({ error: err.message }));

app.listen(3000, () => console.log("ex1 listening at http://localhost:3000"));
