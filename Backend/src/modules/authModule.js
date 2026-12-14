import bcrypt from "bcryptjs";
import { getDatabase } from "../config/db.js";

async function hashPassword(password) {
  return bcrypt.hash(password, 10);
}

async function verifyPassword(password, storedHash) {
  return bcrypt.compare(password, storedHash);
}

function toPublicUser(row) {
  const { password: _password, ...user } = row;
  return user;
}

export async function registerUser({ username, mobile_number, email, password }) {
  const database = getDatabase();
  const passwordHash = await hashPassword(password);
  const [result] = await database.execute(
    `INSERT INTO users (user_id, username, mobile_number, email, password)
     VALUES (UUID(), ?, ?, ?, ?)`,
    [username, mobile_number || null, email, passwordHash],
  );
  const [rows] = await database.execute(
    `SELECT id, user_id, username, mobile_number, email, profile_image, role, status,
            created_at, updated_at, created_by, updated_by, provider,
            provider_account_id, google_client_id
     FROM users WHERE id = ?`,
    [result.insertId],
  );
  return rows[0];
}

export async function authenticateUser(email, password) {
  const database = getDatabase();
  const [rows] = await database.execute(
    `SELECT id, user_id, username, mobile_number, email, password, profile_image,
            role, status, created_at, updated_at, created_by, updated_by,
            provider, provider_account_id, google_client_id
     FROM users WHERE email = ? LIMIT 1`,
    [email],
  );

  const user = rows[0];
  if (!user || !user.password || !(await verifyPassword(password, user.password))) {
    return null;
  }
  return toPublicUser(user);
}
