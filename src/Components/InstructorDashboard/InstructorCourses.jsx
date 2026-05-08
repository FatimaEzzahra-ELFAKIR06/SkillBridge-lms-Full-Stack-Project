import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import InstructorNavbar from "./InstructorNavbar";
import InstructorSidebar from "../InstructorLayout/InstructorSidebar";
import CourseDiscussionPanel from "../CourseDiscussionPanel"; 

function InstructorCourses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const instructorId = localStorage.getItem("instructor_id");

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/api/courses?instructor_id=${instructorId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("auth_token")}`
          }
        }
      );
      setCourses(response.data.courses || []);
    } catch (error) {
      alert("Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading courses...</div>;

  return (
    <div className="min-h-screen bg-[#F8F9FC]">

      <InstructorSidebar
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      <div
        className={`pt-16 transition-all duration-300 ${
          sidebarCollapsed ? "pl-[80px]" : "pl-[240px]"
        }`}
      >

        <InstructorNavbar
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
        />

        <div className="px-10 py-8">

          <h2 className="text-2xl font-semibold mb-8">
            📚 My Courses ({courses.length})
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {courses.map((course) => (
              <div
                key={course.course_id}
                className="bg-white rounded-2xl shadow-md overflow-hidden"
              >

                {/* IMAGE */}
                <div className="h-48 overflow-hidden">
                  <img
                    src={
                      course.image
                        ? `http://localhost:8000/courses/${course.image}`
                        : "https://via.placeholder.com/400x200"
                    }
                    alt={course.course_title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-6">

                  <h3 className="text-lg font-bold mb-2">
                    {course.course_title}
                  </h3>

                  <p className="text-sm text-gray-600 mb-4">
                    {course.course_description?.substring(0, 80)}...
                  </p>

                  {/* STATS */}
                  <div className="flex justify-between text-sm text-gray-700 mb-4">
                    <span>👥 {course.enrollments_count || 0}</span>
                    <span>📚 {course.lessons_count || 0}</span>
                    <span>⏱ {course.duration_hours || 0} hrs</span>
                  </div>

                  {/* STATUS */}
                  <div className="mb-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        course.status === "published"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {course.status}
                    </span>
                  </div>

                  {/* BUTTON */}
                  <div className="flex gap-3 mt-4">
                                    
                     <button
                       onClick={() =>
                         navigate(`/instructor/course/${course.course_id}/details`)
                       }
                       className="flex-1 bg-[#130364] text-white py-2 rounded-lg"
                     >
                       View Details
                     </button>
                   
                     <button
                       onClick={() =>
                         navigate(`/instructor/course/${course.course_id}/content`)
                       }
                       className="flex-1 bg-gray-200 py-2 rounded-lg"
                     >
                       Manage Content
                     </button>

                     <button
                        onClick={() =>
                          navigate(`/instructor/course/${course.course_id}/discussion`)
                        }
                        className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
                      >
                         Discussion
                      </button>

                   
</div>


                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </div>
  );
  

// Replace your existing discussion UI with:
<CourseDiscussionPanel courseId={course_id} />
}

export default InstructorCourses;
