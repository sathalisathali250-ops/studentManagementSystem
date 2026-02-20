import { Router, Request, Response } from "express";
import { pool } from "../db";
import { authenticateToken } from "../middleware/auth";

const router = Router();

// Add Student
router.post("/", authenticateToken, async (req: Request, res: Response) => {
  const { id, name, phone, gender, address, dob } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO students (id, name, phone, gender, address, dob) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
      [id, name, phone, gender, address, dob]
    );
    res.json(result.rows[0]);
  } catch (err: any) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// Get Students
router.get("/", authenticateToken, async (_req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM students ORDER BY id ASC");
    res.json(result.rows);
  } catch (err: any) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

export default router;
