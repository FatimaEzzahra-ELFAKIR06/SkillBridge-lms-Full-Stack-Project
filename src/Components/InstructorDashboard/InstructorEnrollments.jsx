// import { useEffect, useState } from "react";
// import axios from "axios";
// import InstructorSidebar from "../InstructorLayout/InstructorSidebar";
// import InstructorNavbar from "./InstructorNavbar";

// function InstructorEnrollments() {
//   const [enrollments, setEnrollments] = useState([]);
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

//   const instructorId = localStorage.getItem("instructor_id");

//   useEffect(() => {
//     fetchEnrollments();
//   }, []);

//   const fetchEnrollments = async () => {
//     const response = await axios.get(
//       `http://localhost:8000/api/instructor/${instructorId}/enrollments`,
//       {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("auth_token")}`
//         }
//       }
//     );
//     setEnrollments(response.data.enrollments || []);
//   };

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
//             📚 Course Enrollments
//           </h2>

//           <div className="bg-white rounded-xl shadow-md p-6">

//             <table className="w-full text-left">
//               <thead>
//                 <tr className="border-b">
//                   <th className="py-2">Student</th>
//                   <th className="py-2">Course</th>
//                   <th className="py-2">Date Enrolled</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {enrollments.map((enrollment) => (
//                   <tr key={enrollment.enrollment_id} className="border-b">
//                     <td className="py-2">
//                       {enrollment.student?.full_name}
//                     </td>
//                     <td className="py-2">
//                       {enrollment.course?.course_title}
//                     </td>
//                     <td className="py-2">
//                       {new Date(enrollment.date_enrolled).toLocaleDateString()}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>

//             </table>

//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

// export default InstructorEnrollments;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import InstructorSidebar from "../InstructorLayout/InstructorSidebar";
import InstructorNavbar from "./InstructorNavbar";

function InstructorEnrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const instructorId = localStorage.getItem("instructor_id");
  const navigate = useNavigate();

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/api/instructor/${instructorId}/enrollments`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("auth_token")}`
          }
        }
      );

      setEnrollments(response.data.enrollments || []);
    } catch (error) {
      console.error(error);
      alert("Failed to load enrollments");
    }
  };

  // Fake progress calculator (temporary)
  const calculateProgress = () => {
    return Math.floor(Math.random() * 100); // until we connect real progress
  };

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
            📚 Course Enrollments
          </h2>

          <div className="bg-white rounded-xl shadow-md p-6">

            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="py-3">Student</th>
                  <th className="py-3">Course</th>
                  <th className="py-3">Progress</th>
                  <th className="py-3">Status</th>
                  <th className="py-3">Date Enrolled</th>
                  <th className="py-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {enrollments.map((enrollment) => {

                  const progress = calculateProgress();
                  const status = progress === 100 ? "Completed" : "In Progress";

                  return (
                    <tr key={enrollment.enrollment_id} className="border-b hover:bg-gray-50">

                      <td className="py-3 font-medium">
                        {enrollment.student?.full_name}
                      </td>

                      <td className="py-3">
                        {enrollment.course?.course_title}
                      </td>

                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                          <span className="text-sm">{progress}%</span>
                        </div>
                      </td>

                      <td className="py-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            status === "Completed"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {status}
                        </span>
                      </td>

                      <td className="py-3">
                        {new Date(enrollment.date_enrolled).toLocaleDateString()}
                      </td>

                      <td className="py-3">
                        <button
                          onClick={() =>
                            navigate(`/instructor/student/${enrollment.student.student_id}`)
                          }
                          className="bg-[#130364] text-white px-4 py-1 rounded-lg text-sm"
                        >
                          View
                        </button>
                      </td>

                    </tr>
                  );
                })}
              </tbody>

            </table>

          </div>

        </div>
      </div>
    </div>
  );
}

export default InstructorEnrollments;

