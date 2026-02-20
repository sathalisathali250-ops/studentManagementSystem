import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import SMS from "./SMS";
import Student from "./detail";
import Attendance from "./Attendance";
import Marks from "./Marks";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/sms" element={<SMS />} />
        <Route path="/student" element={<Student />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/marks" element={<Marks />} />
      </Route>
    </Routes>

  );
}

export default App;
