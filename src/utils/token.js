import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "dev_insecure_secret_change_me";

export const signToken = (payload) =>
  jwt.sign(payload, SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });

export const verifyToken = (token) => jwt.verify(token, SECRET);
