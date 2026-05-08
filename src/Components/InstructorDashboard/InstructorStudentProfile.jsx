import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function InstructorStudentProfile() {

  const { studentId } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  const instructorId = localStorage.getItem("instructor_id");
  const authToken = localStorage.getItem("auth_token");

  useEffect(() => {
    fetchStudent();
  }, [studentId]);

  const fetchStudent = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/api/instructor/${instructorId}/student/${studentId}`,
        {
          headers: { Authorization: `Bearer ${authToken}` }
        }
      );

      setStudent(response.data.student);
    } catch (error) {
      alert("Failed to load student profile");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading student...</div>;
  if (!student) return <div>Student not found</div>;

  return (
    <div className="p-10">

      <button
        onClick={() => navigate(-1)}
        className="mb-6 bg-gray-200 px-4 py-2 rounded"
      >
        ← Back
      </button>

      <div className="bg-white rounded-xl shadow p-8 max-w-3xl">

        {/* Avatar */}
        <div className="flex items-center gap-6 mb-6">
          <img
            src={
              student.avatar
                ? `http://localhost:8000/avatars/${student.avatar}`
                : "https://via.placeholder.com/120"
            }
            alt={student.full_name}
            className="w-28 h-28 rounded-full object-cover"
          />

          <div>
            <h2 className="text-2xl font-bold">
              {student.full_name}
            </h2>
            <p className="text-gray-600">{student.email}</p>
          </div>
        </div>

        {/* Bio */}
        {student.bio && (
          <div className="mb-6">
            <h3 className="font-semibold mb-2">About</h3>
            <p className="text-gray-700">{student.bio}</p>
          </div>
        )}

        {/* Stats */}
        <div className="mb-6">
  <h3 className="font-semibold mb-4 text-lg">📊 Course Progress</h3>

  {student.enrollments.length === 0 ? (
    <p>No enrollments yet</p>
  ) : (
    student.enrollments.map((enrollment) => (
      <div
        key={enrollment.enrollment_id}
        className="mb-4 bg-gray-100 p-4 rounded"
      >
        <div className="flex justify-between mb-2">
          <span className="font-medium">
            {enrollment.course.course_title}
          </span>
          <span>{enrollment.progress}%</span>
        </div>

        <div className="w-full bg-gray-300 rounded-full h-3">
          <div
            className="bg-green-500 h-3 rounded-full"
            style={{ width: `${enrollment.progress}%` }}
          ></div>
        </div>
      </div>
    ))
  )}
</div>


        {/* Actions */}
        <div className="flex gap-4">

          <a
            href={`mailto:${student.email}`}
            className="bg-blue-600 text-white px-5 py-2 rounded"
          >
            📧 Message Student
          </a>

          <button
            className="bg-red-600 text-white px-5 py-2 rounded"
            onClick={() => alert("Remove student logic here")}
          >
            ❌ Remove from Course
          </button>

        </div>

      </div>
    </div>
  );
}

export default InstructorStudentProfile;
