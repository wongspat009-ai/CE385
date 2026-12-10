import type { RequestHandler } from "express";
export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).json({ error: { code: "ROUTE_NOT_FOUND", message: `ไม่มีเส้นทาง ${req.method} ${req.originalUrl} ในระบบนี้` } });
};
