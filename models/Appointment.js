import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  doctorId: mongoose.Schema.Types.ObjectId,
  patientId: mongoose.Schema.Types.ObjectId,
  date: String,
  time: String,
  status: { type: String, default: "Pending" }
});

export default mongoose.model("Appointment", appointmentSchema);
