import { db } from "../infrastructure/db/mysql.js";

function normalizeStatus(status) {
  const s = String(status || "").trim().toLowerCase();
  if (s === "present" || s === "p") return "Present";
  if (s === "absent" || s === "a") return "Absent";
  const err = new Error('status must be "Present" or "Absent"');
  err.statusCode = 400;
  throw err;
}

function normalizeDate(date) {
  if (!date) return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const s = String(date).trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    const err = new Error('date must be "YYYY-MM-DD"');
    err.statusCode = 400;
    throw err;
  }
  return s;
}

export const attendanceService = {
  async markAttendance({ subjectName, studentRollNo, status, date }) {
    if (!subjectName) {
      const err = new Error("subjectName is required");
      err.statusCode = 400;
      throw err;
    }
    if (studentRollNo === undefined || studentRollNo === null || studentRollNo === "") {
      const err = new Error("studentRollNo is required");
      err.statusCode = 400;
      throw err;
    }

    const finalStatus = normalizeStatus(status);
    const finalDate = normalizeDate(date);

    // 1) Find subject_id from subject name
    const [subjects] = await db.query(
      "SELECT subject_id FROM subjects WHERE subject_name = ? LIMIT 1",
      [subjectName]
    );
    if (!subjects.length) {
      const err = new Error("Subject not found");
      err.statusCode = 404;
      throw err;
    }
    const subjectId = subjects[0].subject_id;

    // 2) (Optional) Check student exists (roll no == student_id)
    const [students] = await db.query(
      "SELECT student_id FROM students WHERE student_id = ? LIMIT 1",
      [studentRollNo]
    );
    if (!students.length) {
      const err = new Error("Student not found");
      err.statusCode = 404;
      throw err;
    }

    // 3) Insert or update attendance (unique: student_id, subject_id, date)
    await db.query(
      `INSERT INTO attendance (student_id, subject_id, date, status)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE status = VALUES(status)`,
      [studentRollNo, subjectId, finalDate, finalStatus]
    );

    return {
      studentRollNo: Number(studentRollNo),
      subjectName,
      status: finalStatus,
      date: finalDate,
    };
  },

  async markBulkAttendance({ subjectName, date, data }) {
    if (!subjectName) {
      const err = new Error("subjectName is required");
      err.statusCode = 400;
      throw err;
    }
    if (!Array.isArray(data) || data.length === 0) {
      const err = new Error("data must be a non-empty array");
      err.statusCode = 400;
      throw err;
    }

    const finalDate = normalizeDate(date);
    const payload = data.map((row) => ({
      student_id: row.student_id ?? row.studentId ?? row.studentRollNo,
      status: normalizeStatus(row.status),
    }));

    if (payload.some((r) => r.student_id === undefined || r.student_id === null || r.student_id === "")) {
      const err = new Error("Each item must have student_id (or studentId)");
      err.statusCode = 400;
      throw err;
    }

    // Calls MySQL procedure:
    // CALL mark_bulk_attendance_json(subjectName, date, jsonArray)
    await db.query("CALL mark_bulk_attendance_json(?, ?, ?)", [
      subjectName,
      finalDate,
      JSON.stringify(payload),
    ]);

    return { subjectName, date: finalDate, count: payload.length };
  },
};

