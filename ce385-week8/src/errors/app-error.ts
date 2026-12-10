export class AppError extends Error {
  constructor(public readonly statusCode: number, public readonly code: string, message: string) {
    super(message);
    this.name = "AppError";
  }
}
export const notFound = (message: string) => new AppError(404, "NOT_FOUND", message);
