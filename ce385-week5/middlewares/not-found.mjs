import { AppError } from "../services/app-error.mjs";

export function notFound(req, res, next) {
  next(new AppError(404, `ไม่พบเส้นทาง ${req.method} ${req.originalUrl}`));
}
