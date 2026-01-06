import express from "express";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import appointmentRoutes from "./routes/appointment.routes.js";
import dotenv from 'dotenv';
import cors from 'cors';


dotenv.config();
connectDB();
const PORT = process.env.PORT || 5001;
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api", appointmentRoutes);

app.listen(PORT, () => console.log("Server running on ", PORT));
