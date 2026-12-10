import express from "express";
import { logger } from "./middlewares/logger.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { notFoundHandler } from "./middlewares/not-found.middleware.js";
import { studentRouter } from "./routes/student.routes.js";

export const app = express();
app.use(express.json());
app.use(logger);
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/v1/students", studentRouter);
app.use(notFoundHandler);
app.use(errorHandler);
