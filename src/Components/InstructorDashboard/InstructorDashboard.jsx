// // src/Components/InstructorDashboard/InstructorDashboard.jsx
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "../../styles/instructorDashboard.css";

// function InstructorDashboard() {
//   const navigate = useNavigate();
//   const [courses, setCourses] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const instructorId = localStorage.getItem("instructor_id") || 1;

//   // FETCH COURSES ON LOAD
//   useEffect(() => {
//     fetchCourses();
//   }, []);

//   const fetchCourses = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get(
//         `http://localhost:8000/api/courses?instructor_id=${instructorId}`,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
//             Accept: "application/json"
//           }
//         }
//       );
//       setCourses(response.data.courses || []);
//     } catch (error) {
//       console.error("Error fetching courses:", error);
//       alert("Failed to load courses. Please login again.");
//       navigate("/login");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // DELETE COURSE
//   const handleDelete = async (courseId) => {
//     if (window.confirm("Are you sure you want to delete this course?")) {
//       try {
//         await axios.delete(
//           `http://localhost:8000/api/courses/${courseId}`,
//           {
//             headers: {
//               Authorization: `Bearer ${localStorage.getItem("auth_token")}`
//             }
//           }
//         );
//         alert("Course deleted successfully!");
//         fetchCourses();
//       } catch (error) {
//         alert("Failed to delete course");
//       }
//     }
//   };

//   if (loading) return <div className="loading">Loading courses...</div>;

//   return (
//     <div className="instructor-dashboard">
//       {/* HEADER */}
//       <div className="header">
//         <h1>👨‍🏫 Instructor Dashboard</h1>
//         <div className="header-actions">
//           <button
//             onClick={() => navigate("/instructor/course/add")}
//             className="btn btn-primary"
//           >
//             + New Course
//           </button>
//           <button
//             onClick={() => {
//               localStorage.removeItem("auth_token");
//               localStorage.removeItem("instructor_id");
//               navigate("/login");
//             }}
//             className="btn btn-logout"
//           >
//             Logout
//           </button>
//         </div>
//       </div>

//       {/* COURSES LIST */}
//       <div className="courses-container">
//         <h2 className="section-title">📚 My Courses ({courses.length})</h2>

//         {courses.length > 0 ? (
//           <div className="courses-grid">
//             {courses.map((course) => (
//               <div key={course.course_id} className="course-card">
//                 <div className="course-header">
//                   <h3 className="course-title">{course.course_title}</h3>
//                   <span className={`status-badge status-${course.status}`}>
//                     {course.status?.toUpperCase()}
//                   </span>
//                 </div>

//                 <div className="course-meta">
//                   <span>📁 {course.category?.category_name || "N/A"}</span>
//                   <span>⏱️ {course.duration_hours || "-"} hrs</span>
//                   {course.languages && <span>🌐 {course.languages}</span>}
//                 </div>

//                 <p className="course-description">
//                   {course.course_description?.substring(0, 100)}...
//                 </p>

//                 <div className="course-actions">
//                   <button
//                     onClick={() => navigate(`/instructor/course/edit/${course.course_id}`)}
//                     className="btn btn-edit"
//                   >
//                     ✏️ Edit
//                   </button>
//                   <button
//                     onClick={() => handleDelete(course.course_id)}
//                     className="btn btn-delete"
//                   >
//                     🗑️ Delete
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="empty-state">
//             <h3>No courses yet</h3>
//             <p>Start by creating your first course!</p>
//             <button
//               onClick={() => navigate("/instructor/course/add")}
//               className="btn btn-primary"
//               style={{ marginTop: "20px" }}
//             >
//               + Create First Course
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default InstructorDashboard;
// src/Components/InstructorDashboard/InstructorDashboard.jsx





// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "../../styles/instructorDashboard.css";
// import { getInitials } from "../../utils/user";
// import InstructorNavbar from "./InstructorNavbar";
// import InstructorSidebar from "../InstructorLayout/InstructorSidebar";
// import { useTranslation } from "react-i18next";





// const today = new Date().toLocaleDateString(undefined, {
//   weekday: "long",
//   year: "numeric",
//   month: "long",
//   day: "numeric",
// });


// function InstructorDashboard() {
//   const navigate = useNavigate();
//   const [courses, setCourses] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const user = JSON.parse(localStorage.getItem("user"));
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const { t } = useTranslation();


