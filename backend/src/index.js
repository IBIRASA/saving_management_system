import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { loadDB, saveDB } from "./db.js";
import { createPassword, verifyPassword, genId, toUserDTO } from "./utils.js";
import { requireAuth } from "./middleware.js";

dotenv.config();
const app = express();
app.use((req, res, next) => {
  console.log(`[REQ] ${new Date().toISOString()} ${req.method} ${req.originalUrl} - Host:${req.headers.host}`);
  next();
});
app.use(cors()); // allow all origins for now
app.use(express.json());
// simple health check
app.get("/ping", (req, res) => res.json({ ok: true, time: new Date().toISOString() }));
const PORT = process.env.PORT || 4000;
// Helper: create token (only userId)
function createToken(userId) {
  const payload = { userId };
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "1h" });
}
// Register: require email & password
app.post("/auth/register", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "email & password required" });

  const db = loadDB();
  if (db.users.find((u) => u.email === email)) return res.status(409).json({ message: "Email already registered" });

  const { salt, hash } = createPassword(password);
  const user = {
    id: genId(),
    email,
    passwordHash: hash,
    salt,
    balance: 0,
    transactions: []
  };

  db.users.push(user);
  saveDB(db);

  const token = createToken(user.id);
  return res.json({ token, user: toUserDTO(user) });
});
// Login
app.post("/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "email & password required" });

  const db = loadDB();
  const user = db.users.find((u) => u.email === email);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  if (!verifyPassword(password, user.salt, user.passwordHash)) return res.status(401).json({ message: "Invalid credentials" });

  const token = createToken(user.id);
  return res.json({ token, user: toUserDTO(user) });
});

// get profile
app.get("/auth/me", (req, res) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) return res.status(401).json({ message: "Missing token" });
  try {
    const token = auth.split(" ")[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const db = loadDB();
    const user = db.users.find((u) => u.id === payload.userId);
    if (!user) return res.status(401).json({ message: "User not found" });
    return res.json({ user: toUserDTO(user) });
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
});
app.get("/savings/balance", requireAuth, (req, res) => {
  const user = req.userRecord;
  res.json({ balance: user.balance || 0 });
});
app.get("/savings/transactions", requireAuth, (req, res) => {
  const user = req.userRecord;
  res.json({ transactions: user.transactions || [] });
});

app.post("/savings/deposit", requireAuth, (req, res) => {
  const amt = Number(req.body.amount);
  if (!amt || amt <= 0) return res.status(400).json({ message: "Invalid amount" });

  const db = loadDB();
  const user = db.users.find((u) => u.id === req.userRecord.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  const tx = { id: genId(), type: "deposit", amount: amt, createdAt: new Date().toISOString() };
  user.transactions.push(tx);
  user.balance = (user.balance || 0) + amt;
  saveDB(db);
  res.json({ message: "Deposited", balance: user.balance, transaction: tx });
});
app.post("/savings/withdraw", requireAuth, (req, res) => {
  const amt = Number(req.body.amount);
  if (!amt || amt <= 0) return res.status(400).json({ message: "Invalid amount" });

  const db = loadDB();
  const user = db.users.find((u) => u.id === req.userRecord.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  if ((user.balance || 0) < amt) return res.status(400).json({ message: "Insufficient funds" });

  const tx = { id: genId(), type: "withdraw", amount: amt, createdAt: new Date().toISOString() };
  user.transactions.push(tx);
  user.balance = (user.balance || 0) - amt;
  saveDB(db);
  res.json({ message: "Withdrawn", balance: user.balance, transaction: tx });
});
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});