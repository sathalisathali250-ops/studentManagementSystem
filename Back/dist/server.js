"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config"); // Must be first
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const auth_1 = __importDefault(require("./routes/auth"));
const students_1 = __importDefault(require("./routes/students"));
const marks_1 = __importDefault(require("./routes/marks"));
const attendance_1 = __importDefault(require("./routes/attendance"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use("/login", auth_1.default);
app.use("/student", students_1.default);
app.use("/marks", marks_1.default);
app.use("/attendance", attendance_1.default);
const PORT = Number(process.env.PORT) || 5000;
console.log(process.env.DB_PASSWORD);
console.log(process.env.DB_NAME);
app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});