//   const [overview, setOverview] = useState({
//   total_courses: 0,
//   total_lessons: 0,
//   total_sections: 0,
//   total_students: 0,
//   total_enrollments: 0
// });

// const fullName = user?.full_name || "Instructor";

// const [searchTerm, setSearchTerm] = useState("");
// const [theme, setTheme] = useState(
//   localStorage.getItem("theme") || "light"
// );


//   const instructorId = localStorage.getItem("instructor_id") || 1;

//   const fetchOverview = async () => {
//   try {
//     const response = await axios.get(
//       `http://localhost:8000/api/instructor/${instructorId}/overview`,
//       {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("auth_token")}`
//         }
//       }
//     );

//     setOverview(response.data);
//   } catch (error) {
//     console.error("Error fetching overview:", error);
//   }
// };
// useEffect(() => {
//   fetchOverview();
// }, []);


//   // FETCH COURSES ON LOAD
//   useEffect(() => {
//     fetchCourses();
//   }, []);

//   const fetchCourses = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get(
//         `http://localhost:8000/api/courses?instructor_id=${instructorId}`,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
//             Accept: "application/json"
//           }
//         }
//       );
//       setCourses(response.data.courses || []);
//     } catch (error) {
//       console.error("Error fetching courses:", error);
//       alert("Failed to load courses. Please login again.");
//       navigate("/login");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // DELETE COURSE
//   const handleDelete = async (courseId) => {
//     if (window.confirm("Are you sure you want to delete this course?")) {
//       try {
//         await axios.delete(
//           `http://localhost:8000/api/courses/${courseId}`,
//           {
//             headers: {
//               Authorization: `Bearer ${localStorage.getItem("auth_token")}`
//             }
//           }
//         );
//         alert("Course deleted successfully!");
//         fetchCourses();
//       } catch (error) {
//         alert("Failed to delete course");
//       }
//     }
//   };

//   if (loading) return <div className="loading">Loading courses...</div>;

//   // FILTERED COURSES (SEARCH LOGIC ONLY)
// const filteredCourses = courses.filter((course) =>
//   course.course_title?.toLowerCase().includes(searchTerm.toLowerCase())
// );
//  return (
//   <div className="min-h-screen bg-[#F8F9FC] dark:bg-gray-900 transition-colors duration-300">

//     {/* SIDEBAR */}
//     <InstructorSidebar
//       collapsed={sidebarCollapsed}
//       setCollapsed={setSidebarCollapsed}
//     />

//     {/* MAIN CONTENT WRAPPER */}
//     <div
//   className={`pt-16 transition-all duration-300 ${
//     sidebarCollapsed ? "pl-[80px]" : "pl-[240px]"
//   }`}
// >

//       {/* NAVBAR */}
//       <InstructorNavbar
//         searchTerm={searchTerm}
//         setSearchTerm={setSearchTerm}
//         theme={theme}
//         setTheme={setTheme}
//         collapsed={sidebarCollapsed}
//         setCollapsed={setSidebarCollapsed}
//       />
//         {/* <InstructorSidebar collapsed={sidebarCollapsed} /> */}

//       {/* PAGE CONTENT */}
//       <div className="px-10 py-8 max-w-7xl mx-auto">


//         {/* ================= HEADER CARD ================= */}
//         <div className="bg-white rounded-2xl p-6 shadow-sm mb-10 max-w-full">

//           <div className="flex items-center justify-between">

//             {/* LEFT */}
//             <div className="flex items-center gap-4">
//               <div className="w-14 h-14 bg-[#130364] text-white rounded-full flex items-center justify-center text-lg font-semibold">
//                 {getInitials(fullName)}
//               </div>

//               <div>
//                 <h2 className="text-lg font-semibold">
//                  {t("instructor.dashboard.welcome")}, {fullName}
//                 </h2>
//                 <p className="text-sm text-gray-500">
//                   {today}
//                 </p>
//               </div>
//             </div>

//             {/* RIGHT */}
//             <div className="flex items-center gap-4">
//               <button
//                 onClick={() => navigate("/instructor/course/add")}
//                 className="bg-[#130364] text-white px-5 py-2 rounded-lg hover:opacity-90 transition"
//               >
//                 + New Course
//               </button>

