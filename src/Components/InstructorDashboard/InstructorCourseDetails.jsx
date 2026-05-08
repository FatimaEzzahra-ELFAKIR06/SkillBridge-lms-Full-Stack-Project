// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import InstructorNavbar from "./InstructorNavbar";
// import InstructorSidebar from "../InstructorLayout/InstructorSidebar";

// function InstructorCourseDetails() {
//   const { courseId } = useParams();
//   const navigate = useNavigate();

//   const [course, setCourse] = useState(null);
//   const [lessons, setLessons] = useState([]);
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const [loading, setLoading] = useState(true);

//   const authToken = localStorage.getItem("auth_token");

//   useEffect(() => {
//     fetchCourse();
//     fetchLessons();
//   }, [courseId]);

//   const fetchCourse = async () => {
//     try {
//       const response = await axios.get(
//         `http://localhost:8000/api/courses/${courseId}`,
//         {
//           headers: { Authorization: `Bearer ${authToken}` }
//         }
//       );
//       setCourse(response.data.course);
//     } catch (error) {
//       alert("Course not found");
//       navigate("/instructor/courses");
//     }
//   };

//  const fetchSections = async () => {
//   try {
//     const response = await axios.get(
//       `http://localhost:8000/api/courses/${courseId}/sections`,
//       {
//         headers: { Authorization: `Bearer ${authToken}` }
//       }
//     );
//     setLessons(response.data.sections || []);
//   } catch (error) {
//     alert("Failed to load sections");
//   } finally {
//     setLoading(false);
//   }
// };


//   if (loading || !course) return <div className="loading">Loading...</div>;

//   return (
//     <div className="min-h-screen bg-[#F8F9FC]">

//       <InstructorSidebar
//         collapsed={sidebarCollapsed}
//         setCollapsed={setSidebarCollapsed}
//       />

//       <div
//         className={`pt-16 transition-all duration-300 ${
//           sidebarCollapsed ? "pl-[80px]" : "pl-[240px]"
//         }`}
//       >

//         <InstructorNavbar
//           collapsed={sidebarCollapsed}
//           setCollapsed={setSidebarCollapsed}
//         />

//         <div className="px-10 py-8">

//           {/* COURSE HEADER */}
//           <div className="bg-white rounded-2xl shadow-md p-8 mb-10">

//             <div className="flex gap-8">

//               <img
//                 src={
//                   course.image
//                     ? `http://localhost:8000/courses/${course.image}`
//                     : "https://via.placeholder.com/300x200"
//                 }
//                 alt={course.course_title}
//                 className="w-64 h-40 object-cover rounded-xl"
//               />

//               <div className="flex-1">

//                 <h2 className="text-2xl font-bold mb-2">
//                   {course.course_title}
//                 </h2>

//                 <p className="text-gray-600 mb-4">
//                   {course.course_description}
//                 </p>

//                 <div className="flex gap-6 text-sm text-gray-700 mb-4">
//                   <span>👥 {course.enrollments_count || 0} Students</span>
//                   <span>📚 {lessons.length} Lessons</span>
//                   <span>⏱ {course.duration_hours || 0} hrs</span>
//                 </div>

//                 <span
//                   className={`px-3 py-1 rounded-full text-xs font-semibold ${
//                     course.status === "published"
//                       ? "bg-green-100 text-green-700"
//                       : "bg-yellow-100 text-yellow-700"
//                   }`}
//                 >
//                   {course.status}
//                 </span>

//               </div>
//             </div>

//             {/* ACTION BUTTONS */}
//             <div className="mt-6 flex gap-4 flex-wrap">

//               {/* EDIT */}
//               <button
//                 onClick={() => navigate(`/instructor/course/edit/${courseId}`)}
//                 className="bg-[#130364] text-white px-5 py-2 rounded-lg"
//               >
//                 ✏ Edit Course
//               </button>

//               {/* MANAGE LESSONS */}
//               <button
//                 onClick={() =>
//                   navigate(`/instructor/course/${courseId}/content`)

//                 }
//                 className="bg-gray-200 px-5 py-2 rounded-lg"
//               >
//                 📖 Manage Lessons
//               </button>

