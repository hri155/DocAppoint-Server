import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specialty: { type: String, required: true },
    image: { type: String, required: true },
    experience: { type: String, required: true },
    availability: [{ type: String }],
    description: { type: String, required: true },
    hospital: { type: String, required: true },
    location: { type: String, required: true },
    fee: { type: Number, required: true },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    totalPatients: { type: Number, default: 0 },
    degrees: { type: String, default: "MBBS, FCPS" },
  },
  { timestamps: true }
);

export const Doctor = mongoose.model("Doctor", doctorSchema);
