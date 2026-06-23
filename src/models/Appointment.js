import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    userEmail: { type: String, required: true, lowercase: true, index: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
    doctorName: { type: String, required: true },
    doctorImage: { type: String },
    specialty: { type: String },
    fee: { type: Number },
    patientName: { type: String, required: true },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    phone: { type: String, required: true },
    appointmentDate: { type: String, required: true },
    appointmentTime: { type: String, required: true },
    notes: { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export const Appointment = mongoose.model("Appointment", appointmentSchema);
