import { AppError } from "../services/app-error.mjs";

export function requireApiKey(req, res, next) {
  const key = req.get("x-api-key");
  if (!key) return next(new AppError(401, "ต้องส่ง x-api-key"));
  if (key !== "ce385") return next(new AppError(403, "x-api-key ไม่ถูกต้อง"));
  next();
}
