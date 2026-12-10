export function errorHandler(err, req, res, next) {
  const status = Number.isInteger(err.status) ? err.status : 500;
  const message = status >= 500 ? "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์" : err.message;
  if (status >= 500) console.error(err);
  return res.status(status).json({ error: message });
}
