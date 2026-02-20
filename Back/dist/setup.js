"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const db_1 = require("./db");
const createTables = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Drop existing table if needed (optional, but safer for development reset)
        // await pool.query("DROP TABLE IF EXISTS students CASCADE;"); 
        // 1. Users Table (for login)
        yield db_1.pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL
      );
    `);
        // 2. Students Table (base for attendance/marks)
        yield db_1.pool.query(`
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
        yield db_1.pool.query(`
      CREATE TABLE IF NOT EXISTS attendance (
        student_id VARCHAR(50) PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
        total_present INT DEFAULT 0,
        total_absent INT DEFAULT 0
      );
    `);
        // 4. Marks Table
        yield db_1.pool.query(`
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
    }
    catch (err) {
        console.error("❌ Error creating tables:", err);
        process.exit(1);
    }
});
createTables();
