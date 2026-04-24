import express from "express";
import { attendanceController } from "../controllers/attendance.controller.js";
import { studentsBySubjectController } from "../controllers/studentsBySubject.controller.js";

const router = express.Router();

// POST /api/attendance
router.post("/attendance", attendanceController.markAttendance);

// POST /api/attendance/bulk
router.post("/attendance/bulk", attendanceController.markBulkAttendance);

// GET /api/students-by-subject?subjectName=Math
router.get("/students-by-subject", studentsBySubjectController.getStudentsBySubject);

export { router as attendanceRoutes };

