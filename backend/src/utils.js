import crypto from "crypto";
import { v4 as uuidv4 } from "uuid";

export function genSalt() {
  return crypto.randomBytes(16).toString("hex");
}

// salted SHA-512
export function hashPassword(password, salt) {
  const h = crypto.createHash("sha512");
  h.update(salt + password);
  return h.digest("hex");
}

export function createPassword(password) {
  const salt = genSalt();
  const hash = hashPassword(password, salt);
  return { salt, hash };
}

export function verifyPassword(password, salt, hash) {
  const h = hashPassword(password, salt);
  return h === hash;
}

export function genId() {
  return uuidv4();
}

// simplified DTO: only public fields
export function toUserDTO(user) {
  return {
    id: user.id,
    email: user.email,
  };
}