import "dotenv/config";
import { app } from "./app.js";
import { prisma } from "./lib/prisma.js";

const port = Number(process.env.PORT ?? 3000);
const server = app.listen(port, () => {
  console.log(`เซิร์ฟเวอร์พร้อมรับคำขอที่ http://localhost:${port}`);
  console.log(`ลองยิงดู: curl http://localhost:${port}/api/v1/students`);
});

const shutdown = async () => {
  console.log("\nกำลังปิดเซิร์ฟเวอร์...");
  server.close();
  await prisma.$disconnect();
  process.exit(0);
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
