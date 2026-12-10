# CE385 Week 5 — Workshop 4

โปรเจกต์นี้ทำตาม Workshop 4 ใน PDF และเก็บแบบฝึกทั้ง 4 ข้อไว้ โดย `app.mjs` เปิดแอปข้อ 4 ซึ่งเป็นเวอร์ชันสุดท้าย

## ติดตั้งและรัน

```bash
npm install
npm run dev
```

เซิร์ฟเวอร์ใช้พอร์ต `3000`; กด `Ctrl+C` เพื่อหยุด

## โครงสร้างงาน

- `ex1-server-routes.mjs` — health, รายการทั้งหมด, GET ตาม id
- `ex2-middleware.mjs` — logger, API key middleware และลำดับ middleware
- `ex3-crud.mjs` — CRUD, validation, filtering และ sorting
- `ex4-router-error.mjs` — เวอร์ชันสุดท้าย แยก Router/service/data และ error handling
- `routes/` — Router และ HTTP handlers (handler สั้น ไม่เกิน 4 บรรทัด)
- `services/` — business rules และ `AppError`
- `data/` — ข้อมูลเริ่มต้นและฟังก์ชันจัดการข้อมูล ไม่ export array ตรง ๆ
- `middlewares/` — `validateTodo`, logger, API key, notFound, errorHandler
- `postman/` — Collection 15 requests และ Environment

## API (ข้อ 4)

Base URL: `http://localhost:3000/api/v1/todos`

ต้องส่ง `x-api-key: ce385` ทุกเส้น ยกเว้น `/health`

| Method | Path | ผลลัพธ์ |
| --- | --- | --- |
| GET | `/health` | 200 `{ "status": "ok" }` |
| GET | `/` | 200 `{ "total": number, "items": [...] }` |
| GET | `/:id` | 200 พร้อม todo หรือ 404 JSON |
| POST | `/` หรือ `/todos` | 201 พร้อม todo; ผ่าน `validateTodo` |
| PUT | `/:id` | 200; รองรับ 400, 404, 409 |
| DELETE | `/:id` | 204 ไม่มี body หรือ 404 |

มีข้อมูลเริ่มต้น 4 รายการ ฟิลด์ `id` เป็น string, `title` เป็น string, `done` เป็น boolean และ `priority` เป็น `high`, `normal` หรือ `low`. title ซ้ำได้ 409.

ตัวกรอง: `?done=true|false`, `?q=ข้อความ`, `?sort=title`. query เป็น string จึงตรวจ `done === "false"` อย่างชัดเจนก่อนแปลงเป็น boolean

## ทดสอบผ่าน Postman

1. เปิด VS Code Terminal แล้วรัน `npm run dev`
2. Postman เลือก Import แล้ว import `postman/CE385-Workshop-4.postman_collection.json` และ `postman/CE385-Week5-Local.postman_environment.json`
3. เลือก Environment `CE385 Week 5 Local`
4. ส่ง requests ตามลำดับ; Collection ตรวจ status/body และเก็บ id จาก POST ไว้ใช้กับ PUT/DELETE

Collection ครอบคลุม 200, 201, 204, 400, 401, 403, 404 และ 409 รวมทั้ง filtering, search, sort และ JSON error responses

## คำถามท้าย Workshop

### ข้อ 1

- `"type": "module"` เปิดใช้ ES Modules (`import`/`export`); หากไม่ตั้งและยังใช้ `import` ในโปรเจกต์ CommonJS จะเกิด SyntaxError
- `404` ระบุว่า resource id ไม่มีอยู่ แยกจากการขอรายการทั้งหมดที่มีข้อมูลว่าง ซึ่งยังเป็น `200`
- `nodemon` restart server เมื่อไฟล์เปลี่ยน ส่วน `node` ไม่ restart; `nodemon` ใช้ตอนพัฒนาจึงอยู่ใน `devDependencies`

### ข้อ 2

logger อยู่ก่อน auth และจับเวลาจน response `finish` จึงบันทึกทุก request รวมที่ถูกปฏิเสธ; ไม่มี key ได้ `401`, key ผิดได้ `403`, key `ce385` ผ่าน และ `/health` ใช้ได้โดยไม่ต้องมี key

### ข้อ 3

- `?done=false` เป็น string และ truthy ใน JavaScript จึงต้องเทียบ `done === "false"` โดยตรงก่อนแปลงเป็น boolean
- DELETE ใช้ `204` ไม่มี body; เรียกซ้ำอาจได้ `404` แต่ผลต่อ state เหมือนเดิม จึง idempotent
- PUT แทน resource ทั้งชุด ส่วน PATCH เปลี่ยนบาง field; งานนี้ใช้ PUT เพราะส่งครบทุก field

### ข้อ 4

- ย้าย endpoint group ไป `/api/v2/todos` แก้ mount path จุดเดียวใน `ex4-router-error.mjs`; route ใช้ path สัมพัทธ์
- error handler ต้องมี 4 parameters เพื่อให้ Express จัดเป็น error middleware; เขียน 3 ตัวจะไม่ถูกเรียกเป็น error handler
- service ที่ไม่ import Express ทดสอบและ reuse ได้โดยไม่ผูกกับ HTTP framework และแยก business rules จาก transport
- Express 4 ไม่จับ rejected Promise จาก async handler ให้อัตโนมัติ ต้อง `try/catch` แล้ว `next(error)` หรือใช้ async wrapper; handlers ในงานนี้ synchronous

## ไฟล์ส่งงาน

ส่ง `package.json`, `package-lock.json`, source files และ Postman Collection/Environment `.json`; ไม่ต้องส่ง `node_modules/`
