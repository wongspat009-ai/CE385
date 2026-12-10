// --- Hoisting ---
console.log("เรียก addA ก่อนประกาศ =", addA(1, 2));   // ใช้ได้
function addA(a, b) { return a + b; }

try {
  console.log(addB(1, 2));                            // พัง
} catch (error) {
  console.log("เรียก addB ก่อนประกาศ =", error.name + ": " + error.message);
}
const addB = (a, b) => a + b;

// --- this ---
const timer = {
  name: "ตัวจับเวลาของ CE385",
  startWithArrow() {
    setTimeout(() => console.log("arrow    -> this.name =", this.name), 50);
  },
  startWithFunction() {
    setTimeout(function () {
      console.log("function -> this.name =", this && this.name);
    }, 50);
  },
};

timer.startWithArrow();      // ได้ชื่อ เพราะ arrow ยืม this มาจากรอบนอก
timer.startWithFunction();   // ไม่ได้ชื่อ เพราะ this เปลี่ยนไปแล้ว// Workshop 2 ข้อ 1: ฟังก์ชันคำนวณคะแนน
const GRADE_RULES = [
  { minimum: 80, grade: "A" },
  { minimum: 75, grade: "B+" },
  { minimum: 70, grade: "B" },
  { minimum: 65, grade: "C+" },
  { minimum: 60, grade: "C" },
  { minimum: 55, grade: "D+" },
  { minimum: 50, grade: "D" },
  { minimum: 0, grade: "F" },
];

const isValidScore = (score) => typeof score === "number" && Number.isFinite(score) && score >= 0 && score <= 100;
const toGrade = (score) => {
  if (!isValidScore(score)) return "คะแนนไม่ถูกต้อง";
  return GRADE_RULES.find((rule) => score >= rule.minimum).grade;
};
const calculateWorkshopScore = (raw, full = 60, weight = 20) => (raw / full) * weight;
function calculateTotal(workshop, attendance, project, midterm, final) {
  return workshop + attendance + project + midterm + final;
}

const students = [
  { id: "6501", name: "สมชาย", raw: 48, attendance: 8, project: 18, midterm: 22, final: 25 },
  { id: "6502", name: "สมหญิง", raw: 55, attendance: 8, project: 18, midterm: 24, final: 25 },
  { id: "6503", name: "วิชัย", raw: 30, attendance: 6, project: 14, midterm: 16, final: 20 },
];
const scoreReport = students.map((student) => {
  const workshop = calculateWorkshopScore(student.raw);
  const total = calculateTotal(workshop, student.attendance, student.project, student.midterm, student.final);
  return { id: student.id, name: student.name, valid: isValidScore(total), total: Number(total.toFixed(2)), grade: toGrade(total) };
});
console.table(scoreReport);

const defaultScore = calculateWorkshopScore(48);
const explicitDefaultScore = calculateWorkshopScore(48, 60, 20);
console.log("ค่าเริ่มต้นตรงกัน:", defaultScore === explicitDefaultScore, defaultScore, explicitDefaultScore);
const changedWeightScore = calculateWorkshopScore(48, undefined, 25);
// ส่ง undefined ให้พารามิเตอร์ full ทำให้ใช้ค่าเริ่มต้น 60; weight ใช้ 25 จึงได้ 20 คะแนน
console.log("เปลี่ยน weight เป็น 25:", changedWeightScore);

