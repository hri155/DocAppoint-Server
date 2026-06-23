import { Router } from "express";
import { Appointment } from "../models/Appointment.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// All appointment routes require authentication
router.use(requireAuth);

// Create a new appointment (booking)
router.post("/", async (req, res) => {
  try {
    const {
      doctorId,
      doctorName,
      doctorImage,
      specialty,
      fee,
      patientName,
      gender,
      phone,
      appointmentDate,
      appointmentTime,
      notes,
    } = req.body;

    if (!doctorName || !patientName || !gender || !phone || !appointmentDate || !appointmentTime) {
      return res.status(400).json({ message: "Please fill in all required booking fields." });
    }

    const appointment = await Appointment.create({
      userEmail: req.user.email,
      doctorId,
      doctorName,
      doctorImage,
      specialty,
      fee,
      patientName,
      gender,
      phone,
      appointmentDate,
      appointmentTime,
      notes,
    });

    return res.status(201).json({ message: "Appointment booked successfully!", appointment });
  } catch (err) {
    console.error("Create appointment error:", err);
    return res.status(500).json({ message: "Failed to book appointment." });
  }
});

// Get appointments belonging to the logged-in user
router.get("/mine", async (req, res) => {
  try {
    const appointments = await Appointment.find({ userEmail: req.user.email }).sort({
      createdAt: -1,
    });
    return res.json(appointments);
  } catch (err) {
    return res.status(500).json({ message: "Failed to load your appointments." });
  }
});

// Update an appointment (only patient-editable fields, only own bookings)
router.patch("/:id", async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: "Appointment not found." });
    if (appointment.userEmail !== req.user.email) {
      return res.status(403).json({ message: "You can only update your own bookings." });
    }

    const { patientName, gender, phone, appointmentDate, appointmentTime, notes } = req.body;
    if (patientName !== undefined) appointment.patientName = patientName;
    if (gender !== undefined) appointment.gender = gender;
    if (phone !== undefined) appointment.phone = phone;
    if (appointmentDate !== undefined) appointment.appointmentDate = appointmentDate;
    if (appointmentTime !== undefined) appointment.appointmentTime = appointmentTime;
    if (notes !== undefined) appointment.notes = notes;

    await appointment.save();
    return res.json({ message: "Appointment updated successfully!", appointment });
  } catch (err) {
    console.error("Update appointment error:", err);
    return res.status(500).json({ message: "Failed to update appointment." });
  }
});

// Delete an appointment (only own bookings)
router.delete("/:id", async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: "Appointment not found." });
    if (appointment.userEmail !== req.user.email) {
      return res.status(403).json({ message: "You can only delete your own bookings." });
    }

    await appointment.deleteOne();
    return res.json({ message: "Appointment deleted successfully!" });
  } catch (err) {
    return res.status(500).json({ message: "Failed to delete appointment." });
  }
});

export default router;