//               {/* PUBLISH / UNPUBLISH TOGGLE */}
//               <button
//                 onClick={async () => {
//                   const newStatus =
//                     course.status === "published"
//                       ? "pending"
//                       : "published";

//                   const data = new FormData();
//                   data.append("_method", "PUT");
//                   data.append("course_title", course.course_title);
//                   data.append("course_description", course.course_description);
//                   data.append("category_id", course.category_id);
//                   data.append("duration_hours", course.duration_hours);
//                   data.append("languages", course.languages);
//                   data.append("status", newStatus);

//                   await axios.post(
//                     `http://localhost:8000/api/courses/${courseId}`,
//                     data,
//                     {
//                       headers: {
//                         Authorization: `Bearer ${authToken}`
//                       }
//                     }
//                   );

//                   setCourse({ ...course, status: newStatus });
//                 }}
//                 className={`px-5 py-2 rounded-lg ${
//                   course.status === "published"
//                     ? "bg-yellow-500 text-white"
//                     : "bg-green-600 text-white"
//                 }`}
//               >
//                 {course.status === "published"
//                   ? "Unpublish"
//                   : "Publish"}
//               </button>

//               {/* DELETE */}
//               <button
//                 onClick={async () => {
//                   if (window.confirm("Delete this course?")) {
//                     await axios.delete(
//                       `http://localhost:8000/api/courses/${courseId}`,
//                       {
//                         headers: { Authorization: `Bearer ${authToken}` }
//                       }
//                     );
//                     navigate("/instructor/courses");
//                   }
//                 }}
//                 className="bg-red-500 text-white px-5 py-2 rounded-lg"
//               >
//                 🗑 Delete
//               </button>

//             </div>

//           </div>

//           {/* LESSONS SECTION */}
//           <h3 className="text-xl font-semibold mb-6">
//             📚 Lessons ({lessons.length})
//           </h3>

//           <div className="space-y-6">

//             {lessons.map((lesson) => (
//               <div
//                 key={lesson.lesson_id}
//                 className="bg-white rounded-xl shadow-md p-6"
//               >
//                 <div className="flex justify-between items-center">

//                   <div>
//                     <h4 className="font-semibold text-lg">
//                       {lesson.lesson_title}
//                     </h4>
//                     <p className="text-sm text-gray-500">
//                       Type: {lesson.type}
//                     </p>
//                     <p className="text-sm text-gray-500">
//                       Sections: {lesson.sections?.length || 0}
//                     </p>
//                   </div>

//                   <div className="flex gap-3">
//                     <button
//                       onClick={() =>
//                         navigate(
//                           `/instructor/lesson/${lesson.lesson_id}/sections`
//                         )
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
//                       Manage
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

// export default InstructorCourseDetails;

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import InstructorNavbar from "./InstructorNavbar";
import InstructorSidebar from "../InstructorLayout/InstructorSidebar";

