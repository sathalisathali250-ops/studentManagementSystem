import "dotenv/config"; // Must be first
import express, { Application } from "express";
import cors from "cors";

import loginRoute from "./routes/auth";
import studentRoute from "./routes/students";
import marksRoute from "./routes/marks";
import attendanceRoute from "./routes/attendance";

const app: Application = express();

app.use(cors());
app.use(express.json());

app.use("/login", loginRoute);
app.use("/student", studentRoute);
app.use("/marks", marksRoute);
app.use("/attendance", attendanceRoute);

const PORT: number = Number(process.env.PORT) || 5000;
console.log(process.env.DB_PASSWORD);
console.log(process.env.DB_NAME);


app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