//               <button
//                 onClick={() => {
//                   localStorage.removeItem("auth_token");
//                   localStorage.removeItem("instructor_id");
//                   navigate("/login");
//                 }}
//                 className="text-sm text-gray-600 hover:text-red-600"
//               >
//                 Logout
//               </button>
//             </div>
//           </div>

//           <div className="mt-6">
//             <h1 className="text-xl font-semibold">
//               👨‍🏫 {t("instructor.dashboard.title")}
//             </h1>
//           </div>

//         </div>


//         {/* ================= STATS SECTION ================= */}
//         <div className="bg-gradient-to-r from-[#5B5FEF] to-[#7B7FF5] p-8 rounded-2xl mb-10">

//           <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">

//   <div className="bg-[#F0F0DB] rounded-xl p-5 shadow-sm">
//     <h4 className="text-sm text-gray-600">Total Courses</h4>
//     <p className="text-2xl font-bold text-[#130364]">
//       {courses.length}
//     </p>
//   </div>

//   <div className="bg-[#F0F0DB] rounded-xl p-5 shadow-sm">
//     <h4 className="text-sm text-gray-600">Total Students</h4>
//     <p className="text-2xl font-bold text-[#130364]">
//       {overview.total_students}
//     </p>
//   </div>

//   <div className="bg-[#F0F0DB] rounded-xl p-5 shadow-sm">
//     <h4 className="text-sm text-gray-600">Total Enrollments</h4>
//     <p className="text-2xl font-bold text-[#130364]">
//       {overview.total_enrollments}
//     </p>
//   </div>

//   <div className="bg-[#F0F0DB] rounded-xl p-5 shadow-sm">
//     <h4 className="text-sm text-gray-600">Total Lessons</h4>
//     <p className="text-2xl font-bold text-[#130364]">
//       {overview.total_lessons}
//     </p>
//   </div>

//   <div className="bg-[#F0F0DB] rounded-xl p-5 shadow-sm">
//     <h4 className="text-sm text-gray-600">Total Sections</h4>
//     <p className="text-2xl font-bold text-[#130364]">
//       {overview.total_sections}
//     </p>
//   </div>

// </div>


//         </div>


//         {/* ================= RECENT ACTIVITY ================= */}
//         <div className="bg-white rounded-xl p-6 shadow-sm mb-10">
//           <h3 className="text-lg font-semibold mb-4">
//             Recent Activity
//           </h3>

//           <p className="text-sm text-gray-500">
//             Activity feed will appear here (enrollments, submissions, messages).
//           </p>
//         </div>


//         {/* ================= COURSES LIST ================= */}
//         <div className="courses-container">
//           <h2 className="section-title">
//             📚 My Courses ({filteredCourses.length})
//           </h2>

//           {filteredCourses.length > 0 ? (
//             <div className="courses-grid">
//               {filteredCourses.map((course) => (
//                 <div key={course.course_id} className="course-card">

//                   <div className="course-image-wrapper">
//                     {course.image ? (
//                       <img
//                         src={`http://localhost:8000/courses/${course.image}`}
//                         alt={course.course_title}
//                         className="course-image"
//                         onError={(e) => {
//                           e.target.src =
//                             "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%23ddd' width='100' height='100'/%3E%3Ctext x='50' y='50' text-anchor='middle' dy='.3em' fill='%23999' font-size='12'%3ENo Image%3C/text%3E%3C/svg%3E";
//                         }}
//                       />
//                     ) : (
//                       <div className="course-image-placeholder">
//                         <span>📚</span>
//                       </div>
//                     )}
//                   </div>

//                   <div className="course-header">
//                     <h3 className="course-title">
//                       {course.course_title}
//                     </h3>
//                     <span className={`status-badge status-${course.status}`}>
//                       {course.status?.toUpperCase()}
//                     </span>
//                   </div>

//                   <div className="course-meta">
//                     <span>📁 {course.category?.category_name || "N/A"}</span>
//                     <span>⏱️ {course.duration_hours || "-"} hrs</span>
//                     {course.languages && <span>🌐 {course.languages}</span>}
//                   </div>

//                   <p className="course-description">
//                     {course.course_description?.substring(0, 100)}...
//                   </p>

//                   <div className="course-actions">
//                     <button
//                       onClick={() =>
//                         navigate(`/instructor/course/${course.course_id}/lessons`)
//                       }
//                       className="btn btn-lessons"
//                     >
//                       📖 Manage Lessons
//                     </button>

