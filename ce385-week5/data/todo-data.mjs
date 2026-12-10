const todos = [
  { id: "1", title: "อ่านบทเรียน Node.js", done: true, priority: "high" },
  { id: "2", title: "ทำ Workshop 4", done: false, priority: "high" },
  { id: "3", title: "ทดสอบ API ด้วย Postman", done: false, priority: "normal" },
  { id: "4", title: "ทบทวน Middleware", done: false, priority: "low" },
];

let nextId = 5;

export function readTodos() {
  return todos.map((todo) => ({ ...todo }));
}

export function readTodo(id) {
  const todo = todos.find((item) => item.id === id);
  return todo ? { ...todo } : null;
}

export function insertTodo(input) {
  const todo = { id: String(nextId++), ...input };
  todos.push(todo);
  return { ...todo };
}

export function replaceTodo(id, input) {
  const index = todos.findIndex((item) => item.id === id);
  if (index === -1) return null;
  todos[index] = { id, ...input };
  return { ...todos[index] };
}

export function removeTodo(id) {
  const index = todos.findIndex((item) => item.id === id);
  if (index === -1) return false;
  todos.splice(index, 1);
  return true;
}
