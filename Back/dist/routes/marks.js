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
    const { student_id, tamil, english, maths, science, social, } = req.body;
    const total = tamil + english + maths + science + social;
    const average = total / 5;
    let grade = "D";
    if (average >= 90)
        grade = "A+";
    else if (average >= 75)
        grade = "A";
    else if (average >= 60)
        grade = "B";
    else if (average >= 50)
        grade = "C";
    const resultStatus = tamil >= 35 &&
        english >= 35 &&
        maths >= 35 &&
        science >= 35 &&
        social >= 35
        ? "Pass"
        : "Fail";
    const result = yield db_1.pool.query(`INSERT INTO marks
     (student_id,tamil,english,maths,science,social,total,grade,result)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
     RETURNING *`, [
        student_id,
        tamil,
        english,
        maths,
        science,
        social,
        total,
        grade,
        resultStatus,
    ]);
    res.json(result.rows[0]);
}));
// Get Marks
router.get("/", auth_1.authenticateToken, (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield db_1.pool.query(`
      SELECT m.*, s.name 
      FROM marks m 
      JOIN students s ON m.student_id = s.id
    `);
        res.json(result.rows);
    }
    catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
}));
exports.default = router;
