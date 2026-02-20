import React, { useState, useEffect } from "react";

interface Student {
  id: string;
  name: string;
}

interface AttendanceRecord {
  student_id: string;
  name: string;
  total_present: number;
  total_absent: number;
}

const Attendance: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<string>("");
  const [status, setStatus] = useState<string>("Present");
  const [records, setRecords] = useState<AttendanceRecord[]>([]);

  useEffect(() => {
    fetchStudents();
    fetchAttendance();
  }, []);

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/student", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  const fetchAttendance = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/attendance", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      setRecords(data);
    } catch (error) {
      console.error("Error fetching attendance:", error);
    }
  };

  const handleSave = async () => {
    if (!selectedStudent) {
      alert("Please select a student");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/attendance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          student_id: selectedStudent,
          status: status
        })
      });

      if (response.ok) {
        // Refresh data
        fetchAttendance();
        setSelectedStudent("");
        setStatus("Present");
      } else {
        alert("Failed to update attendance");
      }
    } catch (error) {
      console.error("Error saving attendance:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-700">
          Attendance
        </h2>

        {/* Form Section */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <select
            className="border rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
          >
            <option value="">Select Student</option>
            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.name} ({student.id})
              </option>
            ))}
          </select>

          <select
            className="border rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>

          <button
            onClick={handleSave}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
          >
            Save
          </button>
        </div>

        {/* Table Section */}
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200">
            <thead className="bg-blue-500 text-white">
              <tr>
                <th className="py-2 px-4 border">ID</th>
                <th className="py-2 px-4 border">Name</th>
                <th className="py-2 px-4 border">Total Present</th>
                <th className="py-2 px-4 border">Total Absent</th>
              </tr>
            </thead>
            <tbody>
              {records.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-4 text-gray-500"
                  >
                    No Records
                  </td>
                </tr>
              ) : (
                records.map((record) => (
                  <tr
                    key={record.student_id}
                    className="text-center hover:bg-gray-100"
                  >
                    <td className="py-2 px-4 border">{record.student_id}</td>
                    <td className="py-2 px-4 border">{record.name}</td>
                    <td className="py-2 px-4 border">
                      {record.total_present}
                    </td>
                    <td className="py-2 px-4 border">
                      {record.total_absent}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
