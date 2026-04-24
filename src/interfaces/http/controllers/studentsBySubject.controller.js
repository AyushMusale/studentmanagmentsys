import { asyncHandler } from "../../../middlewares/asyncHandler.js";
import { studentsService } from "../../../services/students.service.js";

const studentsBySubjectController = {
  // GET /api/students-by-subject?subjectName=Math
  getStudentsBySubject: asyncHandler(async (req, res) => {
    const subjectName = req.query?.subjectName;
    const students = await studentsService.getStudentsBySubject({ subjectName });
    res.json({ ok: true, data: students });
  }),
};

export { studentsBySubjectController };

