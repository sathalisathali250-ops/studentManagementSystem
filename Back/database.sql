-- INSTRUCTIONS FOR POSTGRES APP / PGADMIN:
-- 1. Create a new database named "sms" (if it doesn't exist).
-- 2. Open the Query Tool for the "sms" database.
-- 3. Copy and run the code below to create the tables.

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS students (
    id VARCHAR(50) PRIMARY KEY, -- Manual ID from frontend
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    gender VARCHAR(10),
    address TEXT,
    dob DATE
);

CREATE TABLE IF NOT EXISTS attendance (
    student_id VARCHAR(50) REFERENCES students(id) ON DELETE CASCADE,
    total_present INT DEFAULT 0,
    total_absent INT DEFAULT 0,
    PRIMARY KEY (student_id)
);

CREATE TABLE IF NOT EXISTS marks (
    student_id VARCHAR(50) REFERENCES students(id) ON DELETE CASCADE,
    tamil INT,
    english INT,
    maths INT,
    science INT,
    social INT,
    total INT,
    grade VARCHAR(5),
    result VARCHAR(10),
    PRIMARY KEY (student_id)
);
