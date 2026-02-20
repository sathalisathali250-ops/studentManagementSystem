import dotenv from "dotenv";
dotenv.config();
import { pool } from "./db";

const createTables = async () => {
  try {
    // Drop existing table if needed (optional, but safer for development reset)
    // await pool.query("DROP TABLE IF EXISTS students CASCADE;"); 

    // 1. Users Table (for login)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL
      );
    `);

    // 2. Students Table (base for attendance/marks)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS students (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(20),
        gender VARCHAR(10),
        address TEXT,
        dob DATE
      );
    `);

    // 3. Attendance Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS attendance (
        student_id VARCHAR(50) PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
        total_present INT DEFAULT 0,
        total_absent INT DEFAULT 0
      );
    `);

    // 4. Marks Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS marks (
        student_id VARCHAR(50) PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
        tamil INT,
        english INT,
        maths INT,
        science INT,
        social INT,
        total INT,
        grade VARCHAR(5),
        result VARCHAR(10)
      );
    `);

    console.log("✅ Students table created/verified successfully.");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error creating tables:", err);
    process.exit(1);
  }
};

createTables();
