// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import InstructorNavbar from "./InstructorNavbar";
// import InstructorSidebar from "../InstructorLayout/InstructorSidebar";

// function InstructorCourseContent() {
//   const { courseId } = useParams();
//   const navigate = useNavigate();

//   const [lessons, setLessons] = useState([]);
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const [loading, setLoading] = useState(true);

//   const authToken = localStorage.getItem("auth_token");

//   useEffect(() => {
//     fetchLessons();
//   }, [courseId]);

//   const fetchLessons = async () => {
//     try {
//       const response = await axios.get(
//         `http://localhost:8000/api/courses/${courseId}/lessons`,
//         {
//           headers: { Authorization: `Bearer ${authToken}` }
//         }
//       );
//       setLessons(response.data.lessons || []);
//     } catch (error) {
//       alert("Failed to load lessons");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) return <div className="loading">Loading...</div>;

//   return (
//     <div className="min-h-screen bg-[#F8F9FC]">

//       <InstructorSidebar
//         collapsed={sidebarCollapsed}
//         setCollapsed={setSidebarCollapsed}
//       />

//       <div className={`pt-16 ${sidebarCollapsed ? "pl-[80px]" : "pl-[240px]"}`}>

//         <InstructorNavbar
//           collapsed={sidebarCollapsed}
//           setCollapsed={setSidebarCollapsed}
//         />

//         <div className="px-10 py-8">

//           <h2 className="text-2xl font-semibold mb-6">
//             📚 Course Content
//           </h2>

//           <button
//             onClick={() =>
//               navigate(`/instructor/course/${courseId}/lessons`)
//             }
//             className="mb-6 bg-[#130364] text-white px-5 py-2 rounded-lg"
//           >
//             + Add Lesson
//           </button>

//           <div className="space-y-6">

//             {lessons.map((lesson) => (
//               <div key={lesson.lesson_id} className="bg-white p-6 rounded-xl shadow-md">

//                 <div className="flex justify-between items-center">

//                   <h3 className="font-semibold text-lg">
//                     {lesson.lesson_title}
//                   </h3>

//                   <div className="flex gap-3">
//                     <button
//                       onClick={() =>
//                         navigate(`/instructor/lesson/${lesson.lesson_id}/sections`)
//                       }
//                       className="bg-gray-200 px-4 py-2 rounded-lg"
//                     >
//                       Sections
//                     </button>

//                     <button
//                       onClick={() =>
//                         navigate(`/instructor/course/${courseId}/lessons`)
//                       }
//                       className="bg-[#130364] text-white px-4 py-2 rounded-lg"
//                     >
//                       Edit
//                     </button>
//                   </div>

//                 </div>

//               </div>
//             ))}

//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

// export default InstructorCourseContent;

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import InstructorNavbar from "./InstructorNavbar";
import InstructorSidebar from "../InstructorLayout/InstructorSidebar";

function InstructorCourseContent() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [sections, setSections] = useState([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [loading, setLoading] = useState(true);

  const authToken = localStorage.getItem("auth_token");

  useEffect(() => {
    fetchSections();
  }, [courseId]);

  const fetchSections = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/api/courses/${courseId}/sections`,
        {
          headers: { Authorization: `Bearer ${authToken}` }
        }
      );

      setSections(response.data.sections || []);
    } catch (error) {
      console.error(error);
      alert("Failed to load sections");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#F8F9FC]">

      <InstructorSidebar
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      <div className={`pt-16 ${sidebarCollapsed ? "pl-[80px]" : "pl-[240px]"}`}>

        <InstructorNavbar
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
        />

        <div className="px-10 py-8">

          <h2 className="text-2xl font-semibold mb-6">
            📚 Course Sections
          </h2>

          <button
            onClick={() =>
              navigate(`/instructor/course/${courseId}/sections`)
            }
            className="mb-6 bg-[#130364] text-white px-5 py-2 rounded-lg"
          >
            + Add Section
          </button>

          <div className="space-y-6">

            {sections.map((section) => (
              <div
                key={section.section_id}
                className="bg-white p-6 rounded-xl shadow-md"
              >
                <div className="flex justify-between items-center">

                  <h3 className="font-semibold text-lg">
                    {section.section_title}
                  </h3>

                  <button
                    onClick={() =>
                      navigate(`/instructor/section/${section.section_id}/lessons`)
                    }
                    className="bg-gray-200 px-4 py-2 rounded-lg"
                  >
                    Manage Lessons
                  </button>
                  <button
  onClick={() =>
    navigate(`/instructor/section/${section.section_id}/quiz`)
  }
  className="px-4 py-2 bg-purple-600 text-white rounded-lg"
>
  📝 Manage Quiz
</button>

                </div>
              </div>
            ))}

          </div>

        </div>
      </div>
    </div>
  );
}

export default InstructorCourseContent;

