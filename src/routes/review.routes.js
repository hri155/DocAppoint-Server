import { Router } from "express";
import { Review } from "../models/Review.js";
import { Appointment } from "../models/Appointment.js";
import { Doctor } from "../models/Doctor.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// Public: get reviews for a doctor
router.get("/doctor/:doctorId", async (req, res) => {
  try {
    const reviews = await Review.find({ doctorId: req.params.doctorId }).sort({ createdAt: -1 });
    return res.json(reviews);
  } catch (err) {
    return res.status(400).json({ message: "Failed to load reviews." });
  }
});

// Authenticated: add a review (only if the user booked this doctor)
router.post("/", requireAuth, async (req, res) => {
  try {
    const { doctorId, rating, comment, userName, userPhoto } = req.body;
    if (!doctorId || !rating || !comment) {
      return res.status(400).json({ message: "Doctor, rating and comment are required." });
    }

    const hasBooking = await Appointment.findOne({
      doctorId,
      userEmail: req.user.email,
    });
    if (!hasBooking) {
      return res
        .status(403)
        .json({ message: "You can only review a doctor after booking an appointment." });
    }

    const review = await Review.create({
      doctorId,
      userEmail: req.user.email,
      userName: userName || req.user.name,
      userPhoto,
      rating,
      comment,
    });

    // Recalculate the doctor's average rating
    const agg = await Review.aggregate([
      { $match: { doctorId: review.doctorId } },
      { $group: { _id: "$doctorId", avg: { $avg: "$rating" } } },
    ]);
    if (agg.length) {
      await Doctor.findByIdAndUpdate(doctorId, { rating: Math.round(agg[0].avg * 10) / 10 });
    }

    return res.status(201).json({ message: "Review added successfully!", review });
  } catch (err) {
    console.error("Add review error:", err);
    return res.status(500).json({ message: "Failed to add review." });
  }
});

export default router;
