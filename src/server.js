import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import doctorRoutes from "./routes/doctor.routes.js";
import appointmentRoutes from "./routes/appointment.routes.js";
import reviewRoutes from "./routes/review.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

// Reflect the request origin so any deployed client (and local dev) can call the
// API without CORS failures. We use Authorization-header (Bearer) auth.
app.use(
  cors({
    origin: true,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());
app.use(cookieParser());

// Health check — works even if the database is unreachable.
app.get("/", (req, res) => {
  res.json({ status: "ok", service: "DocAppoint API", developer: "Hridi" });
});

// Ensure the database connection is ready before handling data routes.
// On serverless this reuses the cached connection across invocations.
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("Database connection error:", err.message);
    res.status(503).json({ message: "Database connection error. Please try again shortly." });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/users", userRoutes);

// Fallback 404 for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

// Start a long-lived server only when running directly (local / Render / Node host).
// On Vercel serverless the exported app is used as the request handler instead.
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  connectDB()
    .then(() => app.listen(PORT, () => console.log(`DocAppoint API running on port ${PORT}`)))
    .catch((err) => {
      console.error("Failed to start server:", err.message);
      process.exit(1);
    });
}

export default app;
