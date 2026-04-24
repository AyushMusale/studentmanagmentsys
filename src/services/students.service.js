import { db } from "../infrastructure/db/mysql.js";

export const studentsService = {
  async getStudentsBySubject({ subjectName }) {
    if (!subjectName) {
      const err = new Error("subjectName is required");
      err.statusCode = 400;
      throw err;
    }

    // Join: student_subjects (student_id, subject_id) -> students + subjects
    const [rows] = await db.query(
      `SELECT s.student_id, s.name, s.email
       FROM students s
       JOIN student_subjects ss ON ss.student_id = s.student_id
       JOIN subjects sub ON sub.subject_id = ss.subject_id
       WHERE sub.subject_name = ?
       ORDER BY s.student_id`,
      [subjectName]
    );

    return rows;
  },
};

