import { getAllStudents } from "./student-data.mjs";
import { isPassing, summarize, toGrade } from "./student-service.mjs";

const students = getAllStudents();
const report = students.map((student) => ({
  id: student.id,
  name: student.name,
  major: student.major,
  score: student.score,
  grade: toGrade(student.score),
  status: isPassing(student) ? "ผ่าน" : "ไม่ผ่าน",
}));
console.table(report);
console.log("สรุปผล:", summarize(students));

// เพิ่มเกรด B+ ต้องแก้ student-service.mjs จุดเดียว (GRADE_RULES)
// ย้ายข้อมูลไปฐานข้อมูลต้องแก้ student-data.mjs เท่านั้น โดยคง API getAllStudents/findStudentById ไว้
// student-service.mjs ห้าม import ไฟล์ข้อมูล เพื่อให้กฎธุรกิจรับข้อมูลผ่านพารามิเตอร์ ทดสอบและนำกลับใช้ได้โดยไม่ผูกกับแหล่งข้อมูล
