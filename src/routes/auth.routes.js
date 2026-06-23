import { Router } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { signToken } from "../utils/token.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

const buildUserPayload = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  photoURL: user.photoURL,
  provider: user.provider,
  role: user.role,
});

const passwordIsValid = (password) =>
  typeof password === "string" &&
  password.length >= 6 &&
  /[A-Z]/.test(password) &&
  /[a-z]/.test(password);

// Register a new user (email/password)
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, photoURL } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required." });
    }
    if (!passwordIsValid(password)) {
      return res.status(400).json({
        message:
          "Password must be at least 6 characters and include an uppercase and a lowercase letter.",
      });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashed,
      photoURL: photoURL || undefined,
      provider: "local",
    });

    return res.status(201).json({ message: "Registration successful.", user: buildUserPayload(user) });
  } catch (err) {
    console.error("Register error:", err);
    return res.status(500).json({ message: "Something went wrong during registration." });
  }
});

// Login with email/password
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
    if (!user || !user.password) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = signToken({ id: user._id, email: user.email, name: user.name });
    return res.json({ message: "Login successful.", token, user: buildUserPayload(user) });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "Something went wrong during login." });
  }
});

// Social login / signup (Google). Creates the user if they don't exist.
router.post("/social", async (req, res) => {
  try {
    const { name, email, photoURL } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required for social login." });
    }

    let user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      user = await User.create({
        name: name || email.split("@")[0],
        email: email.toLowerCase(),
        photoURL: photoURL || undefined,
        provider: "google",
      });
    }

    const token = signToken({ id: user._id, email: user.email, name: user.name });
    return res.json({ message: "Login successful.", token, user: buildUserPayload(user) });
  } catch (err) {
    console.error("Social login error:", err);
    return res.status(500).json({ message: "Something went wrong during social login." });
  }
});

// Return the currently authenticated user (used to restore session on reload)
router.get("/me", requireAuth, async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ message: "User not found." });
  return res.json({ user: buildUserPayload(user) });
});

export default router;
