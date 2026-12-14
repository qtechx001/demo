import mysql from "mysql2/promise";

let db;

export async function connectDatabase() {
  db = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });
  await db.query("SELECT 1");
  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT,
      user_id CHAR(36) NOT NULL,
      username VARCHAR(100) NOT NULL,
      mobile_number VARCHAR(32) NULL,
      email VARCHAR(255) NOT NULL,
      password VARCHAR(255) NULL,
      profile_image TEXT NULL,
      role VARCHAR(30) NOT NULL DEFAULT 'user',
      status VARCHAR(20) NOT NULL DEFAULT 'Active',
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      created_by VARCHAR(100) NOT NULL DEFAULT 'system',
      updated_by VARCHAR(100) NULL,
      provider VARCHAR(30) NOT NULL DEFAULT 'local',
      provider_account_id VARCHAR(255) NULL,
      google_client_id VARCHAR(255) NULL,
      PRIMARY KEY (id),
      UNIQUE KEY uq_users_user_id (user_id),
      UNIQUE KEY uq_users_email (email)
    )
  `);
  console.log("MySQL connected");
}

export function getDatabase() {
  if (!db) {
    throw new Error("Database has not been connected");
  }
  return db;
}