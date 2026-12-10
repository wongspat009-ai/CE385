// Workshop 2 ข้อ 4: Destructuring, Spread และการคัดลอกข้อมูล
const baseInfo = { id: "6501", name: "สมชาย", major: "CE" };
const scoreInfo = { id: "6501", score: 78, attendance: 9 };
const contactInfo = { id: "6501", contact: { email: "somchai@dpu.ac.th", phone: "081-111-1111" } };
const GRADE_RULES = [
  { minimum: 80, grade: "A" }, { minimum: 75, grade: "B+" },
  { minimum: 70, grade: "B" }, { minimum: 65, grade: "C+" },
  { minimum: 60, grade: "C" }, { minimum: 55, grade: "D+" },
  { minimum: 50, grade: "D" }, { minimum: 0, grade: "F" },
];
const toGrade = (score) => GRADE_RULES.find((rule) => score >= rule.minimum)?.grade ?? "F";
const mergeStudent = (base, score, contact) => ({ ...base, ...score, ...contact, grade: toGrade(score.score) });
const merged = mergeStudent(baseInfo, scoreInfo, contactInfo);
console.log("ข้อมูลรวม:", merged);
const shallowCopy = { ...merged };
shallowCopy.contact.email = "changed@example.com";
console.log("อีเมลต้นฉบับเปลี่ยนตาม shallow copy:", merged.contact.email);
// Spread ชั้นนอกคัดลอกเฉพาะ object ชั้นแรก; nested contact ยังอ้างถึง object เดียวกัน
const safeCopy = { ...merged, contact: { ...merged.contact } };
safeCopy.contact.email = "safe@example.com";
console.log("ต้นฉบับหลังแก้สำเนาแบบ nested:", merged.contact.email);
const formatStudent = ({ name, score, grade, major = "ไม่ระบุ" }) => `${name} (${major}) — ${score} คะแนน เกรด ${grade}`;
console.log(formatStudent(merged));
const { contact, ...publicData } = merged;
console.log("ข้อมูลสาธารณะ:", publicData);
// API ไม่ควรเปิดเผย contact ให้ทุกคน เพราะเป็นข้อมูลส่วนบุคคลและควรจำกัดสิทธิ์ตามความจำเป็น
