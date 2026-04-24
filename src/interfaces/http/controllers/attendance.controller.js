import { asyncHandler } from "../../../middlewares/asyncHandler.js";
import { attendanceService } from "../../../services/attendance.service.js";

const attendanceController = {
  /**
   * Body:
   * {
   *   "subjectName": "Math",
   *   "studentRollNo": 101,
   *   "status": "Present",
   *   "date": "2026-04-23"
   * }
   */
  markAttendance: asyncHandler(async (req, res) => {
    const { subjectName, studentRollNo, status, date } = req.body || {};

    const result = await attendanceService.markAttendance({
      subjectName,
      studentRollNo,
      status,
      date,
    });

    res.status(200).json({ ok: true, data: result });
  }),

  /**
   * Body:
   * {
   *   "subjectName": "Math",
   *   "date": "2026-04-23",
   *   "data": [
   *     { "student_id": 101, "status": "Present" },
   *     { "student_id": 102, "status": "Absent" }
   *   ]
   * }
   */
  markBulkAttendance: asyncHandler(async (req, res) => {
    const { subjectName, date, data } = req.body || {};

    const result = await attendanceService.markBulkAttendance({
      subjectName,
      date,
      data,
    });

    res.status(200).json({ ok: true, data: result });
  }),
};

export { attendanceController };

