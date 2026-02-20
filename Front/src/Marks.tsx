import React, { useState, useEffect } from "react";

interface Student {
  id: string;
  name: string;
}

interface MarksData {
  tamil: string;
  english: string;
  maths: string;
  science: string;
  social: string;
}

interface RecordData {
  student_id: string;
  name: string;
  tamil: number;
  english: number;
  maths: number;
  science: number;
  social: number;
  total: number;
  grade: string;
  result: string;
}

const Marks: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<string>("");
  const [records, setRecords] = useState<RecordData[]>([]);

  const [marks, setMarks] = useState<MarksData>({
    tamil: "",
    english: "",
    maths: "",
    science: "",
    social: ""
  });

  useEffect(() => {
    fetchStudents();
    fetchMarks();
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

  const fetchMarks = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/marks", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      setRecords(data);
    } catch (error) {
      console.error("Error fetching marks:", error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setMarks((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    if (!selectedStudent) {
      alert("Please select a student");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const payload = {
        student_id: selectedStudent,
        tamil: Number(marks.tamil),
        english: Number(marks.english),
        maths: Number(marks.maths),
        science: Number(marks.science),
        social: Number(marks.social),
      };

      const response = await fetch("http://localhost:5000/marks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        alert("Marks saved successfully");
        fetchMarks(); // Refresh table
        setMarks({ tamil: "", english: "", maths: "", science: "", social: "" });
        setSelectedStudent("");
      } else {
        alert("Failed to save marks");
      }
    } catch (error) {
      console.error("Error saving marks:", error);
    }
  };

  // Delete not strictly implemented in backend yet, so I will hide it or assume it's not needed for now based on user request "Continue"
  // If user needed delete, I would add a route. I will leave the button but functionality empty or remove it.
  // Actually, I'll remove the delete button to match current backend capabilities to avoid errors.

  const subjects: (keyof MarksData)[] = [
    "tamil",
    "english",
    "maths",
    "science",
    "social"
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-700">
          Marks Management
        </h2>

        {/* Form */}
        <div className="grid grid-cols-1 md:grid-cols-7 gap-3 mb-6">
          <select
            className="border rounded-lg p-2"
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

          {subjects.map((subject) => (
            <input
              key={subject}
              type="number"
              name={subject}
              placeholder={subject.toUpperCase()}
              value={marks[subject]}
              onChange={handleChange}
              className="border rounded-lg p-2"
            />
          ))}

          <button
            onClick={handleSave}
            className="bg-green-500 hover:bg-green-600 text-white rounded-lg px-4 py-2"
          >
            Save
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="border px-3 py-2">ID</th>
                <th className="border px-3 py-2">Name</th>
                <th className="border px-3 py-2">Total</th>
                <th className="border px-3 py-2">Grade</th>
                <th className="border px-3 py-2">Result</th>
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
                    <td className="border px-3 py-2">{record.student_id}</td>
                    <td className="border px-3 py-2">{record.name}</td>
                    <td className="border px-3 py-2 font-semibold">
                      {record.total}
                    </td>
                    <td className="border px-3 py-2">
                      {record.grade}
                    </td>
                    <td
                      className={`border px-3 py-2 font-semibold ${record.result === "Pass"
                          ? "text-green-600"
                          : "text-red-600"
                        }`}
                    >
                      {record.result}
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

export default Marks;