//                     <button
//                       onClick={() =>
//                         navigate(`/instructor/course/edit/${course.course_id}`)
//                       }
//                       className="btn btn-edit"
//                     >
//                       ✏️ Edit
//                     </button>

//                     <button
//                       onClick={() => handleDelete(course.course_id)}
//                       className="btn btn-delete"
//                     >
//                       🗑️ Delete
//                     </button>
//                   </div>

//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="empty-state">
//               <h3>No courses yet</h3>
//               <p>Start by creating your first course!</p>
//               <button
//                 onClick={() => navigate("/instructor/course/add")}
//                 className="btn btn-primary"
//                 style={{ marginTop: "20px" }}
//               >
//                 + Create First Course
//               </button>
//             </div>
//           )}
//         </div>

//       </div>
//     </div>
//   </div>
// );
// }

// export default InstructorDashboard;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  BookOpen, Users, GraduationCap, BookMarked,
  Layers, Plus, LogOut, Eye, Settings, BarChart2
} from "lucide-react";
import { getInitials } from "../../utils/user";
import InstructorNavbar from "./InstructorNavbar";
import InstructorSidebar from "../InstructorLayout/InstructorSidebar";
import { useTranslation } from "react-i18next";

const today = new Date().toLocaleDateString(undefined, {
  weekday: "long", year: "numeric", month: "long", day: "numeric",
});

