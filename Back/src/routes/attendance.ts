import { Router, Request, Response } from "express";
import { pool } from "../db";
import { authenticateToken } from "../middleware/auth";

const router = Router();

router.post("/", authenticateToken, async (req: Request, res: Response) => {
  const { student_id, status } = req.body;

  const check = await pool.query(
    "SELECT * FROM attendance WHERE student_id=$1",
    [student_id]
  );

  if (check.rows.length > 0) {
    const record = check.rows[0];

    const updated = await pool.query(
      `UPDATE attendance
       SET total_present=$1,
           total_absent=$2
       WHERE student_id=$3
       RETURNING *`,
      [
        status === "Present"
          ? record.total_present + 1
          : record.total_present,
        status === "Absent"
          ? record.total_absent + 1
          : record.total_absent,
        student_id,
      ]
    );

    return res.json(updated.rows[0]);
  }

  const result = await pool.query(
    `INSERT INTO attendance
     (student_id,total_present,total_absent)
     VALUES ($1,$2,$3)
     RETURNING *`,
    [
      student_id,
      status === "Present" ? 1 : 0,
      status === "Absent" ? 1 : 0,
    ]
  );

  res.json(result.rows[0]);
});

// Get Attendance
router.get("/", authenticateToken, async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT a.*, s.name 
      FROM attendance a 
      JOIN students s ON a.student_id = s.id
    `);
    res.json(result.rows);
  } catch (err: any) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

export default router;
