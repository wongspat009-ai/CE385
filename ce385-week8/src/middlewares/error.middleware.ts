import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { AppError } from "../errors/app-error.js";
import { Prisma } from "../generated/prisma/client.js";

interface ErrorBody { error: { code: string; message: string; details?: unknown } }

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    const status = (error as ZodError & { httpStatus?: number }).httpStatus ?? 422;
    const body: ErrorBody = { error: {
      code: "VALIDATION_ERROR",
      message: "ข้อมูลที่ส่งมาไม่ถูกต้อง",
      details: error.issues.map((issue) => ({ field: issue.path.join(".") || "(ทั้งก้อน)", message: issue.message })),
    } };
    res.status(status).json(body);
    return;
  }
  if (error instanceof AppError) {
    res.status(error.statusCode).json({ error: { code: error.code, message: error.message } } satisfies ErrorBody);
    return;
  }
  if (error && typeof error.code === "string" && error.code === "P1001") {
    res.status(503).json({ error: { code: "DB_UNAVAILABLE", message: "ติดต่อฐานข้อมูลไม่ได้" } } satisfies ErrorBody);
    return;
  }
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    const map: Record<string, { status: number; code: string; message: string }> = {
      P2002: { status: 409, code: "DUPLICATE", message: "ข้อมูลนี้มีอยู่แล้วในระบบ" },
      P2025: { status: 404, code: "NOT_FOUND", message: "ไม่พบข้อมูลที่ต้องการแก้ไขหรือลบ" },
      P1001: { status: 503, code: "DB_UNAVAILABLE", message: "ติดต่อฐานข้อมูลไม่ได้" },
    };
    const hit = map[error.code];
    if (hit) {
      const target = (error.meta as { target?: string[] | string } | undefined)?.target;
      const field = Array.isArray(target) ? target.join(", ") : target;
      res.status(hit.status).json({ error: { code: hit.code, message: hit.message, ...(field ? { details: { field } } : {}) } } satisfies ErrorBody);
      return;
    }
  }
  console.error("[UNHANDLED]", error);
  res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "เกิดข้อผิดพลาดภายในระบบ" } } satisfies ErrorBody);
};
