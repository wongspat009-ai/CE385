import { insertTodo, readTodo, readTodos, removeTodo, replaceTodo } from "../data/todo-data.mjs";
import { AppError } from "./app-error.mjs";

const allowedPriorities = new Set(["high", "normal", "low"]);

function assertTodo(input) {
  if (!input || typeof input.title !== "string" || !input.title.trim()) {
    throw new AppError(400, "กรุณาระบุ title เป็นข้อความที่ไม่ว่าง");
  }
  if (typeof input.done !== "boolean") {
    throw new AppError(400, "กรุณาระบุ done เป็น true หรือ false");
  }
  if (!allowedPriorities.has(input.priority)) {
    throw new AppError(400, "priority ต้องเป็น high, normal หรือ low");
  }
}

function assertUniqueTitle(title, exceptId) {
  const duplicate = readTodos().some(
    (todo) => todo.id !== exceptId && todo.title.trim().toLowerCase() === title.trim().toLowerCase(),
  );
  if (duplicate) throw new AppError(409, "มีรายการที่ใช้ title นี้แล้ว");
}

export function listTodos(filters = {}) {
  let items = readTodos();
  if (filters.done === "true" || filters.done === "false") {
    items = items.filter((todo) => todo.done === (filters.done === "true"));
  }
  if (typeof filters.q === "string" && filters.q.trim()) {
    const query = filters.q.trim().toLowerCase();
    items = items.filter((todo) => todo.title.toLowerCase().includes(query));
  }
  if (filters.sort === "title") {
    items.sort((a, b) => a.title.localeCompare(b.title, "th"));
  }
  return { total: items.length, items };
}

export function getTodo(id) {
  const todo = readTodo(id);
  if (!todo) throw new AppError(404, `ไม่พบรายการ ${id}`);
  return todo;
}

export function createTodo(input) {
  assertTodo(input);
  assertUniqueTitle(input.title);
  return insertTodo({ title: input.title.trim(), done: input.done, priority: input.priority });
}

export function updateTodo(id, input) {
  getTodo(id);
  assertTodo(input);
  assertUniqueTitle(input.title, id);
  return replaceTodo(id, { title: input.title.trim(), done: input.done, priority: input.priority });
}

export function deleteTodo(id) {
  getTodo(id);
  removeTodo(id);
}

export function hasTodoTitle(title, exceptId) {
  return readTodos().some(
    (todo) => todo.id !== exceptId && todo.title.trim().toLowerCase() === title.trim().toLowerCase(),
  );
}