function InstructorDashboard() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user"));
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { t } = useTranslation();
  const [overview, setOverview] = useState({
    total_courses: 0, total_lessons: 0,
    total_sections: 0, total_students: 0, total_enrollments: 0
  });
  const fullName = user?.full_name || "Instructor";
  const [searchTerm, setSearchTerm] = useState("");
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const instructorId = localStorage.getItem("instructor_id") || 1;

  useEffect(() => { fetchOverview(); fetchCourses(); }, []);

  const fetchOverview = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8000/api/instructor/${instructorId}/overview`,
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setOverview(res.data);
    } catch (e) { console.error(e); }
  };

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:8000/api/courses?instructor_id=${instructorId}`,
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}`, Accept: "application/json" } }
      );
      setCourses(res.data.courses || []);
    } catch (e) {
      alert("Failed to load courses. Please login again.");
      navigate("/login");
    } finally { setLoading(false); }
  };

  const handleDelete = async (courseId) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;
    try {
      await axios.delete(`http://localhost:8000/api/courses/${courseId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      fetchCourses();
    } catch { alert("Failed to delete course"); }
  };

  const filteredCourses = courses.filter(c =>
    c.course_title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = [
    { label: "Total Courses", value: courses.length, icon: <BookOpen className="w-5 h-5" />, color: "#130364" },
    { label: "Total Students", value: overview.total_students, icon: <Users className="w-5 h-5" />, color: "#1e40af" },
    { label: "Enrollments", value: overview.total_enrollments, icon: <GraduationCap className="w-5 h-5" />, color: "#1d4ed8" },
    { label: "Total Lessons", value: overview.total_lessons, icon: <BookMarked className="w-5 h-5" />, color: "#2563eb" },
    { label: "Total Sections", value: overview.total_sections, icon: <Layers className="w-5 h-5" />, color: "#3b82f6" },
  ];

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FC]">
      <div className="text-[#130364] font-medium">Loading...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FC]">
      <InstructorSidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />

      <div className={`pt-16 transition-all duration-300 ${sidebarCollapsed ? "pl-[80px]" : "pl-[240px]"}`}>
        <InstructorNavbar
          searchTerm={searchTerm} setSearchTerm={setSearchTerm}
          theme={theme} setTheme={setTheme}
          collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed}
        />

        <div className="px-10 py-8 max-w-7xl mx-auto">

          {/* HEADER CARD */}
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#130364] text-white rounded-full flex items-center justify-center text-lg font-semibold">
                {getInitials(fullName)}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Welcome back, <span className="text-[#130364]">{fullName}</span>
                </h2>
                <p className="text-sm text-gray-400">{today}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate("/instructor/course/add")}
                className="flex items-center gap-2 bg-[#130364] text-white px-5 py-2 rounded-lg hover:opacity-90 transition"
              >
                <Plus className="w-4 h-4" /> New Course
              </button>
              <button
                onClick={() => { localStorage.removeItem("token"); navigate("/login"); }}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-500 transition"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </div>

          {/* STATS — dark blue gradient matching admin */}
          <div className="bg-gradient-to-r from-[#130364] to-[#1e0896] p-8 rounded-2xl mb-8">
            <p className="text-white/60 text-xs uppercase tracking-widest mb-4 font-medium">
              Platform Overview
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {stats.map((s, i) => (
                // <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/10">
                //   <div className="w-9 h-9 bg-white/20 rounded-lg flex items-center justify-center text-white mb-3">
                //     {s.icon}
                //   </div>
                //   <p className="text-white/60 text-xs uppercase tracking-wide">{s.label}</p>
                //   <p className="text-3xl font-bold text-white mt-1">{s.value}</p>
                // </div>
                <div key={i} className="rounded-xl p-5 border border-white/10" style={{ backgroundColor: "#C7D9DD" }}>
  <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: "#130364" }}>
    <span className="text-white">{s.icon}</span>
  </div>
  <p className="text-xs uppercase tracking-wide font-medium" style={{ color: "#130364" }}>{s.label}</p>
  <p className="text-3xl font-bold mt-1" style={{ color: "#130364" }}>{s.value}</p>
</div>
              ))}
            </div>
          </div>

          {/* COURSES */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#130364]" />
                My Courses ({filteredCourses.length})
              </h3>
              <button
                onClick={() => navigate("/instructor/course/add")}
                className="flex items-center gap-2 text-sm text-[#130364] border border-[#130364] px-4 py-2 rounded-lg hover:bg-[#130364] hover:text-white transition"
              >
                <Plus className="w-4 h-4" /> Add Course
              </button>
            </div>

            {filteredCourses.length === 0 ? (
              <div className="text-center py-16 text-gray-400">
                <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="font-medium">No courses yet</p>
                <p className="text-sm mt-1">Start by creating your first course</p>
                <button
                  onClick={() => navigate("/instructor/course/add")}
                  className="mt-4 bg-[#130364] text-white px-5 py-2 rounded-lg text-sm"
                >
                  Create First Course
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                  <div key={course.course_id}
                    className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow duration-200 bg-white"
                  >
                    {/* Image */}
                    <div className="relative h-44 overflow-hidden bg-gray-100">
                      <img
                        src={course.image
                          ? `http://localhost:8000/courses/${course.image}`
                          : "https://via.placeholder.com/400x200?text=No+Image"}
                        alt={course.course_title}
                        className="w-full h-full object-cover"
                      />
                      {/* Status badge */}
                      <span className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-semibold ${
                        course.status === "published"
                          ? "bg-green-100 text-green-700"
                          : "bg-amber-100 text-amber-700"
                      }`}>
                        {course.status?.toUpperCase()}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <h4 className="font-semibold text-gray-800 mb-1 line-clamp-1">
                        {course.course_title}
                      </h4>
                      <p className="text-xs text-gray-400 line-clamp-2 mb-3">
                        {course.course_description?.substring(0, 80)}...
                      </p>

                      {/* Meta */}
                      <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
                        <span className="flex items-center gap-1">
                          <BookMarked className="w-3.5 h-3.5" />
                          {course.category?.category_name || "N/A"}
                        </span>
                        <span className="flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5" />
                          {course.duration_hours || 0} hrs
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          {course.enrollments_count || 0}
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => navigate(`/instructor/course/${course.course_id}/sections`)}
                          className="flex-1 flex items-center justify-center gap-1 text-xs bg-[#130364] text-white py-2 rounded-lg hover:opacity-90 transition"
                        >
                          <Eye className="w-3.5 h-3.5" /> Manage
                        </button>
                        <button
                          onClick={() => navigate(`/instructor/course/edit/${course.course_id}`)}
                          className="flex items-center justify-center gap-1 text-xs border border-gray-200 text-gray-600 px-3 py-2 rounded-lg hover:bg-gray-50 transition"
                        >
                          <Settings className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => navigate(`/instructor/analytics/course-performance`)}
                          className="flex items-center justify-center gap-1 text-xs border border-gray-200 text-gray-600 px-3 py-2 rounded-lg hover:bg-gray-50 transition"
                        >
                          <BarChart2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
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

export default InstructorDashboard;