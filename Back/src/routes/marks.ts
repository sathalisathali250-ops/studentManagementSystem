import { Router, Request, Response } from "express";
import { pool } from "../db";
import { authenticateToken } from "../middleware/auth";

const router = Router();

router.post("/", authenticateToken, async (req: Request, res: Response) => {
  const {
    student_id,
    tamil,
    english,
    maths,
    science,
    social,
  } = req.body;

  const total =
    tamil + english + maths + science + social;

  const average = total / 5;

  let grade = "D";
  if (average >= 90) grade = "A+";
  else if (average >= 75) grade = "A";
  else if (average >= 60) grade = "B";
  else if (average >= 50) grade = "C";

  const resultStatus =
    tamil >= 35 &&
      english >= 35 &&
      maths >= 35 &&
      science >= 35 &&
      social >= 35
      ? "Pass"
      : "Fail";

  const result = await pool.query(
    `INSERT INTO marks
     (student_id,tamil,english,maths,science,social,total,grade,result)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
     RETURNING *`,
    [
      student_id,
      tamil,
      english,
      maths,
      science,
      social,
      total,
      grade,
      resultStatus,
    ]
  );

  res.json(result.rows[0]);
});

// Get Marks
router.get("/", authenticateToken, async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT m.*, s.name 
      FROM marks m 
      JOIN students s ON m.student_id = s.id
    `);
    res.json(result.rows);
  } catch (err: any) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

export default router;
