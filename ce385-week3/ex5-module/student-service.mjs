// กฎธุรกิจรับข้อมูลผ่านพารามิเตอร์ และไม่พึ่งพาโมดูลข้อมูลหรือการแสดงผล
const GRADE_RULES = [
  { minimum: 80, grade: "A" }, { minimum: 75, grade: "B+" },
  { minimum: 70, grade: "B" }, { minimum: 65, grade: "C+" },
  { minimum: 60, grade: "C" }, { minimum: 55, grade: "D+" },
  { minimum: 50, grade: "D" }, { minimum: 0, grade: "F" },
];
export const toGrade = (score) => GRADE_RULES.find((rule) => score >= rule.minimum)?.grade ?? "F";
export const isPassing = (student) => student.score >= 50;
export const summarize = (students) => ({
  studentCount: students.length,
  averageScore: students.length === 0 ? 0 : Number((students.reduce((total, student) => total + student.score, 0) / students.length).toFixed(2)),
  passedCount: students.filter(isPassing).length,
  failingCount: students.filter((student) => !isPassing(student)).length,
});
