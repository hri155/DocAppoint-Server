import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    photoURL: {
      type: String,
      default:
        "https://i.ibb.co/0jZ3J0M/avatar-placeholder.png",
    },
    // password is optional so social-login accounts can exist without one
    password: { type: String, select: false },
    provider: { type: String, enum: ["local", "google"], default: "local" },
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