function InstructorCourseDetails() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [sections, setSections] = useState([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);

  const authToken = localStorage.getItem("auth_token");

  useEffect(() => {
    fetchCourse();
    fetchSections();
    fetchReviews();
  }, [courseId]);

  const fetchCourse = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/api/courses/${courseId}`,
        {
          headers: { Authorization: `Bearer ${authToken}` }
        }
      );
      setCourse(response.data.course);
    } catch (error) {
      alert("Course not found");
      navigate("/instructor/courses");
    }
  };
  const fetchReviews = async () => {
  try {
    const res = await axios.get(
      `http://localhost:8000/api/course/${courseId}/reviews`,
      {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      }
    );

    setReviews(res.data || []);
  } catch (error) {
    console.error("Failed to load reviews");
  }
};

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
      alert("Failed to load sections");
    } finally {
      setLoading(false);
    }
  };

  if (loading || !course) return <div className="loading">Loading...</div>;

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

          <div className="bg-white rounded-2xl shadow-md p-8 mb-10">

            <div className="flex gap-8">

              <img
                src={
                  course.image
                    ? `http://localhost:8000/courses/${course.image}`
                    : "https://via.placeholder.com/300x200"
                }
                alt={course.course_title}
                className="w-64 h-40 object-cover rounded-xl"
              />

              <div className="flex-1">

                <h2 className="text-2xl font-bold mb-2">
                  {course.course_title}
                </h2>

                <p className="text-gray-600 mb-4">
                  {course.course_description}
                </p>

                <div className="flex gap-6 text-sm text-gray-700 mb-4">
                  <span>📚 {sections.length} Sections</span>
                  <span>⏱ {course.duration_hours || 0} hrs</span>
                </div>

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
            </div>

            <div className="mt-6 flex gap-4 flex-wrap">

              <button
                onClick={() => navigate(`/instructor/course/edit/${courseId}`)}
                className="bg-[#130364] text-white px-5 py-2 rounded-lg"
              >
                ✏ Edit Course
              </button>

              <button
                onClick={() =>
                  navigate(`/instructor/course/${courseId}/content`)
                }
                className="bg-gray-200 px-5 py-2 rounded-lg"
              >
                📖 Manage Content
              </button>

              <button
                onClick={async () => {
                  const newStatus =
                    course.status === "published"
                      ? "pending"
                      : "published";

                  const data = new FormData();
                  data.append("_method", "PUT");
                  data.append("course_title", course.course_title);
                  data.append("course_description", course.course_description);
                  data.append("category_id", course.category_id);
                  data.append("duration_hours", course.duration_hours);
                  data.append("languages", course.languages);
                  data.append("status", newStatus);

                  await axios.post(
                    `http://localhost:8000/api/courses/${courseId}`,
                    data,
                    {
                      headers: { Authorization: `Bearer ${authToken}` }
                    }
                  );

                  setCourse({ ...course, status: newStatus });
                }}
                className={`px-5 py-2 rounded-lg ${
                  course.status === "published"
                    ? "bg-yellow-500 text-white"
                    : "bg-green-600 text-white"
                }`}
              >
                {course.status === "published"
                  ? "Unpublish"
                  : "Publish"}
              </button>

              <button onClick={() => navigate(`/instructor/course/${courseId}/create-final-quiz`)}
              className="bg-purple-600 text-white px-4 py-2 rounded">
              Create Final Quiz
              </button>

            </div>

          </div>

          <h3 className="text-xl font-semibold mb-6">
            📚 Sections ({sections.length})
          </h3>

          {sections.map((section) => (
            <div
              key={section.section_id}
              className="bg-white rounded-xl shadow-md p-6 mb-4"
            >
              <div className="flex justify-between items-center">
                <h4 className="font-semibold text-lg">
                  {section.section_title}
                </h4>

                <button
                  onClick={() =>
                    navigate(`/instructor/section/${section.section_id}/lessons`)
                  }
                  className="bg-[#130364] text-white px-4 py-2 rounded-lg"
                >
                  Manage Lessons
                </button>
                <button
                  onClick={() =>
                    navigate(`/instructor/section/${section.section_id}/discussion`)
                  }
                  className="bg-purple-600 text-white px-5 py-2 rounded-lg"
                >
                  💬 Section Discussion
                </button>

                


              </div>
            </div>
          ))}
          {/* ================= REVIEWS SECTION ================= */}
<div className="mt-10">
  <h3 className="text-xl font-semibold mb-6">
    ⭐ Student Reviews ({reviews.length})
  </h3>

  {reviews.length === 0 ? (
    <p className="text-gray-500">No reviews yet</p>
  ) : (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div
          key={review.review_id}
          className="bg-white rounded-xl shadow-sm p-5"
        >
          {/* STUDENT */}
          <p className="font-semibold text-[#130364]">
            {review.student?.full_name || "Student"}
          </p>

          {/* RATING */}
          <div className="text-yellow-500 text-sm mb-2">
            {"⭐".repeat(review.rating)}
          </div>

          {/* COMMENT */}
          <p className="text-gray-700 text-sm">
            {review.comment}
          </p>

          {/* DATE */}
          <p className="text-xs text-gray-400 mt-2">
            {new Date(review.created_at).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  )}
</div>

        </div>
      </div>
    </div>
  );
}

export default InstructorCourseDetails;
