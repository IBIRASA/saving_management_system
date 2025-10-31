import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_DB = path.join(__dirname, "..", "db.json");

export function loadDB(dbFile = process.env.DB_FILE || DEFAULT_DB) {
  try {
    const raw = fs.readFileSync(path.resolve(dbFile), "utf-8");
    return JSON.parse(raw);
  } catch {
    const initial = { users: [] };
    saveDB(initial, dbFile);
    return initial;
  }
}

export function saveDB(db, dbFile = process.env.DB_FILE || DEFAULT_DB) {
  fs.writeFileSync(path.resolve(dbFile), JSON.stringify(db, null, 2), "utf-8");
}