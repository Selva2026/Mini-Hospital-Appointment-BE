
import express from "express";
import { protect } from "../middleware/auth.js";
import { roleCheck } from "../middleware/role.js";
import {
  bookAppointment,
  doctorAppointments,
  updateStatus,
  patientHistory,
  getAllDoctors
} from "../controllers/appointment.controller.js";

const router = express.Router();

router.post("/", protect, roleCheck("patient"), bookAppointment);
router.get("/doctor", protect, roleCheck("doctor"), doctorAppointments);
router.put("/:id", protect, roleCheck("doctor"), updateStatus);
router.get("/patient", protect, roleCheck("patient"), patientHistory);
router.get("/doctorlist", protect , getAllDoctors);

export default router;
