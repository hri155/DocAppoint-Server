import { Router } from "express";
import { User } from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// Update the logged-in user's profile (name + photo only)
router.patch("/profile", requireAuth, async (req, res) => {
  try {
    const { name, photoURL } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found." });

    if (name !== undefined && name.trim()) user.name = name.trim();
    if (photoURL !== undefined) user.photoURL = photoURL;
    await user.save();

    return res.json({
      message: "Profile updated successfully!",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        photoURL: user.photoURL,
        provider: user.provider,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Update profile error:", err);
    return res.status(500).json({ message: "Failed to update profile." });
  }
});

export default router;
