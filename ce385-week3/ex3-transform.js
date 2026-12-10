// Workshop 2 ข้อ 3: สรุปผลการเรียน
const students = [
  { id: "6501", name: "สมชาย", major: "CE", score: 78 },
  { id: "6502", name: "สมหญิง", major: "IT", score: 88 },
  { id: "6503", name: "วิชัย", major: "CE", score: 45 },
  { id: "6504", name: "มาลี", major: "IT", score: 67 },
  { id: "6505", name: "อนันต์", major: "CE", score: 92 },
  { id: "6506", name: "นิดา", major: "IT", score: 51 },
];
const GRADE_RULES = [
  { minimum: 80, grade: "A" }, { minimum: 75, grade: "B+" },
  { minimum: 70, grade: "B" }, { minimum: 65, grade: "C+" },
  { minimum: 60, grade: "C" }, { minimum: 55, grade: "D+" },
  { minimum: 50, grade: "D" }, { minimum: 0, grade: "F" },
];
const toGrade = (score) => GRADE_RULES.find((rule) => score >= rule.minimum)?.grade ?? "F";
const getNames = (list) => list.map((student) => student.name);
const getPassedStudents = (list) => list.filter((student) => student.score >= 50);
const getTotalScore = (list) => list.reduce((total, student) => total + student.score, 0);
const getAverageScore = (list) => list.length === 0 ? 0 : Number((getTotalScore(list) / list.length).toFixed(2));
const countByGrade = (list) => list.reduce((counts, student) => {
  const grade = toGrade(student.score);
  counts[grade] = (counts[grade] ?? 0) + 1;
  return counts;
}, {});
const getTopStudent = (list) => list.reduce((top, student) => !top || student.score > top.score ? student : top, undefined);

console.log("ชื่อ:", getNames(students));
console.log("ผู้สอบผ่าน:", getPassedStudents(students));
console.log("คะแนนรวม:", getTotalScore(students));
console.log("คะแนนเฉลี่ย:", getAverageScore(students));
console.log("นับตามเกรด:", countByGrade(students));
console.log("คะแนนสูงสุด:", getTopStudent(students));
const cePassedAverage = students.filter((student) => student.major === "CE").map((student) => student.score).reduce((total, score, _, scores) => total + score / scores.length, 0);
console.log("ค่าเฉลี่ย CE ที่ผ่าน (filter → map → reduce):", cePassedAverage);
const empty = [];
console.log("ทดสอบ array ว่าง:", {
  names: getNames(empty), passed: getPassedStudents(empty), total: getTotalScore(empty),
  average: getAverageScore(empty), grades: countByGrade(empty), top: getTopStudent(empty),
});
