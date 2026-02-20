import { useNavigate } from "react-router-dom";
import "./sms.css";

function SMS() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div className="sms-container">
      <div className="sms-card">
        <h1>Student Management System</h1>

        <div className="button-group">
          <button onClick={() => navigate("/student")}>
            Student
          </button>

          <button onClick={() => navigate("/attendance")}>
            Attendance
          </button>

          <button onClick={() => navigate("/marks")}>
            Marks
          </button>

          <button
            onClick={handleLogout}
            style={{ backgroundColor: '#ff4d4f', color: 'white', marginTop: '10px' }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default SMS;
