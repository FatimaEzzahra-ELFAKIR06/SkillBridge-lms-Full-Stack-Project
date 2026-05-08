import { useEffect, useState } from "react";
import axios from "axios";
import CourseCard from "../Components/StudentDashboard/CourseCard";

const MyLearning = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const studentId = localStorage.getItem("student_id");
  const token = localStorage.getItem("auth_token");

  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/student/${studentId}/my-courses`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        setCourses(res.data.courses || []);
      } catch (error) {
        console.error("Failed to load enrolled courses");
      } finally {
        setLoading(false);
      }
    };

    fetchEnrolledCourses();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold mb-6">
        My Learning
      </h1>

      {loading ? (
        <p>Loading...</p>
      ) : courses.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">
          You haven’t enrolled in any courses yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <CourseCard key={course.course_id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyLearning;