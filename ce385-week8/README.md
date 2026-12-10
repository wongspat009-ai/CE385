# CE385 Week 8 — RESTful API, Validation และ Prisma/PostgreSQL

## เตรียมและเริ่มใช้งาน

1. ใช้ Node.js 20 ขึ้นไป และ PostgreSQL ที่กำลังทำงาน
2. คัดลอก `.env.example` เป็น `.env` แล้วใส่รหัสผ่าน PostgreSQL ของเครื่องใน `DATABASE_URL`
3. ติดตั้งแพ็กเกจด้วย `npm install`
4. สร้างตารางและ Prisma Client ด้วย `npx prisma migrate dev`
5. ใส่ข้อมูลตัวอย่างด้วย `npm run seed`
6. ตรวจชนิดข้อมูลด้วย `npm run typecheck` แล้วเริ่มเซิร์ฟเวอร์ด้วย `npm run dev`

เซิร์ฟเวอร์ใช้พอร์ต 3000 โดยค่าเริ่มต้น ตรวจสถานะที่ `GET /health`.

## API

- `GET /api/v1/students?page=1&limit=3` — รายการ, ค้นหาด้วย `q`, เรียงด้วย `sort` และ `order`
- `GET /api/v1/students/:id` — รายการเดียว
- `POST /api/v1/students` — สร้างนักศึกษา (ตอบ `201` พร้อม `Location`)
- `PATCH /api/v1/students/:id` — แก้ข้อมูลบางฟิลด์
- `DELETE /api/v1/students/:id` — ลบ (ตอบ `204`)

Validation อยู่ที่ middleware ก่อนถึง service; ข้อผิดพลาดใช้โครง `{ error: { code, message, details? } }`.
อย่า commit `.env`, `node_modules`, `dist` หรือ `src/generated`.
