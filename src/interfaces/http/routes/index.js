import express from "express";
import { healthRoutes } from "./health.routes.js";
import { attendanceRoutes } from "./attendance.routes.js";

function buildHttpRouter() {
  const router = express.Router();
  router.use(healthRoutes);
  router.use("/api", attendanceRoutes);
  return router;
}

export { buildHttpRouter };

