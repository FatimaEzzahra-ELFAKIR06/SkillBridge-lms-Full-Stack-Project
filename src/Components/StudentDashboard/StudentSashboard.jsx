// import { useEffect, useState } from "react";
// import axios from "axios";
// import CourseCard from "./CourseCard";
// import WelcomeBanner from "./WelcomeBanner";
// import TrendingCourses from "./TrendingCourses";
// import CategorySection from "./CategorySection";
// import { DASHBOARD_SECTIONS } from "../../config/dashboardSections";
// import CoursesRow from "./CoursesRow";




// const StudentDashboard = ({ searchTerm }) => {
//   const [recentMessages, setRecentMessages] = useState([]);
//   const [courses, setCourses] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState("all");

//   // const token = localStorage.getItem("auth_token");
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     axios
//       .get("http://127.0.0.1:8000/api/student/dashboard", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           Accept: "application/json",
//         },
//       })
//       .then((res) => {
//         setCourses(res.data.courses);
//         setCategories(res.data.categories);
//       })
//       .catch((err) => console.error(err));
//   }, [token]);

//   useEffect(() => {
//   const fetchRecentMessages = async () => {
//     try {
//       const studentId = localStorage.getItem("student_id");
//       // const token = localStorage.getItem("auth_token");
//       const token = localStorage.getItem("token");

//       const res = await axios.get(
//         `http://localhost:8000/api/student/${studentId}/discussion-notifications`,
//         {
//           headers: { Authorization: `Bearer ${token}` }
//         }
//       );

//       setRecentMessages(res.data.slice(0, 3)); // only 3 latest
//     } catch (err) {
//       console.error("Failed to load recent messages");
//     }
//   };

//   fetchRecentMessages();
// }, []);

//   //  COMBINED FILTER (SEARCH + CATEGORY)
//   const filteredCourses = courses.filter((course) => {
//     const term = searchTerm.toLowerCase();

//     const matchesSearch =
//       course.course_title.toLowerCase().includes(term) ||
//       course.category.category_name.toLowerCase().includes(term);

//     const matchesCategory =
//   selectedCategory === "all" ||
//   course.category.category_id === Number(selectedCategory);

//     return matchesSearch && matchesCategory;
//   });

//   return (
//     <div>
//       {/* <h2 className="text-xl font-semibold mb-4">🎓 Available Courses</h2>

//       <select
//         onChange={(e) => setSelectedCategory(e.target.value)}
//         className="mb-6 px-4 py-2 border rounded-md"
//       >
//         <option value="all">All Categories</option>
//         {categories.map((cat) => (
//           <option key={cat.id} value={cat.id}>
//             {cat.category_name}
//           </option>
//         ))}
//       </select> */}

//       <>
//   <WelcomeBanner recentMessages={recentMessages} />
//   <TrendingCourses courses={filteredCourses} />
//   {DASHBOARD_SECTIONS.map((section) => (
//   <CategorySection
//     key={section.category}
//     section={section}
//     courses={filteredCourses}
//   />
// ))}

//   {/* Existing content */}
//   <h2 className="text-2xl font-semibold mb-6">
//     🎓 Available Courses
//   </h2>

  
// </>


//       {/* COURSES GRID */}
//       {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//         {filteredCourses.map((course) => (
//           <CoursesRow courses={courses} />
        
//         ))}
//       </div> */}
//       <CoursesRow courses={filteredCourses} />
//     </div>
//   );
// };

// export default StudentDashboard;


import { useEffect, useState } from "react";
import axios from "axios";
import WelcomeBanner from "./WelcomeBanner";
import TrendingCourses from "./TrendingCourses";
import CategorySection from "./CategorySection";
import { DASHBOARD_SECTIONS } from "../../config/dashboardSections";
import CoursesRow from "./CoursesRow";

const StudentDashboard = ({ searchTerm }) => {
  const [recentMessages, setRecentMessages] = useState([]);
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/student/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      })
      .then((res) => {
        setCourses(res.data.courses);
        setCategories(res.data.categories);
      })
      .catch((err) => console.error(err));
  }, [token]);

  useEffect(() => {
    const fetchRecentMessages = async () => {
      try {
        const studentId = localStorage.getItem("student_id");
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `http://localhost:8000/api/student/${studentId}/discussion-notifications`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        setRecentMessages(res.data.slice(0, 3));
      } catch (err) {
        console.error("Failed to load recent messages");
      }
    };

    fetchRecentMessages();
  }, []);

  const filteredCourses = courses.filter((course) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      course.course_title.toLowerCase().includes(term) ||
      course.category.category_name.toLowerCase().includes(term);
    const matchesCategory =
      selectedCategory === "all" ||
      course.category.category_id === Number(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <WelcomeBanner recentMessages={recentMessages} />
      <TrendingCourses courses={filteredCourses} />

      {DASHBOARD_SECTIONS.map((section) => (
        <CategorySection
          key={section.category}
          section={section}
          courses={filteredCourses}
        />
      ))}

      {/* AVAILABLE COURSES SECTION */}
      {/* CRITICAL: NO overflow-hidden here! */}
      <section className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-full">
          <h2 className="text-2xl font-bold text-[#130364] mb-2">
            🎓 Available Courses
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Browse all available courses and start learning today
          </p>

          {/* HORIZONTAL SCROLLING ROW */}
          <CoursesRow courses={filteredCourses} />
        </div>
      </section>
    </div>
  );
};

export default StudentDashboard;