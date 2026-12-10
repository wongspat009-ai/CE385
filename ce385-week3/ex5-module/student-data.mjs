// เก็บข้อมูลนักศึกษาไว้ภายในโมดูล ไม่ export ตัวแปร array โดยตรง
const students = [
  { id: "6501", name: "สมชาย", major: "CE", score: 78 },
  { id: "6502", name: "สมหญิง", major: "IT", score: 88 },
  { id: "6503", name: "วิชัย", major: "CE", score: 45 },
  { id: "6504", name: "มาลี", major: "IT", score: 67 },
  { id: "6505", name: "อนันต์", major: "CE", score: 92 },
  { id: "6506", name: "นิดา", major: "IT", score: 51 },
];

export const getAllStudents = () => students.map((student) => ({ ...student }));
export const findStudentById = (id) => {
  const student = students.find((item) => item.id === id);
  return student ? { ...student } : undefined;
};
