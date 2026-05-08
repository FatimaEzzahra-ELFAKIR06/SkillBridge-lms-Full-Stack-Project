// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const InstructorSidebar = ({ collapsed }) => {
//   const [openGroup, setOpenGroup] = useState(null);
//   const navigate = useNavigate();

//   const toggleGroup = (group) => {
//     setOpenGroup(openGroup === group ? null : group);
//   };

//   return (
//     <aside
//       className={`h-screen fixed left-0 top-0 pt-16
//                  bg-[#C7D9DD] text-[#130364]
//                  shadow-sm overflow-y-auto
//                  transition-all duration-300
//                  ${collapsed ? "w-20" : "w-60"}`}
//     >
//       <nav className="px-4 py-6 space-y-6">

//         {/* DASHBOARD */}
//         <button
//           onClick={() => navigate("/instructor/dashboard")}
//           className="w-full flex items-center gap-3 font-medium"
//         >
//           <span>🏠</span>
//           {!collapsed && <span>Dashboard</span>}
//         </button>

//         {/* COURSES */}
//         <div>
//           <button
//             onClick={() => toggleGroup("courses")}
//             className="w-full flex justify-between items-center font-medium"
//           >
//             <div className="flex items-center gap-3">
//               <span>📚</span>
//               {!collapsed && <span>Courses</span>}
//             </div>
//             {!collapsed && (
//               <span>{openGroup === "courses" ? "−" : "+"}</span>
//             )}
//           </button>

//           {!collapsed && openGroup === "courses" && (
//             <div className="ml-8 mt-2 space-y-2 text-sm">
//               <button onClick={() => navigate("/instructor/courses")} className="block">
//                 My Courses
//               </button>
//               <button onClick={() => navigate("/instructor/course/add")} className="block"
//               >
//                 Create Course
//               </button>

//               <button onClick={() => navigate("/instructor/courses")}>
//                 Lessons & Sections
//               </button>

//             </div>
//           )}
//         </div>

//         {/* STUDENTS */}
//         <div>
//           <button
//             onClick={() => toggleGroup("students")}
//             className="w-full flex justify-between items-center font-medium"
//           >
//             <div className="flex items-center gap-3">
//               <span>👥</span>
//               {!collapsed && <span>Students</span>}
//             </div>
//             {!collapsed && (
//               <span>{openGroup === "students" ? "−" : "+"}</span>
//             )}
//           </button>

//           {!collapsed && openGroup === "students" && (
//             <div className="ml-8 mt-2 space-y-2 text-sm">
//               <button className="block" onClick={() => navigate("/instructor/students")}>
//                 All Students</button>
//               <button className="block" onClick={() => navigate("/instructor/enrollments")}>
//                 Enrollments</button>
//             </div>
//           )}
//         </div>

//         {/* ANALYTICS */}
//         <div>
//           <button
//             onClick={() => toggleGroup("analytics")}
//             className="w-full flex justify-between items-center font-medium"
//           >
//             <div className="flex items-center gap-3">
//               <span>📊</span>
//               {!collapsed && <span>Analytics</span>}
//             </div>
//             {!collapsed && (
//               <span>{openGroup === "analytics" ? "−" : "+"}</span>
//             )}
//           </button>

//           {!collapsed && openGroup === "analytics" && (
//             <div className="ml-8 mt-2 space-y-2 text-sm">
//               <button className="block" onClick={()=>navigate("/instructor/analytics/course-performance")}>
//                 Course Performance</button>
//               <button className="block" onClick={() => navigate("/instructor/analytics/student-progress")}>
//                 Student Progress
//               </button>

//             </div>
//           )}
//         </div>

//         {/* COMMUNICATION */}
//         {/* COMMUNICATION */}
// <div>
//   <button
//     onClick={() => toggleGroup("communication")}
//     className="w-full flex justify-between items-center font-medium"
//   >
//     <div className="flex items-center gap-3">
//       <span>💬</span>
//       {!collapsed && <span>Communication</span>}
//     </div>
//     {!collapsed && (
//       <span>{openGroup === "communication" ? "−" : "+"}</span>
//     )}
//   </button>

//   {!collapsed && openGroup === "communication" && (
//     <div className="ml-8 mt-2 space-y-2 text-sm">
//       <button
//         className="block"
//         onClick={() => navigate("/instructor/courses")}
//       >
//         Course Discussions
//       </button>
//     </div>
//   )}
// </div>


//         {/* SETTINGS */}
//         <button className="w-full flex items-center gap-3 font-medium"  onClick={() => navigate("/instructor/settings")}>
//           <span>⚙️</span>
//           {!collapsed && <span>Settings</span>}
//         </button>

//       </nav>
//     </aside>
//   );
// };

// export default InstructorSidebar;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, BookOpen, Plus, List,
  Users, GraduationCap, BarChart2, TrendingUp,
  MessageSquare, Settings, ChevronDown, ChevronRight
} from "lucide-react";

