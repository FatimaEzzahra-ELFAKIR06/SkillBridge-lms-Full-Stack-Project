import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function StudentProgress() {

  const [students, setStudents] = useState([]);
  const [summary, setSummary] = useState({});
  const navigate = useNavigate();
  const instructorId = localStorage.getItem("instructor_id");
  const authToken = localStorage.getItem("auth_token");

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    const response = await axios.get(
      `http://localhost:8000/api/instructor/${instructorId}/student-progress`,
      {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      }
    );

    setStudents(response.data.students);
    setSummary(response.data);
  };

  return (
    <div className="p-10 bg-[#F8F9FC] min-h-screen">

      <h2 className="text-3xl font-bold mb-8">
        📈 Student Progress
      </h2>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

        <div className="bg-[#F0F0DB] rounded-xl p-5 shadow-sm">
          <h4 className="text-sm text-gray-600">Total Students</h4>
          <p className="text-2xl font-bold text-[#130364]">
            {summary.total_students}
          </p>
        </div>

        <div className="bg-[#F0F0DB] rounded-xl p-5 shadow-sm">
          <h4 className="text-sm text-gray-600">Avg Completion</h4>
          <p className="text-2xl font-bold text-[#130364]">
            {summary.average_completion}%
          </p>
        </div>

        <div className="bg-[#F0F0DB] rounded-xl p-5 shadow-sm">
          <h4 className="text-sm text-gray-600">Active Students</h4>
          <p className="text-2xl font-bold text-green-600">
            {summary.active_students}
          </p>
        </div>

        <div className="bg-[#F0F0DB] rounded-xl p-5 shadow-sm">
          <h4 className="text-sm text-gray-600">At Risk Students</h4>
          <p className="text-2xl font-bold text-red-600">
            {summary.at_risk_students}
          </p>
        </div>

      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow-md p-6">

        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th>Student</th>
              <th>Email</th>
              <th>Courses</th>
              <th>Progress</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.student_id} className="border-b">
                <td><button onClick={() => navigate(`/instructor/student/${student.student_id}`)}
                className="text-[#130364] font-medium hover:underline">{student.full_name}</button></td>
                <td>{student.email}</td>
                <td>{student.courses_count}</td>
                <td>{student.average_progress}%</td>
                <td>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    student.status === "Good"
                    ? "bg-green-100 text-green-700"
                    : student.status === "Average"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"}`}>{student.status}</span>

                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

    </div>
  );
}

export default StudentProgress;
