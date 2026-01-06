import Appointment from "../models/Appointment.js";
import User from "../models/User.js"

export const bookAppointment = async (req, res) => {
  const { doctorId, date, time } = req.body;

  const exists = await Appointment.findOne({ doctorId, date, time });
  if (exists) return res.status(400).json({ msg: "Slot already booked" });

  const appointment = await Appointment.create({
    doctorId,
    patientId: req.user.id,
    date,
    time
  });

  res.json({message:"Appointment Booked" , appointment});
};

export const doctorAppointments = async (req, res) => {
  const today = new Date().toISOString().split("T")[0];
  const data = await Appointment.find({
    doctorId: req.user.id,
    date: today
  });
  res.json(data);
};

export const updateStatus = async (req, res) => {
  await Appointment.findByIdAndUpdate(req.params.id, {
    status: "Completed"
  });
  res.json({ message: "Updated" });
};

export const patientHistory = async (req, res) => {
  const data = await Appointment.find({ patientId: req.user.id });
  res.json(data);
};

export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await User.find(
      { role: "doctor" }
    );

    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
