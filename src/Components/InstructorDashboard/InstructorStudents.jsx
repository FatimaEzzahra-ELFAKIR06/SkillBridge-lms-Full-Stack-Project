import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function InstructorStudents() {

  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const instructorId = localStorage.getItem("instructor_id");
  const authToken = localStorage.getItem("auth_token");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/api/instructor/${instructorId}/students`,
        {
          headers: { Authorization: `Bearer ${authToken}` }
        }
      );

      setStudents(response.data.students || []);
    } catch (error) {
      alert("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading students...</div>;

  return (
    <div className="p-10">

      <h2 className="text-2xl font-bold mb-6">All Students</h2>

      <div className="space-y-4">

        {students.map((student) => (
          <div
            key={student.student_id}
            className="bg-white p-5 rounded shadow flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold text-lg">
                {student.full_name}
              </h3>
              <p className="text-gray-600">{student.email}</p>
              <p className="text-sm text-gray-500">
                Courses enrolled: {student.courses_count}
              </p>
            </div>

            <button
              onClick={() => navigate(`/instructor/student/${student.student_id}`)}
              className="bg-[#130364] text-white px-4 py-2 rounded"
            >
              View Profile
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default InstructorStudents;
