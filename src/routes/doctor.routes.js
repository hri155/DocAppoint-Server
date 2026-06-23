import { Router } from "express";
import { Doctor } from "../models/Doctor.js";

const router = Router();

// Get all doctors, with optional ?search= and ?sort=
router.get("/", async (req, res) => {
  try {
    const { search, sort } = req.query;
    const filter = {};
    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    let query = Doctor.find(filter);

    if (sort === "fee-asc") query = query.sort({ fee: 1 });
    else if (sort === "fee-desc") query = query.sort({ fee: -1 });
    else if (sort === "rating-desc") query = query.sort({ rating: -1 });
    else query = query.sort({ createdAt: -1 });

    const doctors = await query.exec();
    return res.json(doctors);
  } catch (err) {
    console.error("Get doctors error:", err);
    return res.status(500).json({ message: "Failed to load doctors." });
  }
});

// Get top rated doctors (limit 3)
router.get("/top", async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ rating: -1 }).limit(3);
    return res.json(doctors);
  } catch (err) {
    return res.status(500).json({ message: "Failed to load top doctors." });
  }
});

// Get a single doctor by id
router.get("/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: "Doctor not found." });
    return res.json(doctor);
  } catch (err) {
    return res.status(400).json({ message: "Invalid doctor id." });
  }
});

export default router;
