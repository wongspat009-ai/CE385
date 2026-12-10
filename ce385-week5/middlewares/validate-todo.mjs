import { AppError } from "../services/app-error.mjs";
import { hasTodoTitle } from "../services/todo-service.mjs";

const priorities = new Set(["high", "normal", "low"]);

export function validateTodo(req, res, next) {
  const { title, done, priority } = req.body ?? {};
  if (typeof title !== "string" || !title.trim()) {
    return next(new AppError(400, "กรุณาระบุ title เป็นข้อความที่ไม่ว่าง"));
  }
  if (typeof done !== "boolean") {
    return next(new AppError(400, "กรุณาระบุ done เป็น true หรือ false"));
  }
  if (!priorities.has(priority)) {
    return next(new AppError(400, "priority ต้องเป็น high, normal หรือ low"));
  }
  if (hasTodoTitle(title, req.params.id)) return next(new AppError(409, "มีรายการที่ใช้ title นี้แล้ว"));
  next();
}