const InstructorSidebar = ({ collapsed }) => {
  const [openGroup, setOpenGroup] = useState(null);
  const navigate = useNavigate();

  const toggleGroup = (group) => {
    setOpenGroup(openGroup === group ? null : group);
  };

  const NavButton = ({ icon, label, onClick }) => (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#130364]/70 hover:bg-[#130364]/10 hover:text-[#130364] transition-all duration-200"
    >
      <span className="text-[#130364]/60">{icon}</span>
      {!collapsed && <span>{label}</span>}
    </button>
  );

  const GroupButton = ({ icon, label, group }) => (
    <div>
      <button
        onClick={() => toggleGroup(group)}
        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-[#130364]/70 hover:bg-[#130364]/10 hover:text-[#130364] transition-all duration-200"
      >
        <div className="flex items-center gap-3">
          <span className="text-[#130364]/60">{icon}</span>
          {!collapsed && <span>{label}</span>}
        </div>
        {!collapsed && (
          openGroup === group
            ? <ChevronDown className="w-4 h-4" />
            : <ChevronRight className="w-4 h-4" />
        )}
      </button>
    </div>
  );

  return (
    <aside
      className={`h-screen fixed left-0 top-0 pt-16
                 bg-[#C7D9DD] text-[#130364]
                 shadow-sm overflow-y-auto
                 transition-all duration-300
                 ${collapsed ? "w-20" : "w-60"}`}
    >
      <nav className="px-3 py-6 space-y-1">

        {/* DASHBOARD */}
        <NavButton
          icon={<LayoutDashboard className="w-5 h-5" />}
          label="Dashboard"
          onClick={() => navigate("/instructor/dashboard")}
        />

        {/* COURSES */}
        <GroupButton
          icon={<BookOpen className="w-5 h-5" />}
          label="Courses"
          group="courses"
        />
        {!collapsed && openGroup === "courses" && (
          <div className="ml-8 mt-1 space-y-1">
            <button
              onClick={() => navigate("/instructor/courses")}
              className="w-full flex items-center gap-2 text-sm text-[#130364]/60 hover:text-[#130364] py-1.5 px-2 rounded-lg hover:bg-[#130364]/10 transition"
            >
              <List className="w-3.5 h-3.5" /> My Courses
            </button>
            <button
              onClick={() => navigate("/instructor/course/add")}
              className="w-full flex items-center gap-2 text-sm text-[#130364]/60 hover:text-[#130364] py-1.5 px-2 rounded-lg hover:bg-[#130364]/10 transition"
            >
              <Plus className="w-3.5 h-3.5" /> Create Course
            </button>
            <button
              onClick={() => navigate("/instructor/courses")}
              className="w-full flex items-center gap-2 text-sm text-[#130364]/60 hover:text-[#130364] py-1.5 px-2 rounded-lg hover:bg-[#130364]/10 transition"
            >
              <BookOpen className="w-3.5 h-3.5" /> Lessons & Sections
            </button>
          </div>
        )}

        {/* STUDENTS */}
        <GroupButton
          icon={<Users className="w-5 h-5" />}
          label="Students"
          group="students"
        />
        {!collapsed && openGroup === "students" && (
          <div className="ml-8 mt-1 space-y-1">
            <button
              onClick={() => navigate("/instructor/students")}
              className="w-full flex items-center gap-2 text-sm text-[#130364]/60 hover:text-[#130364] py-1.5 px-2 rounded-lg hover:bg-[#130364]/10 transition"
            >
              <Users className="w-3.5 h-3.5" /> All Students
            </button>
            <button
              onClick={() => navigate("/instructor/enrollments")}
              className="w-full flex items-center gap-2 text-sm text-[#130364]/60 hover:text-[#130364] py-1.5 px-2 rounded-lg hover:bg-[#130364]/10 transition"
            >
              <GraduationCap className="w-3.5 h-3.5" /> Enrollments
            </button>
          </div>
        )}

        {/* ANALYTICS */}
        <GroupButton
          icon={<BarChart2 className="w-5 h-5" />}
          label="Analytics"
          group="analytics"
        />
        {!collapsed && openGroup === "analytics" && (
          <div className="ml-8 mt-1 space-y-1">
            <button
              onClick={() => navigate("/instructor/analytics/course-performance")}
              className="w-full flex items-center gap-2 text-sm text-[#130364]/60 hover:text-[#130364] py-1.5 px-2 rounded-lg hover:bg-[#130364]/10 transition"
            >
              <TrendingUp className="w-3.5 h-3.5" /> Course Performance
            </button>
            <button
              onClick={() => navigate("/instructor/analytics/student-progress")}
              className="w-full flex items-center gap-2 text-sm text-[#130364]/60 hover:text-[#130364] py-1.5 px-2 rounded-lg hover:bg-[#130364]/10 transition"
            >
              <BarChart2 className="w-3.5 h-3.5" /> Student Progress
            </button>
          </div>
        )}

        {/* COMMUNICATION */}
        <GroupButton
          icon={<MessageSquare className="w-5 h-5" />}
          label="Communication"
          group="communication"
        />
        {!collapsed && openGroup === "communication" && (
          <div className="ml-8 mt-1 space-y-1">
            <button
              onClick={() => navigate("/instructor/courses")}
              className="w-full flex items-center gap-2 text-sm text-[#130364]/60 hover:text-[#130364] py-1.5 px-2 rounded-lg hover:bg-[#130364]/10 transition"
            >
              <MessageSquare className="w-3.5 h-3.5" /> Course Discussions
            </button>
          </div>
        )}

        {/* SETTINGS */}
        <NavButton
          icon={<Settings className="w-5 h-5" />}
          label="Settings"
          onClick={() => navigate("/instructor/settings")}
        />

      </nav>
    </aside>
  );
};

export default InstructorSidebar;