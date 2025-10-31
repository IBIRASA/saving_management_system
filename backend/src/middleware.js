import jwt from "jsonwebtoken";
import { loadDB } from "./db.js";

export function requireAdmin(req, res, next) {
  const key = req.headers["x-admin-key"];
  if (!key || key !== process.env.ADMIN_KEY) return res.status(403).json({ message: "Admin key required" });
  return next();
}
// requireAuth: only check JWT & user existence (no device checks)
export function requireAuth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) return res.status(401).json({ message: "Missing token" });
  const token = auth.split(" ")[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const db = loadDB();
    const user = db.users.find((u) => u.id === payload.userId);
    if (!user) return res.status(401).json({ message: "User not found" });

    req.userRecord = user;
    next();
  } catch (e) {
    return res.status(401).json({ message: "Invalid token" });
  }
}