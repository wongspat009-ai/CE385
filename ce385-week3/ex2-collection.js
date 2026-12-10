// Workshop 2 ข้อ 2: ทะเบียนนักศึกษา
const students = [
  { id: "6501", name: "สมชาย", major: "CE", score: 78, contact: { email: "somchai@dpu.ac.th", phone: "081-111-1111" } },
  { id: "6502", name: "สมหญิง", major: "IT", score: 88, contact: { email: "somying@dpu.ac.th", phone: "081-222-2222" } },
  { id: "6503", name: "วิชัย", major: "CE", score: 45, contact: { email: "wichai@dpu.ac.th", phone: "081-333-3333" } },
  { id: "6504", name: "มาลี", major: "IT", score: 67, contact: { email: "malee@dpu.ac.th", phone: "081-444-4444" } },
  { id: "6505", name: "อนันต์", major: "CE", score: 92, contact: { email: "anan@dpu.ac.th", phone: "081-555-5555" } },
  { id: "6506", name: "นิดา", major: "IT", score: 51, contact: { email: "nida@dpu.ac.th", phone: "081-666-6666" } },
];
const findById = (studentList, id) => studentList.find((student) => student.id === id);
const findByMajor = (studentList, major) => studentList.filter((student) => student.major === major);
const hasFailingStudent = (studentList) => studentList.some((student) => student.score < 50);
const getEmail = (studentList, id) => findById(studentList, id)?.contact?.email ?? "ไม่พบข้อมูลติดต่อ";

console.log("ค้นหา 6501:", findById(students, "6501"));
console.log("สาขา CE:", findByMajor(students, "CE").map(({ name }) => name));
console.log("มีผู้สอบตก:", hasFailingStudent(students));
console.log("อีเมล 6501:", getEmail(students, "6501"));
console.log("ไม่พบ 9999:", findById(students, "9999"));
console.log("อีเมล 9999:", getEmail(students, "9999"));
const newStudent = { id: "6507", name: "ปรีชา", major: "CE", score: 73 };
const updatedStudents = [...students, newStudent]; // สร้าง array ใหม่ ไม่แก้ students ด้วย push
console.log("คนที่ไม่มี contact:", getEmail(updatedStudents, "6507"));
