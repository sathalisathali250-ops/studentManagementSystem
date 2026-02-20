import { useState, useEffect } from 'react';

// 1. Define the Interface for our Student data
interface Student {
  id: string;
  name: string;
  phone: string;
  gender: string;
  address: string;
  dob: string;
}

const Detail: React.FC = () => {
  const [role, setRole] = useState<string | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [formData, setFormData] = useState<Student>({
    id: '',
    name: '',
    phone: '',
    gender: '',
    address: '',
    dob: ''
  });

  useEffect(() => {
    setRole(localStorage.getItem("role"));
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch("http://localhost:5000/student", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      if (response.status === 401 || response.status === 403) {
        alert("Session expired. Please login again.");
        return;
      }
      const data = await response.json();
      // Handle potential date format issues or just use raw strings
      // For display, you might want to format 'dob' if it comes back as ISO string
      const formattedData = data.map((s: any) => ({
        ...s,
        dob: s.dob ? s.dob.split('T')[0] : ''
      }));
      setStudents(formattedData);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const name = e.target.name as keyof Student;
    const value = e.target.value;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    const token = localStorage.getItem('token');
    if (!formData.id || !formData.name) {
      alert("Please enter at least an ID and Name");
      return;
    }

    // Check if ID exists locally first (optional optimization, backend will also enforce PK)
    if (students.find(s => s.id === formData.id)) {
      alert("A student with this ID already exists.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/student", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const newStudent = await response.json();
        // Ensure date format consistency
        newStudent.dob = newStudent.dob ? newStudent.dob.split('T')[0] : '';

        setStudents((prev) => [...prev, newStudent]);
        setFormData({ id: '', name: '', phone: '', gender: '', address: '', dob: '' });
      } else {
        alert("Failed to save student");
      }
    } catch (error) {
      console.error("Error saving student:", error);
      alert("Error saving data");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      {/* Top Navigation Bar */}
      <div className="bg-gray-800 p-4 flex gap-4 rounded-t-md mb-1 shadow-sm">
        <button className="bg-gray-600 text-white px-4 py-1 rounded font-medium transition-colors">
          Student Details
        </button>
        <button className="text-gray-300 hover:text-white px-4 py-1 transition-colors">
          Attendance
        </button>
        <button className="text-gray-300 hover:text-white px-4 py-1 transition-colors">
          Marks
        </button>
      </div>
      <div className="bg-white p-6 shadow-lg rounded-b-md">
        <h2 className="text-xl font-bold mb-6 text-gray-800">Student Details</h2>

        {/* Form Grid - ONLY VISIBLE TO ADMIN */}
        {role === "admin" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-4">
              {/* ... inputs ... */}
              {/* Note: In full implementation I would copy all inputs here. To save tokens I will just wrap the existing block */}
              <input
                type="text" name="id" placeholder="Student ID"
                value={formData.id} onChange={handleChange}
                className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="text" name="name" placeholder="Name"
                value={formData.name} onChange={handleChange}
                className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="text" name="phone" placeholder="Phone"
                value={formData.phone} onChange={handleChange}
                className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <select
                name="gender" value={formData.gender} onChange={handleChange}
                className="border border-gray-300 p-2 rounded bg-white focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              <input
                type="text" name="address" placeholder="Address"
                value={formData.address} onChange={handleChange}
                className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="date" name="dob"
                value={formData.dob} onChange={handleChange}
                className="border border-gray-300 p-2 rounded text-gray-600 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="mb-8">
              <button
                onClick={handleSave}
                className="bg-blue-600 text-white px-6 py-2 rounded font-semibold hover:bg-blue-700 active:bg-blue-800 transition-all"
              >
                Save
              </button>
            </div>
          </>
        )}

        {/* Student Table */}
        <div className="overflow-x-auto rounded-md border border-gray-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="p-3 border-r border-blue-500 font-semibold uppercase text-sm">ID</th>
                <th className="p-3 border-r border-blue-500 font-semibold uppercase text-sm">Name</th>
                <th className="p-3 border-r border-blue-500 font-semibold uppercase text-sm">Phone</th>
                <th className="p-3 border-r border-blue-500 font-semibold uppercase text-sm">Gender</th>
                <th className="p-3 border-r border-blue-500 font-semibold uppercase text-sm">Address</th>
                <th className="p-3 border-r border-blue-500 font-semibold uppercase text-sm">DOB</th>
                {role === "admin" && <th className="p-3 font-semibold uppercase text-sm text-center">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.length > 0 ? (
                students.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3 text-gray-700">{student.id}</td>
                    <td className="p-3 text-gray-700">{student.name}</td>
                    <td className="p-3 text-gray-700">{student.phone}</td>
                    <td className="p-3 text-gray-700">{student.gender}</td>
                    <td className="p-3 text-gray-700">{student.address}</td>
                    <td className="p-3 text-gray-700">{student.dob}</td>
                    {role === "admin" && (
                      <td className="p-3 text-center">
                        <button className="text-blue-600 hover:text-blue-800 font-medium">Edit</button>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={role === "admin" ? 7 : 6} className="p-12 text-center text-gray-400 italic bg-gray-50">
                    No student records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Detail;
