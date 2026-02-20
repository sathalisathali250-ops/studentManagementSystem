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
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("../db");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.post("/", auth_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { student_id, status } = req.body;
    const check = yield db_1.pool.query("SELECT * FROM attendance WHERE student_id=$1", [student_id]);
    if (check.rows.length > 0) {
        const record = check.rows[0];
        const updated = yield db_1.pool.query(`UPDATE attendance
       SET total_present=$1,
           total_absent=$2
       WHERE student_id=$3
       RETURNING *`, [
            status === "Present"
                ? record.total_present + 1
                : record.total_present,
            status === "Absent"
                ? record.total_absent + 1
                : record.total_absent,
            student_id,
        ]);
        return res.json(updated.rows[0]);
    }
    const result = yield db_1.pool.query(`INSERT INTO attendance
     (student_id,total_present,total_absent)
     VALUES ($1,$2,$3)
     RETURNING *`, [
        student_id,
        status === "Present" ? 1 : 0,
        status === "Absent" ? 1 : 0,
    ]);
    res.json(result.rows[0]);
}));
// Get Attendance
router.get("/", auth_1.authenticateToken, (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield db_1.pool.query(`
      SELECT a.*, s.name 
      FROM attendance a 
      JOIN students s ON a.student_id = s.id
    `);
        res.json(result.rows);
    }
    catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
}));
exports.default = router;
